import { useEffect, useMemo, useState } from 'react';
import { TRICK_BY_ID } from '../data/tricks';
import { blockLabel, L, t } from '../i18n';
import { parseKey, tutorialUrl } from '../domain/variants';
import { obstacleOnRight, rampTurnsLeft, sideFacts } from '../domain/sides';
import type { Footing, Park, PlanBlock, PlanItem } from '../domain/types';
import { obstacleColor, reasonText, variantLabel, variantTitle, whereLabel } from '../describe';
import { shareCard } from '../lib';
import { useActivePark, useArchived, useStore } from '../store';
import { go, Sheet, Toast } from '../ui';
import { RouteMap } from '../ParkShapes';
import { SideGuide, sideShort } from '../SideGuide';

/** "BS · obstacle behind · facing forward · obstacle on your left". */
export function sideHint(item: PlanItem, park: Park | undefined, footing: Footing): string | undefined {
  const spec = parseKey(item.variantKey);
  if (!spec.side) return undefined;
  const f = sideFacts(spec.trickId, spec.side, spec.obstacle);
  if (!f) return undefined;
  const parts = [sideShort(f)];
  const onMap = park && item.obstacleId && park.obstacles.some((o) => o.id === item.obstacleId);
  if (onMap && f.approach) parts.push(t(obstacleOnRight(f, footing, spec.stance) ? 'sideObstacleRight' : 'sideObstacleLeft'));
  if (onMap && f.shape === 'ramp') parts.push(t(rampTurnsLeft(!!f.chestToWall, footing, spec.stance) ? 'sideTurnLeft' : 'sideTurnRight'));
  return parts.join(' · ');
}

/** The park map with this item's route; tap for a bigger one. */
function ItemMap({ items, focusId, park, footing, allRoutes }: { items: PlanItem[]; focusId?: string; park: Park | undefined; footing: Footing; allRoutes?: boolean }) {
  const [big, setBig] = useState(false);
  if (!park || !park.obstacles.length) return null;
  const mapItems = items.map((item, i) => ({ item, n: items.length > 1 ? i + 1 : undefined }));
  return (
    <>
      <button className="map-button" onClick={() => setBig(true)} aria-label={t('parkRoute')}>
        <RouteMap park={park} items={mapItems} focusId={focusId} footing={footing} allRoutes={allRoutes} className="small" zoom />
      </button>
      <Sheet open={big} onClose={() => setBig(false)} title={t('parkRoute')}>
        <RouteMap park={park} items={mapItems} focusId={focusId} footing={footing} allRoutes={allRoutes} />
        <p className="muted small">{t('parkRouteHint')}</p>
      </Sheet>
    </>
  );
}

interface Pos {
  b: number;
  i: number;
  blockStart: number;
}

function useNow(ms = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return now;
}

