// Pick park obstacles from pictures, then their size: no counting rails by hand.

import { useState } from 'react';
import { OBSTACLES, SIZES, sizeText } from './data/obstacles';
import { OBSTACLE_TYPES, type ObstacleType } from './domain/types';
import { getLang, L, t } from './i18n';

// ───────────── A tiny isometric renderer for the obstacle pictures ─────────────

type P3 = [number, number, number];
interface Poly {
  pts: P3[];
  fill: string;
  /** 0 = lit top, up to ~0.6 = side in shade. */
  shade: number;
}
interface Line {
  a: P3;
  b: P3;
  color: string;
  width: number;
}

const COS = Math.cos(Math.PI / 6);
const proj = ([x, y, z]: P3): [number, number] => [(x - y) * COS, (x + y) * 0.5 - z];

/** The three faces you see of a box: top, front-left (+y) and front-right (+x). */
function box(x: number, y: number, z: number, w: number, d: number, h: number, fill: string): Poly[] {
  const z1 = z + h;
  return [
    { pts: [[x, y, z1], [x + w, y, z1], [x + w, y + d, z1], [x, y + d, z1]], fill, shade: 0 },
    { pts: [[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z1], [x, y + d, z1]], fill, shade: 0.3 },
    { pts: [[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z1], [x + w, y, z1]], fill, shade: 0.5 },
  ];
}

/** A ramp profile in (x, z) extruded along y: the riding surface faces +x so it's visible. */
function extrude(profile: [number, number][], d: number, fill: string): Poly[] {
  const out: Poly[] = [];
  for (let i = 0; i < profile.length - 1; i++) {
    const [xa, za] = profile[i];
    const [xb, zb] = profile[i + 1];
    const slope = Math.atan2(zb - za, xa - xb);
    out.push({ pts: [[xa, 0, za], [xb, 0, zb], [xb, d, zb], [xa, d, za]], fill, shade: Math.max(0, 0.45 - slope * 0.25) });
  }
  // The side you see at y = d.
  const min = Math.min(...profile.map((p) => p[0]));
  const max = Math.max(...profile.map((p) => p[0]));
  out.push({ pts: [...profile.map(([x, z]) => [x, d, z] as P3), [min, d, 0], [max, d, 0]], fill, shade: 0.35 });
  return out;
}

function quarterProfile(r: number, upTo = 90, deck = 0): [number, number][] {
  const pts: [number, number][] = [];
  for (let a = 0; a <= upTo; a += upTo / 8) {
    const phi = (a * Math.PI) / 180;
    pts.push([r * (1 - Math.sin(phi)) + deck, r * (1 - Math.cos(phi))]);
  }
  return pts;
}

function scene(type: ObstacleType, color: string): { polys: Poly[]; lines: Line[] } {
  const polys: Poly[] = [];
  const lines: Line[] = [];
  switch (type) {
    case 'manualpad':
      polys.push(...box(0, 0, 0, 5, 2.4, 0.55, color));
      break;
    case 'ledge':
      polys.push(...box(0, 0, 0, 6, 1, 1, color));
      lines.push({ a: [0, 1, 1], b: [6, 1, 1], color: '#f2f2f2', width: 0.12 });
      lines.push({ a: [0, 0, 1], b: [6, 0, 1], color: '#f2f2f2', width: 0.08 });
      break;
    case 'flatbar':
      polys.push(...box(0.8, 0.45, 0, 0.18, 0.18, 1.1, '#555'), ...box(5, 0.45, 0, 0.18, 0.18, 1.1, '#555'));
      polys.push(...box(0.2, 0.42, 1.1, 5.6, 0.22, 0.2, color));
      break;
    case 'rail': {
      const n = 4;
      for (let k = 0; k < n; k++) polys.push(...box(k * 1, 0, 0, 1, 2.2, (n - k) * 0.45, '#94a3b8'));
      const top: P3 = [0.3, 2.5, n * 0.45 + 1];
      const bottom: P3 = [n + 0.6, 2.5, 1];
      lines.push({ a: [0.4, 2.5, n * 0.45], b: [0.4, 2.5, n * 0.45 + 1], color: '#555', width: 0.14 });
      lines.push({ a: [n - 0.2, 2.5, 0.45], b: [n - 0.2, 2.5, 1.15], color: '#555', width: 0.14 });
      lines.push({ a: top, b: bottom, color, width: 0.24 });
      break;
    }
    case 'stairs': {
      const n = 4;
      for (let k = 0; k < n; k++) polys.push(...box(k * 1, 0, 0, 1, 3, (n - k) * 0.45, color));
      break;
    }
    case 'quarter': {
      const r = 2.6;
      const deck = -1.2;
      polys.push(...box(deck, 0, 0, -deck, 3.4, r, '#3a3a3a'));
      polys.push(...extrude(quarterProfile(r), 3.4, color));
      lines.push({ a: [0, 0, r], b: [0, 3.4, r], color: '#f2f2f2', width: 0.16 });
      break;
    }
    case 'bank':
      polys.push(...box(-1, 0, 0, 1, 3.4, 1.6, '#3a3a3a'));
      polys.push(...extrude([[3.6, 0], [0, 1.6]], 3.4, color));
      break;
    case 'kicker':
      polys.push(...extrude(quarterProfile(2.4, 45), 2, color));
      break;
    case 'pyramid': {
      const w = 5;
      const d = 4;
      const i = 1.4;
      const h = 1.1;
      polys.push({ pts: [[0, d, 0], [w, d, 0], [w - i, d - i, h], [i, d - i, h]], fill: color, shade: 0.3 });
      polys.push({ pts: [[w, 0, 0], [w, d, 0], [w - i, d - i, h], [w - i, i, h]], fill: color, shade: 0.5 });
      polys.push({ pts: [[i, i, h], [w - i, i, h], [w - i, d - i, h], [i, d - i, h]], fill: color, shade: 0 });
      break;
    }
    case 'bowl': {
      // An oval dip: rim, inner wall, darker bottom.
      const ring = (r: number, z: number): P3[] => Array.from({ length: 24 }, (_, k) => [3 + r * Math.cos((k / 24) * 2 * Math.PI), 3 + r * Math.sin((k / 24) * 2 * Math.PI), z]);
      polys.push({ pts: ring(3.2, 0), fill: '#3a3a3a', shade: 0 });
      polys.push({ pts: ring(2.8, 0), fill: color, shade: 0.15 });
      polys.push({ pts: ring(1.5, 0), fill: color, shade: 0.55 });
      lines.push(...ring(2.8, 0).map((p, k, a) => ({ a: p, b: a[(k + 1) % a.length], color: '#f2f2f2', width: 0.12 })));
      break;
    }
    case 'gap':
      polys.push(...box(0, 0, 0, 2.2, 2.4, 0.9, color), ...box(4.2, 0, 0, 2.2, 2.4, 0.5, color));
      lines.push({ a: [2.3, 1.2, 1.2], b: [4.1, 1.2, 0.9], color: '#d7ff3a', width: 0.1 });
      break;
    default:
      break;
  }
  return { polys, lines };
}

