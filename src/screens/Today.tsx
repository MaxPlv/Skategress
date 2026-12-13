import { useMemo, useState } from 'react';
import { blockLabel, feelingLabel, t } from '../i18n';
import { DAY, isDue } from '../domain/mastery';
import { generatePlan, type Plan } from '../domain/planner';
import type { Feeling, PlanBlock } from '../domain/types';
import { obstacleColor, reasonText, variantTitle, whereLabel } from '../describe';
import { parseKey } from '../domain/variants';
import { useActivePark, useArchived, useStore } from '../store';
import { go, Segmented, Toast } from '../ui';
import { RouteMap } from '../ParkShapes';
import { BackupNudge } from './Settings';

const DURATIONS = [60, 90, 120, 150];

export function Today() {
  const progress = useStore((s) => s.progress);
  const sessions = useStore((s) => s.sessions);
  const activeSession = useStore((s) => s.activeSession);
  const projectKey = useStore((s) => s.projectKey);
  const startSession = useStore((s) => s.startSession);
  const park = useActivePark();
  const archived = useArchived();
  const archiveTrick = useStore((s) => s.archiveTrick);
  const unarchiveTrick = useStore((s) => s.unarchiveTrick);
  const setProject = useStore((s) => s.setProject);
  // What the plan and the project looked like before the ✕, so "Undo" puts it all back.
  const [archivedMsg, setArchivedMsg] = useState<{ trickId: string; name: string; plan: Plan; projectKey?: string } | undefined>();
  const [minutes, setMinutes] = useState(120);
  const [feeling, setFeeling] = useState<Feeling>('ok');
  const [plan, setPlan] = useState<Plan | undefined>();

  const now = Date.now();
  const lastWithNote = [...sessions].reverse().find((s) => s.debrief?.note?.trim());
  const dueCount = useMemo(() => Object.values(progress).filter((p) => isDue(p, now)).length, [progress, now]);
  const dormantCount = useMemo(() => Object.values(progress).filter((p) => p.dormant).length, [progress]);
  const finishedCount = sessions.filter((s) => s.endedAt).length;

  function makePlan() {
    setPlan(generatePlan(progress, park, { minutes, feeling, now: Date.now(), projectKey, sessionCount: finishedCount, archived: new Set(Object.keys(archived)) }));
  }

  function start() {
    if (!plan) return;
    startSession(plan.blocks, minutes, feeling, plan.projectKey);
    go('session');
  }

  return (
    <div className="screen">
      <header className="screen-head">
        <h1>{t('todayTitle')}</h1>
        <button className="btn icon ghost" aria-label={t('settings')} onClick={() => go('settings')}>
          ⚙︎
        </button>
      </header>

      {activeSession && (
        <button className="card resume" onClick={() => go('session')}>
          <span className="kicker">●</span> {t('todayResume')}
        </button>
      )}

      {lastWithNote && (
        <div className="card note-card">
          <div className="kicker">
            {t('todayLastNote')} ·{' '}
            {Math.floor((now - (lastWithNote.endedAt ?? lastWithNote.startedAt)) / DAY) === 0
              ? t('todayToday')
              : t('todayDaysAgo', { n: Math.floor((now - (lastWithNote.endedAt ?? lastWithNote.startedAt)) / DAY) })}
          </div>
          <p className="note-text">“{lastWithNote.debrief!.note}”</p>
        </div>
      )}

      <BackupNudge />

      <div className="pill-row">
        {projectKey && (
          <button className="pill accent" onClick={() => go('tricks/' + encodeURIComponent(projectKey.split('|')[0]))}>
            🎯 {variantTitle(projectKey)}
          </button>
        )}
        {dueCount > 0 && <span className="pill">↻ {t('todayDue', { n: dueCount })}</span>}
        {dormantCount > 0 && <span className="pill">⏳ {t('todayDormant', { n: dormantCount })}</span>}
      </div>

      {!park && (
        <div className="card">
          <p>{t('todayNoPark')}</p>
          <button className="btn" onClick={() => go('park')}>
            {t('todayAddPark')}
          </button>
        </div>
      )}

      {!activeSession && (
        <div className="card plan-form">
          <h2>{t('todayPlanTitle')}</h2>
          <label className="field-label">{t('todayDuration')}</label>
          <Segmented
            value={minutes}
            options={DURATIONS.map((m) => ({ value: m, label: `${m}` }))}
            onChange={(m) => {
              setMinutes(m);
              setPlan(undefined);
            }}
          />
          <label className="field-label">{t('todayFeeling')}</label>
          <Segmented
            value={feeling}
            options={(['fresh', 'ok', 'tired', 'sore'] as Feeling[]).map((f) => ({ value: f, label: feelingLabel(f) }))}
            onChange={(f) => {
              setFeeling(f);
              setPlan(undefined);
            }}
          />
          {!plan && (
            <button className="btn primary big" onClick={makePlan}>
              {t('todayGenerate')}
            </button>
          )}
        </div>
      )}

      {plan && !activeSession && (
        <>
          <PlanPreview
            blocks={plan.blocks}
            onArchive={(itemKey) => {
              const trickId = parseKey(itemKey).trickId;
              setArchivedMsg({ trickId, name: variantTitle(itemKey), plan, projectKey: useStore.getState().projectKey });
              archiveTrick(trickId);
              // Drop that trick from today's plan; empty blocks go too.
              const blocks = plan.blocks
                .map((b) => ({ ...b, items: b.items.filter((it) => parseKey(it.variantKey).trickId !== trickId) }))
                .filter((b) => b.items.length > 0);
              setPlan({ ...plan, blocks, projectKey: plan.projectKey?.split('|')[0] === trickId ? undefined : plan.projectKey });
            }}
          />
          <div className="sticky-actions">
            <button className="btn ghost" onClick={makePlan}>
              ↻ {t('todayRegenerate')}
            </button>
            <button className="btn primary big" onClick={start}>
              {t('todayStart')}
            </button>
          </div>
        </>
      )}

      {archivedMsg && (
        <Toast onDone={() => setArchivedMsg(undefined)} ms={5000}>
          <span>{t('archDone', { name: archivedMsg.name })}</span>
          <button
            className="btn small"
            onClick={() => {
              unarchiveTrick(archivedMsg.trickId);
              if (archivedMsg.projectKey) setProject(archivedMsg.projectKey);
              setPlan(archivedMsg.plan);
              setArchivedMsg(undefined);
            }}
          >
            {t('archUndo')}
          </button>
        </Toast>
      )}
    </div>
  );
}

