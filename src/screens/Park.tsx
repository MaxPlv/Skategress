import { useMemo, useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { OBSTACLES, obstacleSize, SIZES, sizeHint, sizeText } from '../data/obstacles';
import { frontier, stepUps } from '../domain/planner';
import { obstacleCollection } from '../domain/stats';
import { parseKey } from '../domain/variants';
import type { Obstacle, ObstacleType, Park as ParkT } from '../domain/types';
import { getLang, L, t } from '../i18n';
import { reasonText, variantTitle } from '../describe';
import { downloadFile, readFileDataUrl, readFileText } from '../lib';
import { footprint, newObstacle, newPark } from '../park';
import { isParkFile, useActivePark, useArchived, useStore, type ParkFile } from '../store';
import { Bar, Empty, go, Sheet, Toast } from '../ui';
import { ObstaclePicker } from '../Catalog';
import { MapDefs, MapGround, ObstacleLabel, ObstacleShape } from '../ParkShapes';

export function Park() {
  const parks = useStore((s) => s.parks);
  const addPark = useStore((s) => s.addPark);
  const setActivePark = useStore((s) => s.setActivePark);
  const updatePark = useStore((s) => s.updatePark);
  const upsertObstacle = useStore((s) => s.upsertObstacle);
  const removeObstacle = useStore((s) => s.removeObstacle);
  const park = useActivePark();
  const [editing, setEditing] = useState(false);
  const [selected, setSelected] = useState<string | undefined>();
  const [viewing, setViewing] = useState<{ type: ObstacleType; obstacle?: Obstacle } | undefined>();
  const [picking, setPicking] = useState(false);
  const [msg, setMsg] = useState<string | undefined>();
  const importPark = useStore((s) => s.importPark);
  const fileInput = useRef<HTMLInputElement>(null);
  const lang = getLang();

  const importInput = (
    <input
      ref={fileInput}
      type="file"
      accept="application/json,.json"
      hidden
      onChange={async (e) => {
        const f = e.target.files?.[0];
        e.target.value = '';
        if (!f) return;
        try {
          const data: unknown = JSON.parse(await readFileText(f));
          if (!isParkFile(data)) throw new Error('not a park');
          importPark(data.park);
          setMsg(t('parkImportOk', { name: data.park.name }));
        } catch {
          setMsg(t('parkImportFail'));
        }
      }}
    />
  );

  if (!park) {
    return (
      <div className="screen">
        <header className="screen-head">
          <h1>{t('parkTitle')}</h1>
        </header>
        <Empty>{t('todayNoPark')}</Empty>
        <button
          className="btn primary"
          onClick={() => {
            addPark(newPark(t('parkNew')));
            setEditing(true);
          }}
        >
          {t('parkNew')}
        </button>
        <button className="btn ghost" onClick={() => fileInput.current?.click()}>
          ⤓ {t('parkImport')}
        </button>
        {importInput}
        {msg && (
          <Toast onDone={() => setMsg(undefined)}>
            <span>{msg}</span>
          </Toast>
        )}
      </div>
    );
  }

  const sel = park.obstacles.find((o) => o.id === selected);

  return (
    <div className="screen">
      <header className="screen-head">
        {editing ? (
          <input className="title-input" value={park.name} onChange={(e) => updatePark(park.id, { name: e.target.value })} />
        ) : (
          <h1>{park.name}</h1>
        )}
        <button
          className={'btn small' + (editing ? ' primary' : '')}
          onClick={() => {
            setEditing(!editing);
            setSelected(undefined);
          }}
        >
          {editing ? t('parkDoneEdit') : t('parkEdit')}
        </button>
      </header>

      {parks.length > 1 && !editing && (
        <select className="park-select" value={park.id} onChange={(e) => setActivePark(e.target.value)} aria-label={t('parkSwitch')}>
          {parks.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      )}

      {editing && <p className="muted small">{t('parkDragHint')}</p>}

      <ParkMap
        park={park}
        editing={editing}
        selected={selected}
        onSelect={(id) => {
          if (editing) setSelected(id);
          else {
            const o = park.obstacles.find((x) => x.id === id);
            if (o) setViewing({ type: o.type, obstacle: o });
          }
        }}
        onMove={(o) => upsertObstacle(park.id, o)}
      />

      {!editing && park.obstacles.length === 0 && <Empty>{t('parkEmpty')}</Empty>}

      {!editing && (
        <ul className="obstacle-list">
          <li>
            <button onClick={() => setViewing({ type: 'flat' })}>
              <span className="swatch" style={{ background: OBSTACLES.flat.color }} />
              <span className="grow">{L(OBSTACLES.flat.label)}</span>›
            </button>
          </li>
          {park.obstacles.map((o) => (
            <ObstacleRow key={o.id} obstacle={o} onOpen={() => setViewing({ type: o.type, obstacle: o })} />
          ))}
        </ul>
      )}

      {editing && sel && (
        <div className="card edit-panel">
          <label className="field">
            <span className="field-label">{t('parkObstacleName')}</span>
            <input value={sel.name} onChange={(e) => upsertObstacle(park.id, { ...sel, name: e.target.value })} />
          </label>
          {SIZES[sel.type] && (
            <>
              <span className="field-label">{t('parkSize')}</span>
              <div className="size-chips">
                {SIZES[sel.type]!.presets.map((p) => (
                  <button
                    key={p.value}
                    className={'size-chip' + (obstacleSize(sel) === p.value ? ' on' : '')}
                    onClick={() => upsertObstacle(park.id, { ...sel, size: p.value, height: undefined })}
                  >
                    <strong>{sizeText(sel.type, p.value, lang)}</strong>
                    <span>{L(p.hint)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          <div className="row gap wrap">
            <button className="btn small" onClick={() => upsertObstacle(park.id, { ...sel, rotation: ((sel.rotation + 90) % 360) as Obstacle['rotation'] })}>
              ⟳ {t('parkRotate')}
            </button>
            <button className="btn small" onClick={() => upsertObstacle(park.id, { ...sel, w: sel.w + 1 })}>
              ＋ {t('parkWider')}
            </button>
            <button className="btn small" onClick={() => upsertObstacle(park.id, { ...sel, w: Math.max(1, sel.w - 1) })}>
              − {t('parkNarrower')}
            </button>
            <button
              className="btn small danger"
              onClick={() => {
                removeObstacle(park.id, sel.id);
                setSelected(undefined);
              }}
            >
              {t('parkDelete')}
            </button>
          </div>
        </div>
      )}

      {editing && (
        <>
          <button className="btn primary" onClick={() => setPicking(true)}>
            ＋ {t('parkAdd')}
          </button>
          <BackgroundControls park={park} />
          <label className="field">
            <span className="field-label">{t('obParkCity')}</span>
            <input value={park.city ?? ''} onChange={(e) => updatePark(park.id, { city: e.target.value })} />
          </label>
          <div className="row gap wrap">
            <button
              className="btn ghost small"
              onClick={() => {
                addPark(newPark(t('parkNew')));
                setSelected(undefined);
              }}
            >
              ＋ {t('parkNew')}
            </button>
            <button className="btn ghost small" onClick={() => fileInput.current?.click()}>
              ⤓ {t('parkImport')}
            </button>
            <button
              className="btn ghost small"
              onClick={() => {
                const file: ParkFile = { type: 'skategress-park', version: 1, park };
                const slug = park.name.toLowerCase().replace(/[^a-z0-9а-яё]+/gi, '-').replace(/^-|-$/g, '') || 'park';
                downloadFile(`skategress-park-${slug}.json`, JSON.stringify(file), 'application/json');
              }}
            >
              ⤒ {t('parkExport')}
            </button>
          </div>
          {importInput}
        </>
      )}

      <Sheet open={picking} onClose={() => setPicking(false)} title={t('parkCatalog')}>
        <p className="muted small">{t('parkCatalogHint')}</p>
        <ObstaclePicker
          keepOpen={false}
          onAdd={(type, size) => {
            const o = newObstacle(park, type, size);
            upsertObstacle(park.id, o);
            setSelected(o.id);
            setPicking(false);
          }}
        />
      </Sheet>

      {msg && (
        <Toast onDone={() => setMsg(undefined)}>
          <span>{msg}</span>
        </Toast>
      )}

      <ObstacleSheet view={viewing} park={park} onClose={() => setViewing(undefined)} />
    </div>
  );
}

function ObstacleRow({ obstacle, onOpen }: { obstacle: Obstacle; onOpen: () => void }) {
  const log = useStore((s) => s.obstacleLog[obstacle.id]);
  const archivedMap = useArchived();
  const archived = useMemo(() => new Set(Object.keys(archivedMap)), [archivedMap]);
  const c = obstacleCollection(obstacle, log, archived);
  const size = sizeText(obstacle.type, obstacleSize(obstacle), getLang());
  return (
    <li>
      <button onClick={onOpen}>
        <span className="swatch" style={{ background: OBSTACLES[obstacle.type].color }} />
        <span className="grow">
          {obstacle.name}
          {size && <span className="muted small"> · {size}</span>}
          <Bar value={c.done} total={c.total} />
        </span>
        <span className="muted small">{t('parkCollection', { done: c.done, total: c.total })}</span>›
      </button>
    </li>
  );
}

function BackgroundControls({ park }: { park: ParkT }) {
  const updatePark = useStore((s) => s.updatePark);
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="card">
      <span className="field-label">{t('parkBackground')}</span>
      <div className="row gap wrap">
        <button className="btn small" onClick={() => input.current?.click()}>
          📷 {t('parkBackground')}
        </button>
        {park.background && (
          <>
            <input
              type="range"
              min={0.1}
              max={1}
              step={0.05}
              value={park.backgroundOpacity ?? 0.5}
              onChange={(e) => updatePark(park.id, { backgroundOpacity: Number(e.target.value) })}
              aria-label="opacity"
            />
            <button className="btn small ghost" onClick={() => updatePark(park.id, { background: undefined })}>
              {t('parkBackgroundRemove')}
            </button>
          </>
        )}
      </div>
      <input
        ref={input}
        type="file"
        accept="image/*"
        hidden
        onChange={async (e) => {
          const f = e.target.files?.[0];
          if (f) updatePark(park.id, { background: await readFileDataUrl(f) });
          e.target.value = '';
        }}
      />
    </div>
  );
}

function ParkMap({
  park,
  editing,
  selected,
  onSelect,
  onMove,
}: {
  park: ParkT;
  editing: boolean;
  selected?: string;
  onSelect: (id: string) => void;
  onMove: (o: Obstacle) => void;
}) {
  const svg = useRef<SVGSVGElement>(null);
  const drag = useRef<{ id: string; dx: number; dy: number; moved: boolean } | undefined>(undefined);

  const toSvg = (e: RPointerEvent) => {
    const el = svg.current!;
    const pt = el.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform(el.getScreenCTM()!.inverse());
    return { x: p.x, y: p.y };
  };

  return (
    <div className={'park-map' + (editing ? ' editing' : '')}>
      <svg
        ref={svg}
        viewBox={`0 0 ${park.width} ${park.height}`}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d) return;
          const o = park.obstacles.find((x) => x.id === d.id);
          if (!o) return;
          const p = toSvg(e);
          const f = footprint(o);
          const x = Math.round((p.x - d.dx) * 2) / 2;
          const y = Math.round((p.y - d.dy) * 2) / 2;
          const nx = Math.max(0, Math.min(park.width - f.w, x));
          const ny = Math.max(0, Math.min(park.height - f.h, y));
          if (nx !== o.x || ny !== o.y) {
            d.moved = true;
            onMove({ ...o, x: nx, y: ny });
          }
        }}
        onPointerUp={() => {
          drag.current = undefined;
        }}
      >
        <MapDefs />
        <MapGround park={park} />
        {park.obstacles.map((o) => {
          const f = footprint(o);
          const isSel = o.id === selected;
          return (
            <g
              key={o.id}
              transform={`translate(${o.x} ${o.y})`}
              className={'obstacle' + (isSel ? ' selected' : '')}
              onPointerDown={(e) => {
                if (editing) {
                  (e.target as Element).setPointerCapture?.(e.pointerId);
                  const p = toSvg(e);
                  drag.current = { id: o.id, dx: p.x - o.x, dy: p.y - o.y, moved: false };
                }
              }}
              onClick={() => onSelect(o.id)}
            >
              {/* an invisible hit area: thin bars are hard to grab */}
              <rect x={-0.4} y={-0.4} width={f.w + 0.8} height={f.h + 0.8} fill="transparent" />
              <ObstacleShape o={o} selected={isSel} />
              <ObstacleLabel name={o.name} w={f.w} h={f.h} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

function ObstacleSheet({ view, park, onClose }: { view?: { type: ObstacleType; obstacle?: Obstacle }; park: ParkT; onClose: () => void }) {
  const progress = useStore((s) => s.progress);
  const obstacleLog = useStore((s) => s.obstacleLog);
  const archivedMap = useArchived();
  const archived = useMemo(() => new Set(Object.keys(archivedMap)), [archivedMap]);
  if (!view) return null;
  const { type, obstacle } = view;
  const landedHere = obstacle ? obstacleLog[obstacle.id] ?? [] : [];
  const knownOfType = Object.values(progress)
    .filter((p) => p.level >= 2 && parseKey(p.key).obstacle === type && !landedHere.includes(p.key))
    .map((p) => p.key);
  const ups = obstacle ? stepUps(progress, park, archived).filter((c) => c.obstacleId === obstacle.id) : [];
  const next = [...ups, ...frontier(progress, park, 'ok', type, archived)].slice(0, 8);
  const dormant = Object.values(progress)
    .filter((p) => p.dormant && parseKey(p.key).obstacle === type && !archived.has(parseKey(p.key).trickId))
    .map((p) => p.key);
  const c = obstacle ? obstacleCollection(obstacle, landedHere, archived) : undefined;
  const size = obstacle ? obstacleSize(obstacle) : undefined;
  const hint = obstacle ? sizeHint(obstacle.type, size) : undefined;
  const open = (key: string) => {
    onClose();
    go('tricks/' + encodeURIComponent(parseKey(key).trickId));
  };
  return (
    <Sheet open onClose={onClose} title={obstacle?.name ?? L(OBSTACLES[type].label)}>
      {obstacle && size !== undefined && (
        <p className="muted small">
          {L(OBSTACLES[type].label)} · {sizeText(type, size, getLang())}
          {hint && ` · ${L(hint)}`}
        </p>
      )}
      {c && (
        <div className="collection">
          <Bar value={c.done} total={c.total} />
          <span className="muted small">{t('parkCollection', { done: c.done, total: c.total })}</span>
        </div>
      )}
      <h3>{t('parkYourTricks')}</h3>
      {landedHere.length + knownOfType.length === 0 ? (
        <Empty>{t('parkNothingYet')}</Empty>
      ) : (
        <ul className="chips">
          {landedHere.map((k) => (
            <li key={k} className="accent" onClick={() => open(k)}>
              {variantTitle(k)}
            </li>
          ))}
          {knownOfType.map((k) => (
            <li key={k} onClick={() => open(k)}>
              {variantTitle(k)}
            </li>
          ))}
        </ul>
      )}
      {dormant.length > 0 && (
        <>
          <h3>{t('block_revival')}</h3>
          <ul className="chips">
            {dormant.map((k) => (
              <li key={k} className="dormant" onClick={() => open(k)}>
                ⏳ {variantTitle(k)}
              </li>
            ))}
          </ul>
        </>
      )}
      <h3>{t('parkTryHere')}</h3>
      <ul className="plain next-list">
        {next.map((c) => (
          <li key={c.key} onClick={() => open(c.key)}>
            <strong>{variantTitle(c.key)}</strong>
            <div className="muted small">{reasonText({ reason: c.reason, fromKey: c.fromKey, variantKey: c.key })}</div>
          </li>
        ))}
      </ul>
    </Sheet>
  );
}
