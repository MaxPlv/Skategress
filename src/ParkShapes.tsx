// Park map drawing: obstacles seen from above with a bit of depth, and the route for a trick.

import type { ReactNode } from 'react';
import { OBSTACLES, obstacleSize } from './data/obstacles';
import { routeFor, smoothPath, type Pt, type Route } from './domain/route';
import { parseKey } from './domain/variants';
import type { Footing, Obstacle, Park, PlanItem } from './domain/types';

type Rot = Obstacle['rotation'];

function rot(v: Pt, r: Rot): Pt {
  if (r === 90) return [-v[1], v[0]];
  if (r === 180) return [-v[0], -v[1]];
  if (r === 270) return [v[1], -v[0]];
  return v;
}

export function footprintOf(o: Pick<Obstacle, 'w' | 'h' | 'rotation'>) {
  return o.rotation === 90 || o.rotation === 270 ? { w: o.h, h: o.w } : { w: o.w, h: o.h };
}

const SHADOW: Partial<Record<Obstacle['type'], number>> = {
  manualpad: 0.15,
  ledge: 0.22,
  flatbar: 0.3,
  rail: 0.35,
  bank: 0.35,
  quarter: 0.5,
  pyramid: 0.35,
  kicker: 0.25,
  stairs: 0.3,
};

/** A gradient running from the low side (transparent) to the high side. */
function Slope({ id, up, color }: { id: string; up: Pt; color: string }) {
  return (
    <linearGradient id={id} x1={0.5 - up[0] / 2} y1={0.5 - up[1] / 2} x2={0.5 + up[0] / 2} y2={0.5 + up[1] / 2}>
      <stop offset="0" stopColor={color} stopOpacity={0.25} />
      <stop offset="1" stopColor={color} stopOpacity={1} />
    </linearGradient>
  );
}