function PlanPreview({ blocks, onArchive }: { blocks: PlanBlock[]; onArchive: (variantKey: string) => void }) {
  const park = useActivePark();
  const footing = useStore((s) => s.profile.footing);
  const [focus, setFocus] = useState<string | undefined>();
  // Number every item in plan order, so the map pins match the list.
  const numbered = blocks.filter((b) => b.mode !== 'skate').flatMap((b) => b.items);
  const numberOf = new Map(numbered.map((it, i) => [it.id, i + 1]));
  let clock = 0;
  return (
    <>
    {park && park.obstacles.length > 0 && (
      <div className="card plan-map">
        <h3>{t('parkPlanMap')}</h3>
        <RouteMap
          park={park}
          items={numbered.map((item) => ({ item, n: numberOf.get(item.id) }))}
          focusId={focus ?? numbered[0]?.id}
          footing={footing}
          onPick={setFocus}
        />
        <p className="muted small">{t('parkRouteHint')}</p>
      </div>
    )}
    <ol className="plan">
      {blocks.map((b, i) => {
        const from = clock;
        clock += b.minutes;
        return (
          <li key={i} className={'plan-block ' + b.kind}>
            <div className="plan-block-head">
              <span className="plan-time">
                {from}–{clock}
              </span>
              <strong>{blockLabel(b.kind)}</strong>
              {b.mode && <span className="muted small">{b.mode === 'skate' ? 'S.K.A.T.E.' : t('reason_line')}</span>}
            </div>
            <ul>
              {b.items.slice(0, b.mode === 'skate' ? 5 : undefined).map((it) => (
                <li key={it.id} className={'plan-item' + (focus === it.id ? ' focus' : '')} onClick={() => setFocus(it.id)}>
                  {numberOf.has(it.id) ? <span className="plan-num">{numberOf.get(it.id)}</span> : <span className="swatch" style={{ background: obstacleColor(it.variantKey) }} />}
                  <div className="grow">
                    <div className="plan-item-title">
                      {variantTitle(it.variantKey)} <span className="muted">· {whereLabel(it.variantKey, park, it.obstacleId)}</span>
                    </div>
                    {b.kind !== 'game' && <div className="muted small">{reasonText(it)}</div>}
                  </div>
                  {b.kind !== 'warmup' && b.kind !== 'game' && (
                    <button
                      className="btn icon ghost small plan-archive"
                      aria-label={t('archAction')}
                      title={t('archAction')}
                      onClick={(e) => {
                        e.stopPropagation();
                        onArchive(it.variantKey);
                      }}
                    >
                      ✕
                    </button>
                  )}
                </li>
              ))}
              {b.mode === 'skate' && b.items.length > 5 && <li className="muted small">+{b.items.length - 5}…</li>}
            </ul>
          </li>
        );
      })}
    </ol>
    </>
  );
}
