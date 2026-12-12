import { useRef, useState, type PointerEvent as RPointerEvent } from 'react';
import { HEIGHT_LABEL, OBSTACLES } from '../data/obstacles';
import { frontier } from '../domain/planner';
import { obstacleCollection } from '../domain/stats';
import { parseKey } from '../domain/variants';
import { OBSTACLE_TYPES, type Height, type Obstacle, type ObstacleType, type Park as ParkT } from '../domain/types';
import { L, t } from '../i18n';
import { reasonText, variantTitle } from '../describe';
import { readFileDataUrl } from '../lib';
import { footprint, newObstacle, newPark } from '../park';
import { useActivePark, useStore } from '../store';
import { Bar, Empty, go, Segmented, Sheet } from '../ui';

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
          <span className="field-label">{t('parkHeight')}</span>
          <Segmented
            value={sel.height}
            options={(['low', 'mid', 'high'] as Height[]).map((h) => ({ value: h, label: L(HEIGHT_LABEL[h]) }))}
            onChange={(height) => upsertObstacle(park.id, { ...sel, height })}
          />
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
          <h3>{t('parkAdd')}</h3>
          <div className="type-grid">
            {OBSTACLE_TYPES.filter((ty) => OBSTACLES[ty].placeable).map((ty) => (
              <button
                key={ty}
                className="type-btn"
                onClick={() => {
                  const o = newObstacle(park, ty);
                  upsertObstacle(park.id, o);
                  setSelected(o.id);
                }}
              >
                <span className="swatch" style={{ background: OBSTACLES[ty].color }} />
                {L(OBSTACLES[ty].label)}
              </button>
            ))}
          </div>
          <BackgroundControls park={park} />
          <label className="field">
            <span className="field-label">{t('obParkCity')}</span>
            <input value={park.city ?? ''} onChange={(e) => updatePark(park.id, { city: e.target.value })} />
          </label>
          <button
            className="btn ghost small"
            onClick={() => {
              addPark(newPark(t('parkNew')));
              setSelected(undefined);
            }}
          >
            ＋ {t('parkNew')}
          </button>
        </>
      )}

      <ObstacleSheet view={viewing} park={park} onClose={() => setViewing(undefined)} />
    </div>
  );
}

function ObstacleRow({ obstacle, onOpen }: { obstacle: Obstacle; onOpen: () => void }) {
  const log = useStore((s) => s.obstacleLog[obstacle.id]);
  const c = obstacleCollection(obstacle, log);
  return (
    <li>
      <button onClick={onOpen}>
        <span className="swatch" style={{ background: OBSTACLES[obstacle.type].color }} />
        <span className="grow">
          {obstacle.name}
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
        <defs>
          <pattern id="grid" width="1" height="1" patternUnits="userSpaceOnUse">
            <path d="M 1 0 L 0 0 0 1" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.04" />
          </pattern>
        </defs>
        <rect width={park.width} height={park.height} fill="#161616" />
        {park.background && <image href={park.background} width={park.width} height={park.height} preserveAspectRatio="xMidYMid slice" opacity={park.backgroundOpacity ?? 0.5} />}
        <rect width={park.width} height={park.height} fill="url(#grid)" />
        {park.obstacles.map((o) => {
          const f = footprint(o);
          const meta = OBSTACLES[o.type];
          const isSel = o.id === selected;
          const hasTop = o.type === 'quarter' || o.type === 'bank' || o.type === 'kicker' || o.type === 'stairs';
          // A thick edge marks the top (coping / high side) of ramps and stairs.
          const edge = { 0: [0, 0, f.w, 0], 90: [f.w, 0, f.w, f.h], 180: [0, f.h, f.w, f.h], 270: [0, 0, 0, f.h] }[o.rotation];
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
              <rect width={f.w} height={f.h} rx={0.15} fill={meta.color} fillOpacity={0.85} stroke={isSel ? '#fff' : 'rgba(0,0,0,0.5)'} strokeWidth={isSel ? 0.15 : 0.06} />
              {hasTop && <line x1={edge[0]} y1={edge[1]} x2={edge[2]} y2={edge[3]} stroke="#0e0e0e" strokeWidth={0.3} />}
              <ObstacleLabel name={o.name} w={f.w} h={f.h} />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** A label that fits inside the obstacle: rotated along tall shapes, truncated when too long. */
function ObstacleLabel({ name, w, h }: { name: string; w: number; h: number }) {
  const vertical = h > w * 1.5;
  const length = vertical ? h : w;
  const thickness = vertical ? w : h;
  const fontSize = Math.min(0.9, Math.max(0.42, thickness * 0.55));
  const maxChars = Math.max(2, Math.floor((length * 0.9) / (fontSize * 0.58)));
  const text = name.length > maxChars ? name.slice(0, maxChars - 1) + '…' : name;
  return (
    <text
      x={w / 2}
      y={h / 2}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={fontSize}
      fill="#0e0e0e"
      fontWeight={700}
      transform={vertical ? `rotate(-90 ${w / 2} ${h / 2})` : undefined}
      pointerEvents="none"
    >
      {text}
    </text>
  );
}

function ObstacleSheet({ view, park, onClose }: { view?: { type: ObstacleType; obstacle?: Obstacle }; park: ParkT; onClose: () => void }) {
  const progress = useStore((s) => s.progress);
  const obstacleLog = useStore((s) => s.obstacleLog);
  if (!view) return null;
  const { type, obstacle } = view;
  const landedHere = obstacle ? obstacleLog[obstacle.id] ?? [] : [];
  const knownOfType = Object.values(progress)
    .filter((p) => p.level >= 2 && parseKey(p.key).obstacle === type && !landedHere.includes(p.key))
    .map((p) => p.key);
  const next = frontier(progress, park, 'ok', type).slice(0, 8);
  const dormant = Object.values(progress)
    .filter((p) => p.dormant && parseKey(p.key).obstacle === type)
    .map((p) => p.key);
  const c = obstacle ? obstacleCollection(obstacle, landedHere) : undefined;
  const open = (key: string) => {
    onClose();
    go('tricks/' + encodeURIComponent(parseKey(key).trickId));
  };
  return (
    <Sheet open onClose={onClose} title={obstacle?.name ?? L(OBSTACLES[type].label)}>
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