/** One obstacle in its own footprint coordinates (0..w, 0..h). */
export function ObstacleShape({ o, selected, dim }: { o: Obstacle; selected?: boolean; dim?: boolean }) {
  const f = footprintOf(o);
  const meta = OBSTACLES[o.type];
  const color = meta.color;
  const gid = `g-${o.id}`;
  const shadow = SHADOW[o.type] ?? 0;
  const stroke = selected ? '#fff' : 'rgba(0,0,0,0.45)';
  const sw = selected ? 0.15 : 0.05;
  const up = rot([0, -1], o.rotation);
  const long = f.w >= f.h;
  let body: ReactNode;

  switch (o.type) {
    case 'flatbar':
    case 'rail': {
      const t = 0.2;
      const down = rot([1, 0], o.rotation);
      const bar = long ? { x: 0, y: f.h / 2 - t / 2, w: f.w, h: t } : { x: f.w / 2 - t / 2, y: 0, w: t, h: f.h };
      const posts: Pt[] = long
        ? [[f.w * 0.12, f.h / 2], [f.w * 0.88, f.h / 2]]
        : [[f.w / 2, f.h * 0.12], [f.w / 2, f.h * 0.88]];
      body = (
        <>
          {o.type === 'rail' && (
            <defs>
              <Slope id={gid} up={[-down[0], -down[1]]} color={color} />
            </defs>
          )}
          <rect width={f.w} height={f.h} fill="transparent" />
          <rect {...{ x: bar.x, y: bar.y, width: bar.w, height: bar.h }} rx={0.08} fill={o.type === 'rail' ? `url(#${gid})` : color} stroke={stroke} strokeWidth={sw} />
          {posts.map(([x, y], i) => (
            <rect key={i} x={x - 0.14} y={y - 0.14} width={0.28} height={0.28} fill="#222" stroke={color} strokeWidth={0.05} />
          ))}
        </>
      );
      break;
    }
    case 'quarter':
    case 'bank':
    case 'kicker': {
      const edge = { 0: [0, 0, f.w, 0], 90: [f.w, 0, f.w, f.h], 180: [0, f.h, f.w, f.h], 270: [0, 0, 0, f.h] }[o.rotation];
      body = (
        <>
          <defs>
            <Slope id={gid} up={up} color={color} />
          </defs>
          <rect width={f.w} height={f.h} rx={0.1} fill={`url(#${gid})`} stroke={stroke} strokeWidth={sw} />
          <line x1={edge[0]} y1={edge[1]} x2={edge[2]} y2={edge[3]} stroke={o.type === 'quarter' ? '#f2f2f2' : '#0e0e0e'} strokeWidth={0.22} strokeLinecap="round" />
        </>
      );
      break;
    }
    case 'stairs': {
      const down = rot([0, 1], o.rotation);
      const n = Math.max(2, Math.min(10, Math.round(obstacleSize(o) ?? 3)));
      const vertical = down[1] !== 0;
      const lines = Array.from({ length: n - 1 }, (_, i) => (i + 1) / n);
      body = (
        <>
          <defs>
            <Slope id={gid} up={[-down[0], -down[1]]} color={color} />
          </defs>
          <rect width={f.w} height={f.h} rx={0.08} fill={`url(#${gid})`} stroke={stroke} strokeWidth={sw} />
          {lines.map((k) =>
            vertical ? (
              <line key={k} x1={0} x2={f.w} y1={k * f.h} y2={k * f.h} stroke="rgba(0,0,0,0.45)" strokeWidth={0.06} />
            ) : (
              <line key={k} y1={0} y2={f.h} x1={k * f.w} x2={k * f.w} stroke="rgba(0,0,0,0.45)" strokeWidth={0.06} />
            ),
          )}
        </>
      );
      break;
    }
    case 'pyramid': {
      const ix = f.w * 0.3;
      const iy = f.h * 0.3;
      body = (
        <>
          <rect width={f.w} height={f.h} rx={0.08} fill={color} fillOpacity={0.55} stroke={stroke} strokeWidth={sw} />
          <rect x={ix} y={iy} width={f.w - 2 * ix} height={f.h - 2 * iy} fill={color} />
          {[
            [0, 0, ix, iy],
            [f.w, 0, f.w - ix, iy],
            [0, f.h, ix, f.h - iy],
            [f.w, f.h, f.w - ix, f.h - iy],
          ].map(([x1, y1, x2, y2], i) => (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="rgba(0,0,0,0.35)" strokeWidth={0.06} />
          ))}
        </>
      );
      break;
    }
    case 'bowl': {
      body = (
        <>
          <defs>
            <radialGradient id={gid}>
              <stop offset="0" stopColor="#0e0e0e" />
              <stop offset="0.6" stopColor={color} stopOpacity={0.45} />
              <stop offset="1" stopColor={color} />
            </radialGradient>
          </defs>
          <rect width={f.w} height={f.h} rx={Math.min(f.w, f.h) * 0.35} fill={`url(#${gid})`} stroke="#f2f2f2" strokeWidth={selected ? 0.18 : 0.12} />
        </>
      );
      break;
    }
    case 'gap': {
      body = <rect width={f.w} height={f.h} rx={0.08} fill={color} fillOpacity={0.18} stroke={selected ? '#fff' : color} strokeWidth={0.1} strokeDasharray="0.3 0.2" />;
      break;
    }
    case 'ledge': {
      const inset = 0.12;
      body = (
        <>
          <rect width={f.w} height={f.h} rx={0.08} fill={color} stroke={stroke} strokeWidth={sw} />
          {long ? (
            <>
              <line x1={0} x2={f.w} y1={inset} y2={inset} stroke="rgba(255,255,255,0.7)" strokeWidth={0.07} />
              <line x1={0} x2={f.w} y1={f.h - inset} y2={f.h - inset} stroke="rgba(255,255,255,0.7)" strokeWidth={0.07} />
            </>
          ) : (
            <>
              <line y1={0} y2={f.h} x1={inset} x2={inset} stroke="rgba(255,255,255,0.7)" strokeWidth={0.07} />
              <line y1={0} y2={f.h} x1={f.w - inset} x2={f.w - inset} stroke="rgba(255,255,255,0.7)" strokeWidth={0.07} />
            </>
          )}
        </>
      );
      break;
    }
    default:
      body = <rect width={f.w} height={f.h} rx={0.12} fill={color} stroke={stroke} strokeWidth={sw} />;
  }

  return (
    <g opacity={dim ? 0.35 : 1}>
      {shadow > 0 && <rect x={shadow * 0.6} y={shadow} width={f.w} height={f.h} rx={0.15} fill="#000" opacity={0.35} />}
      {body}
    </g>
  );
}