function mmss(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function Session() {
  const session = useStore((s) => s.activeSession);
  const progress = useStore((s) => s.progress);
  const profile = useStore((s) => s.profile);
  const logAttempt = useStore((s) => s.logAttempt);
  const undoAttempt = useStore((s) => s.undoAttempt);
  const discardSession = useStore((s) => s.discardSession);
  const park = useActivePark();
  const now = useNow();
  const posKey = session ? `skategress-pos-${session.id}` : '';
  const [pos, setPosState] = useState<Pos>(() => {
    try {
      return JSON.parse(localStorage.getItem(posKey) ?? '') as Pos;
    } catch {
      return { b: 0, i: 0, blockStart: Date.now() };
    }
  });
  const [history, setHistory] = useState<{ itemId: string; landed: boolean }[]>([]);
  const [tipsFor, setTipsFor] = useState<PlanItem | undefined>();
  const [toast, setToast] = useState<{ text: string; share?: { headline: string } } | undefined>();
  const [confirmDiscard, setConfirmDiscard] = useState(false);

  const setPos = (p: Pos) => {
    setPosState(p);
    if (posKey) localStorage.setItem(posKey, JSON.stringify(p));
  };

  if (!session) {
    return (
      <div className="screen">
        <p className="empty">—</p>
        <button className="btn" onClick={() => go('today')}>
          {t('navToday')}
        </button>
      </div>
    );
  }

  const blocks = session.blocks;
  const block = blocks[Math.min(pos.b, blocks.length - 1)];
  const isLastBlock = pos.b >= blocks.length - 1;
  const elapsed = now - session.startedAt;
  const blockElapsed = now - pos.blockStart;

  function nextBlock() {
    if (isLastBlock) return go('debrief');
    setPos({ b: pos.b + 1, i: 0, blockStart: Date.now() });
  }

  /** Called on "Landed": celebrate first landings and revivals. */
  function celebrate(item: PlanItem) {
    const p = progress[item.variantKey];
    const s = session!;
    const landedAlready = s.blocks
      .flatMap((b) => b.items)
      .filter((it) => it.variantKey === item.variantKey)
      .some((it) => (s.stats[it.id]?.landed ?? 0) > 0);
    if (landedAlready || (p?.level ?? 0) >= 2) return;
    const name = variantLabel(item.variantKey);
    const dormant = p?.dormant || item.reason === 'revival';
    if (dormant && profile.pastYear) {
      setToast({ text: `⚡ ${name} — ${t('sessFirstSince', { year: profile.pastYear })}`, share: { headline: t('shareCardSince', { trick: name, year: profile.pastYear }) } });
    } else {
      setToast({ text: `✨ ${name} — ${t('sessFirstEver')}`, share: { headline: t('shareCardFirst', { trick: name }) } });
    }
  }

  function log(item: PlanItem, landed: boolean) {
    if (landed) celebrate(item);
    logAttempt(item.id, landed);
    setHistory((h) => [...h, { itemId: item.id, landed }]);
    navigator.vibrate?.(landed ? 40 : [20, 40, 20]);
  }

  function undo() {
    const last = history[history.length - 1];
    if (!last) return;
    undoAttempt(last.itemId, last.landed);
    setHistory((h) => h.slice(0, -1));
  }

  const planned = block.minutes * 60000;

  return (
    <div className="session">
      <header className="session-head">
        <button className="btn ghost small" onClick={() => go('today')}>
          ‹ {t('sessQuit')}
        </button>
        <div className="session-clock">
          <span>{mmss(elapsed)}</span>
          <span className="muted small">{t('sessOfPlanned', { n: session.plannedMinutes })}</span>
        </div>
      </header>

      <nav className="block-tabs" aria-label="blocks">
        {blocks.map((b, i) => (
          <button key={i} className={(i === pos.b ? 'on ' : '') + (i < pos.b ? 'past ' : '') + b.kind} onClick={() => setPos({ b: i, i: 0, blockStart: Date.now() })}>
            {blockLabel(b.kind)}
          </button>
        ))}
      </nav>

      <div className="block-meta">
        <div>
          <h2>{blockLabel(block.kind)}</h2>
          <p className="muted small">{block.kind === 'game' ? t(block.mode === 'skate' ? 'blockHint_game_skate' : 'blockHint_game_line') : t(`blockHint_${block.kind}` as 'blockHint_warmup')}</p>
        </div>
        <div className={'block-timer' + (blockElapsed > planned ? ' over' : '')}>
          <span>{mmss(blockElapsed)}</span>
          <div className="timer-bar">
            <div style={{ width: Math.min(100, (blockElapsed / planned) * 100) + '%' }} />
          </div>
          <span className="muted small">/ {block.minutes} {t('minutes')}</span>
        </div>
      </div>

      {block.mode === 'skate' ? (
        <SkateGame block={block} onLog={log} onDone={nextBlock} />
      ) : block.mode === 'line' ? (
        <LineGame block={block} park={park} onDone={nextBlock} />
      ) : (
        <ItemView
          block={block}
          index={Math.min(pos.i, block.items.length - 1)}
          onIndex={(i) => setPos({ ...pos, i })}
          onLog={log}
          onTips={setTipsFor}
          park={park}
        />
      )}

      <div className="session-foot">
        <button className="btn ghost small" onClick={undo} disabled={!history.length}>
          ↶ {t('sessUndo')}
        </button>
        {isLastBlock ? (
          <button className="btn primary" onClick={() => go('debrief')}>
            {t('sessFinish')}
          </button>
        ) : (
          <button className="btn" onClick={nextBlock}>
            {t('sessNextBlock')} ›
          </button>
        )}
      </div>
      <div className="session-foot secondary">
        {!isLastBlock && (
          <button className="btn ghost small" onClick={() => go('debrief')}>
            {t('sessFinish')}
          </button>
        )}
        <button className="btn ghost small danger" onClick={() => setConfirmDiscard(true)}>
          {t('sessDiscard')}
        </button>
      </div>

      <TipsSheet item={tipsFor} onClose={() => setTipsFor(undefined)} />

      <Sheet open={confirmDiscard} onClose={() => setConfirmDiscard(false)} title={t('sessDiscard')}>
        <p>{t('sessDiscardConfirm')}</p>
        <div className="row gap">
          <button className="btn ghost" onClick={() => setConfirmDiscard(false)}>
            {t('cancel')}
          </button>
          <button
            className="btn danger"
            onClick={() => {
              localStorage.removeItem(posKey);
              discardSession();
              go('today');
            }}
          >
            {t('sessDiscard')}
          </button>
        </div>
      </Sheet>

      {toast && (
        <Toast onDone={() => setToast(undefined)} ms={6000}>
          <span>{toast.text}</span>
          {toast.share && (
            <button className="btn small primary" onClick={() => shareCard({ kicker: new Date().toLocaleDateString(), headline: toast.share!.headline })}>
              {t('sessShare')}
            </button>
          )}
        </Toast>
      )}
    </div>
  );
}

function ItemView({
  block,
  index,
  onIndex,
  onLog,
  onTips,
  park,
}: {
  block: PlanBlock;
  index: number;
  onIndex: (i: number) => void;
  onLog: (item: PlanItem, landed: boolean) => void;
  onTips: (item: PlanItem) => void;
  park: ReturnType<typeof useActivePark>;
}) {
  const stats = useStore((s) => s.activeSession?.stats ?? {});
  const footing = useStore((s) => s.profile.footing);
  const archived = useArchived();
  const archiveTrick = useStore((s) => s.archiveTrick);
  // Tricks archived mid-session drop out, unless they were already tried.
  const items = block.items.filter((it) => !archived[parseKey(it.variantKey).trickId] || (stats[it.id]?.attempts ?? 0) > 0);
  const item = items[Math.min(index, items.length - 1)];
  if (!item) return null;
  const s = stats[item.id] ?? { attempts: 0, landed: 0 };
  const setSize = 10;
  const setNo = Math.floor(s.attempts / setSize) + 1;
  const inSet = s.attempts % setSize;
  const trick = TRICK_BY_ID[parseKey(item.variantKey).trickId];

  return (
    <div className="item-view">
      {items.length > 1 && (
        <div className="item-pills">
          {items.map((it, i) => {
            const st = stats[it.id];
            return (
              <button key={it.id} className={(i === index ? 'on ' : '') + (st?.landed ? 'landed' : '')} onClick={() => onIndex(i)}>
                {variantTitle(it.variantKey)}
              </button>
            );
          })}
        </div>
      )}

      <div className="trick-card" style={{ ['--obstacle' as string]: obstacleColor(item.variantKey) }}>
        <div className="trick-card-where">{whereLabel(item.variantKey, park, item.obstacleId)}</div>
        <h1 className="trick-card-name">{variantTitle(item.variantKey)}</h1>
        {sideHint(item, park, footing) && <p className="side-hint">{sideHint(item, park, footing)}</p>}
        <p className="muted">{reasonText(item)}</p>
        <ItemMap items={[item]} park={park} footing={footing} />
        <div className="trick-card-stats">
          <span className="big-num">{s.landed}</span>
          <span className="muted">/ {s.attempts}</span>
          {s.attempts > 0 && <span className="rate">{Math.round((s.landed / s.attempts) * 100)}%</span>}
        </div>
        {block.kind === 'project' && (
          <div className="set">
            <span className="muted small">{t('sessSet', { n: setNo })}</span>
            <div className="set-dots">
              {Array.from({ length: setSize }, (_, i) => (
                <span key={i} className={i < inSet ? 'done' : ''} />
              ))}
            </div>
          </div>
        )}
        {trick && (
          <button className="btn ghost small tips-btn" onClick={() => onTips(item)}>
            💡 {t('sessTips')}
          </button>
        )}
      </div>

      <div className="hit-buttons">
        <button className="hit bail" onClick={() => onLog(item, false)}>
          {t('sessBail')}
        </button>
        <button className="hit landed" onClick={() => onLog(item, true)}>
          {t('sessLanded')}
        </button>
      </div>

      {items.length > 1 && (
        <div className="row between">
          <button className="btn ghost small" disabled={index === 0} onClick={() => onIndex(index - 1)}>
            ‹ {t('sessPrev')}
          </button>
          <button className="btn ghost small" disabled={index >= items.length - 1} onClick={() => onIndex(index + 1)}>
            {t('sessNext')} ›
          </button>
        </div>
      )}
      {trick && block.kind !== 'warmup' && (s.landed === 0 || block.kind !== 'project') && (
        <button className="btn ghost small archive-btn" onClick={() => archiveTrick(trick.id)}>
          🗄 {t('archAction')}
        </button>
      )}
    </div>
  );
}

const SKATE = ['S', 'K', 'A', 'T', 'E'];

function SkateGame({ block, onLog, onDone }: { block: PlanBlock; onLog: (item: PlanItem, landed: boolean) => void; onDone: () => void }) {
  const letters = useStore((s) => s.activeSession?.skateLetters ?? 0);
  const setLetters = useStore((s) => s.setSkateLetters);
  const stats = useStore((s) => s.activeSession?.stats ?? {});
  const park = useActivePark();
  const footing = useStore((s) => s.profile.footing);
  const played = block.items.filter((it) => (stats[it.id]?.attempts ?? 0) > 0).length;
  const over = letters >= 5 || played >= block.items.length;
  const item = block.items[played];

  return (
    <div className="item-view">
      <div className="skate-letters" aria-label={t('sessLetters')}>
        {SKATE.map((l, i) => (
          <span key={l} className={i < letters ? 'got' : ''}>
            {l}
          </span>
        ))}
      </div>
      {over || !item ? (
        <div className="trick-card">
          <h1 className="trick-card-name">{letters >= 5 ? t('sessSkateOver') : t('sessSkateWon', { letters: SKATE.slice(0, letters).join('') || '—' })}</h1>
          <button className="btn primary" onClick={onDone}>
            {t('sessNextBlock')} ›
          </button>
        </div>
      ) : (
        <>
          <div className="trick-card" style={{ ['--obstacle' as string]: obstacleColor(item.variantKey) }}>
            <div className="trick-card-where">{whereLabel(item.variantKey, park, item.obstacleId)}</div>
            <h1 className="trick-card-name">{variantTitle(item.variantKey)}</h1>
            <p className="muted small">
              {played + 1} / {block.items.length}
            </p>
            <ItemMap items={[item]} park={park} footing={footing} />
          </div>
          <div className="hit-buttons">
            <button
              className="hit bail"
              onClick={() => {
                onLog(item, false);
                setLetters(letters + 1);
              }}
            >
              {t('sessBail')}
            </button>
            <button className="hit landed" onClick={() => onLog(item, true)}>
              {t('sessLanded')}
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function LineGame({ block, park, onDone }: { block: PlanBlock; park: ReturnType<typeof useActivePark>; onDone: () => void }) {
  const stats = useStore((s) => s.activeSession?.stats ?? {});
  const logAttempt = useStore((s) => s.logAttempt);
  // Line attempts are counted on a synthetic id so a failed line doesn't count against single tricks.
  const lineId = 'line:' + block.items[0]?.id;
  const line = stats[lineId] ?? { attempts: 0, landed: 0 };
  const footing = useStore((s) => s.profile.footing);
  return (
    <div className="item-view">
      <ItemMap items={block.items} park={park} footing={footing} allRoutes />
      <ol className="line-list">
        {block.items.map((it) => (
          <li key={it.id} style={{ ['--obstacle' as string]: obstacleColor(it.variantKey) }}>
            <strong>{variantTitle(it.variantKey)}</strong>
            <span className="muted"> · {whereLabel(it.variantKey, park, it.obstacleId)}</span>
          </li>
        ))}
      </ol>
      <div className="trick-card-stats center">
        <span className="big-num">{line.landed}</span>
        <span className="muted">/ {line.attempts}</span>
      </div>
      <div className="hit-buttons">
        <button className="hit bail" onClick={() => logAttempt(lineId, false)}>
          {t('sessBail')}
        </button>
        <button
          className="hit landed"
          onClick={() => {
            logAttempt(lineId, true);
            block.items.forEach((it) => logAttempt(it.id, true));
          }}
        >
          {t('sessLineDone')}
        </button>
      </div>
      {line.landed > 0 && (
        <button className="btn" onClick={onDone}>
          {t('sessNextBlock')} ›
        </button>
      )}
    </div>
  );
}

export function TipsSheet({ item, onClose }: { item?: PlanItem; onClose: () => void }) {
  const spec = useMemo(() => (item ? parseKey(item.variantKey) : undefined), [item]);
  const trick = spec ? TRICK_BY_ID[spec.trickId] : undefined;
  const footing = useStore((s) => s.profile.footing);
  return (
    <Sheet open={!!item && !!trick} onClose={onClose} title={item ? variantTitle(item.variantKey) : ''}>
      {trick && spec && (
        <div className="tips">
          {trick.obstacleTips[spec.obstacle] && <p className="tip-highlight">{L(trick.obstacleTips[spec.obstacle])}</p>}
          {spec.side && <SideGuide trickId={trick.id} obstacle={spec.obstacle} footing={footing} only={spec.side} />}
          {spec.side && trick.sideNotes?.[spec.side] && <p className="muted">{L(trick.sideNotes[spec.side])}</p>}
          <h3>{t('sessSteps')}</h3>
          <ol className="steps">
            {trick.steps.map((s, i) => (
              <li key={i}>{L(s)}</li>
            ))}
          </ol>
          <h3>{t('trickMistakes')}</h3>
          <ul className="mistakes">
            {trick.mistakes.map((m, i) => (
              <li key={i}>{L(m)}</li>
            ))}
          </ul>
          <a className="btn" href={tutorialUrl(spec)} target="_blank" rel="noreferrer">
            ▶ {t('sessTutorial')}
          </a>
        </div>
      )}
    </Sheet>
  );
}