/** A small isometric picture of an obstacle type. */
export function IsoIcon({ type, size = 72 }: { type: ObstacleType; size?: number }) {
  const { polys, lines } = scene(type, OBSTACLES[type].color);
  const all = [...polys.flatMap((p) => p.pts), ...lines.flatMap((l) => [l.a, l.b])].map(proj);
  if (!all.length) return null;
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const pad = 0.4;
  const minX = Math.min(...xs) - pad;
  const minY = Math.min(...ys) - pad;
  const w = Math.max(...xs) - minX + pad;
  const h = Math.max(...ys) - minY + pad;
  return (
    <svg viewBox={`${minX} ${minY} ${w} ${h}`} width={size} height={size * 0.72} className="iso-icon" aria-hidden>
      {polys.map((p, i) => {
        const pts = p.pts.map(proj).map(([x, y]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
        return (
          <g key={i}>
            <polygon points={pts} fill={p.fill} stroke="rgba(0,0,0,0.35)" strokeWidth={0.04} strokeLinejoin="round" />
            {p.shade > 0 && <polygon points={pts} fill="#000" opacity={p.shade} />}
          </g>
        );
      })}
      {lines.map((l, i) => {
        const [x1, y1] = proj(l.a);
        const [x2, y2] = proj(l.b);
        return <line key={'l' + i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={l.color} strokeWidth={l.width} strokeLinecap="round" />;
      })}
    </svg>
  );
}

// ───────────── The picker ─────────────

export const PLACEABLE: ObstacleType[] = OBSTACLE_TYPES.filter((ty) => OBSTACLES[ty].placeable);

/** Pick an obstacle by its picture, then its size, then add. Stays open to add more. */
export function ObstaclePicker({ onAdd, keepOpen = true }: { onAdd: (type: ObstacleType, size: number | undefined) => void; keepOpen?: boolean }) {
  const [type, setType] = useState<ObstacleType | undefined>();
  const [size, setSize] = useState<number | undefined>();
  const [flash, setFlash] = useState<string | undefined>();
  const lang = getLang();
  const spec = type ? SIZES[type] : undefined;

  return (
    <div className="picker">
      <div className="picker-grid">
        {PLACEABLE.map((ty) => (
          <button
            key={ty}
            className={'picker-card' + (type === ty ? ' on' : '')}
            onClick={() => {
              setType(ty);
              setSize(SIZES[ty]?.default);
              setFlash(undefined);
            }}
          >
            <IsoIcon type={ty} />
            <span>{L(OBSTACLES[ty].label)}</span>
          </button>
        ))}
      </div>
      {type && (
        <div className="picker-size card">
          {spec && (
            <>
              <span className="field-label">{t('parkSize')}</span>
              <div className="size-chips">
                {spec.presets.map((p) => (
                  <button key={p.value} className={'size-chip' + (size === p.value ? ' on' : '')} onClick={() => setSize(p.value)}>
                    <strong>{sizeText(type, p.value, lang)}</strong>
                    <span>{L(p.hint)}</span>
                  </button>
                ))}
              </div>
            </>
          )}
          <button
            className="btn primary"
            onClick={() => {
              onAdd(type, size);
              setFlash(t('parkAdded', { name: `${L(OBSTACLES[type].label)}${size !== undefined ? ' · ' + sizeText(type, size, lang) : ''}` }));
              if (!keepOpen) setType(undefined);
            }}
          >
            ＋ {t('parkAddThis')}
          </button>
          {flash && <p className="accent-text small">✓ {flash}</p>}
        </div>
      )}
    </div>
  );
}