/** A label that fits inside the obstacle: rotated along tall shapes, truncated when too long. */
export function ObstacleLabel({ name, w, h }: { name: string; w: number; h: number }) {
  const vertical = h > w * 1.5;
  const length = vertical ? h : w;
  const thickness = Math.max(vertical ? w : h, 0.9);
  const fontSize = Math.min(0.9, Math.max(0.42, thickness * 0.55));
  const maxChars = Math.max(2, Math.floor((length * 0.9) / (fontSize * 0.58)));
  const text = name.length > maxChars ? name.slice(0, maxChars - 1) + '…' : name;
  const thin = (vertical ? w : h) < 0.8;
  // Thin bars get the label beside them, not on them.
  const offset = thin ? fontSize * 0.95 : 0;
  return (
    <text
      x={w / 2 + (vertical ? offset : 0)}
      y={h / 2 + (vertical ? 0 : offset)}
      textAnchor="middle"
      dominantBaseline="central"
      fontSize={fontSize}
      fill={thin ? '#e8e8e8' : '#0e0e0e'}
      fontWeight={700}
      transform={vertical ? `rotate(-90 ${w / 2 + offset} ${h / 2})` : undefined}
      pointerEvents="none"
    >
      {text}
    </text>
  );
}

export function MapDefs() {
  return (
    <defs>
      <pattern id="grid" width="1" height="1" patternUnits="userSpaceOnUse">
        <path d="M 1 0 L 0 0 0 1" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="0.04" />
      </pattern>
      <marker id="route-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="#d7ff3a" />
      </marker>
      <filter id="route-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="0.25" />
      </filter>
    </defs>
  );
}

export function MapGround({ park }: { park: Park }) {
  return (
    <>
      <rect width={park.width} height={park.height} fill="#161616" />
      {park.background && <image href={park.background} width={park.width} height={park.height} preserveAspectRatio="xMidYMid slice" opacity={park.backgroundOpacity ?? 0.5} />}
      <rect width={park.width} height={park.height} fill="url(#grid)" />
    </>
  );
}

function RoutePath({ r, faint }: { r: Route; faint?: boolean }) {
  return (
    <g opacity={faint ? 0.35 : 1} pointerEvents="none">
      <path d={smoothPath(r.runup)} fill="none" stroke="#d7ff3a" strokeWidth={0.16} strokeDasharray="0.45 0.3" strokeLinecap="round" markerEnd="url(#route-arrow)" />
      <path d={smoothPath(r.trick)} fill="none" stroke="#d7ff3a" strokeWidth={0.55} strokeLinecap="round" opacity={0.35} filter="url(#route-glow)" />
      <path d={smoothPath(r.trick)} fill="none" stroke="#d7ff3a" strokeWidth={0.26} strokeLinecap="round" />
      <path d={smoothPath(r.exit)} fill="none" stroke="#d7ff3a" strokeWidth={0.1} strokeDasharray="0.3 0.3" strokeLinecap="round" markerEnd="url(#route-arrow)" />
    </g>
  );
}

function Pin({ at, n, on }: { at: Pt; n: number | string; on?: boolean }) {
  const half = Math.max(0.62, String(n).length * 0.21 + 0.25);
  return (
    <g transform={`translate(${at[0]} ${at[1]})`} pointerEvents="none">
      <rect x={-half} y={-0.62} width={half * 2} height={1.24} rx={0.62} fill={on ? '#d7ff3a' : '#0e0e0e'} stroke="#d7ff3a" strokeWidth={0.09} />
      <text textAnchor="middle" dominantBaseline="central" fontSize={0.7} fontWeight={800} fill={on ? '#0e0e0e' : '#d7ff3a'}>
        {n}
      </text>
    </g>
  );
}

export interface MapItem {
  item: PlanItem;
  n?: number;
}

/**
 * The park with routes. Obstacles that today's items use stay bright, the rest fade.
 * The focused item gets its full route; the others get a numbered pin (or a faint route with `allRoutes`).
 */
export function RouteMap({
  park,
  items,
  focusId,
  footing,
  allRoutes,
  onPick,
  className,
  zoom,
}: {
  park: Park;
  items: MapItem[];
  focusId?: string;
  footing: Footing;
  allRoutes?: boolean;
  onPick?: (itemId: string) => void;
  className?: string;
  /** Crop the map around the routes, so the arrow is big enough to read on a phone. */
  zoom?: boolean;
}) {
  const routes = items.map((m) => {
    const spec = parseKey(m.item.variantKey);
    const obstacle = m.item.obstacleId ? park.obstacles.find((o) => o.id === m.item.obstacleId) : undefined;
    return { ...m, route: routeFor(spec, obstacle, park, footing) };
  });
  const used = new Set(routes.map((r) => r.route.obstacleId).filter(Boolean));
  const focus = routes.find((r) => r.item.id === focusId) ?? (routes.length === 1 ? routes[0] : undefined);
  // Several items on one obstacle share a pin: "2·5".
  const pins = new Map<string, { at: Pt; ns: (number | string)[]; ids: string[] }>();
  for (const r of routes) {
    const k = r.route.obstacleId ?? 'flat';
    const p = pins.get(k) ?? { at: r.route.anchor, ns: [], ids: [] };
    if (r.n !== undefined) p.ns.push(r.n);
    p.ids.push(r.item.id);
    pins.set(k, p);
  }
  let view = `0 0 ${park.width} ${park.height}`;
  if (zoom && routes.length) {
    const shown = allRoutes || !focus ? routes : [focus];
    const pts = shown.flatMap((r) => [...r.route.runup, ...r.route.trick, ...r.route.exit]);
    for (const r of shown) {
      const o = park.obstacles.find((x) => x.id === r.route.obstacleId);
      if (o) {
        const f = footprintOf(o);
        pts.push([o.x, o.y], [o.x + f.w, o.y + f.h]);
      }
    }
    const pad = 1.5;
    let x0 = Math.min(...pts.map((p) => p[0])) - pad;
    const x1 = Math.max(...pts.map((p) => p[0])) + pad;
    let y0 = Math.min(...pts.map((p) => p[1])) - pad;
    const y1 = Math.max(...pts.map((p) => p[1])) + pad;
    // A wide strip, at least 12 m across, like a phone in landscape.
    const ratio = 2.2;
    let w = Math.max(12, x1 - x0);
    let h = y1 - y0;
    if (w / h < ratio) w = h * ratio;
    else h = w / ratio;
    const cx = (x0 + x1) / 2;
    const cy = (y0 + y1) / 2;
    w = Math.min(w, park.width);
    h = Math.min(h, park.height);
    x0 = Math.max(0, Math.min(park.width - w, cx - w / 2));
    y0 = Math.max(0, Math.min(park.height - h, cy - h / 2));
    view = `${x0} ${y0} ${w} ${h}`;
  }
  return (
    <div className={'park-map route-map ' + (className ?? '')}>
      <svg viewBox={view}>
        <MapDefs />
        <MapGround park={park} />
        {park.obstacles.map((o) => {
          const pinned = [...pins.values()].find((p) => p.ids.some((id) => routes.find((r) => r.item.id === id)?.route.obstacleId === o.id));
          return (
            <g key={o.id} transform={`translate(${o.x} ${o.y})`} onClick={() => pinned && onPick?.(pinned.ids[0])}>
              <ObstacleShape o={o} dim={!used.has(o.id)} selected={focus?.route.obstacleId === o.id} />
            </g>
          );
        })}
        {allRoutes ? routes.map((r) => <RoutePath key={r.item.id} r={r.route} faint={!!focus && focus !== r} />) : focus && <RoutePath r={focus.route} />}
        {/* Names on top of the routes, so the arrow never hides them. */}
        {park.obstacles.map((o) => {
          const f = footprintOf(o);
          return (
            <g key={'n' + o.id} transform={`translate(${o.x} ${o.y})`} opacity={used.has(o.id) ? 1 : 0.5}>
              <ObstacleLabel name={o.name} w={f.w} h={f.h} />
            </g>
          );
        })}
        {[...pins.values()].map((p, i) =>
          p.ns.length ? <Pin key={i} at={p.at} n={p.ns.join('·')} on={!!focus && p.ids.includes(focus.item.id)} /> : null,
        )}
      </svg>
    </div>
  );
}
