// Where to ride in the park for one plan item: the run-up, the part where the trick happens, and the roll-away.
// All coordinates are park grid units (1 unit ~ 1 m), y pointing down like the map.

import { TRICK_BY_ID } from '../data/tricks';
import { obstacleOnRight, rampTurnsLeft, RAMP_TYPES, sideFacts } from './sides';
import type { VariantSpec } from './variants';
import type { Footing, Obstacle, Park } from './types';

export type Pt = [number, number];

export interface Route {
  runup: Pt[];
  trick: Pt[];
  exit: Pt[];
  /** Where to put the number / label. */
  anchor: Pt;
  /** The obstacle the route goes over, if any. */
  obstacleId?: string;
}

const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
/** Right of the direction of travel, with y pointing down. */
const rightOf = (d: Pt): Pt => [-d[1], d[0]];

/** Rotate a direction clockwise by the obstacle's rotation. */
function rot(v: Pt, r: Obstacle['rotation']): Pt {
  switch (r) {
    case 90:
      return [-v[1], v[0]];
    case 180:
      return [-v[0], -v[1]];
    case 270:
      return [v[1], -v[0]];
    default:
      return v;
  }
}

function box(o: Obstacle) {
  const turned = o.rotation === 90 || o.rotation === 270;
  const w = turned ? o.h : o.w;
  const h = turned ? o.w : o.h;
  return { x: o.x, y: o.y, w, h, c: [o.x + w / 2, o.y + h / 2] as Pt };
}

/** Half the obstacle's size along a (unit, axis-aligned) direction. */
function half(o: Obstacle, d: Pt): number {
  const b = box(o);
  return (Math.abs(d[0]) * b.w + Math.abs(d[1]) * b.h) / 2;
}

function inside(p: Pt, o: Obstacle, pad = 0.3): boolean {
  const b = box(o);
  return p[0] > b.x - pad && p[0] < b.x + b.w + pad && p[1] > b.y - pad && p[1] < b.y + b.h + pad;
}

/** How far you can roll from a point in a direction before leaving the park or hitting another obstacle. */
function freeRun(park: Park, from: Pt, d: Pt, skip?: string, max = 8): number {
  for (let s = 0.5; s <= max; s += 0.5) {
    const p = add(from, mul(d, s));
    if (p[0] < 0 || p[1] < 0 || p[0] > park.width || p[1] > park.height) return s - 0.5;
    if (park.obstacles.some((o) => o.id !== skip && inside(p, o))) return s - 0.5;
  }
  return max;
}

function clampPt(park: Park, p: Pt): Pt {
  return [Math.max(0.4, Math.min(park.width - 0.4, p[0])), Math.max(0.4, Math.min(park.height - 0.4, p[1]))];
}

/** Of the two ways along an axis, the one with more room to push before the obstacle. */
function pickWay(park: Park, o: Obstacle, axis: Pt): Pt {
  const b = box(o);
  const back: Pt = mul(axis, -1);
  const fromA = sub(b.c, mul(axis, half(o, axis)));
  const fromB = add(b.c, mul(axis, half(o, axis)));
  const roomA = freeRun(park, fromA, back, o.id);
  const roomB = freeRun(park, fromB, axis, o.id);
  return roomA >= roomB ? axis : back;
}

/** Long axis of a rectangle. */
function longAxis(o: Obstacle): Pt {
  const b = box(o);
  return b.w >= b.h ? [1, 0] : [0, 1];
}

/**
 * Where people actually skate: the area the obstacles span. A park drawn over a wide aerial photo
 * also holds the lawn and trees around the plaza, and routes should stay off them.
 */
function skateArea(park: Park): { x0: number; y0: number; x1: number; y1: number } {
  const boxes = park.obstacles.map(box);
  if (boxes.length < 3) return { x0: 1, y0: 1, x1: park.width - 1, y1: park.height - 1 };
  return {
    x0: Math.max(1, Math.min(...boxes.map((b) => b.x))),
    y0: Math.max(1, Math.min(...boxes.map((b) => b.y))),
    x1: Math.min(park.width - 1, Math.max(...boxes.map((b) => b.x + b.w))),
    y1: Math.min(park.height - 1, Math.max(...boxes.map((b) => b.y + b.h))),
  };
}

function inArea(a: ReturnType<typeof skateArea>, p: Pt): boolean {
  return p[0] >= a.x0 && p[0] <= a.x1 && p[1] >= a.y0 && p[1] <= a.y1;
}

/**
 * A clear patch of flatground: the park's own flat spot if it has one, else a spot with a few
 * metres of room around it, close to the middle of the skate area.
 */
export function flatSpot(park: Park): { c: Pt; d: Pt; len: number } {
  const boxes = park.obstacles.map(box);
  const { x0, y0, x1, y1 } = skateArea(park);
  const mid: Pt = [(x0 + x1) / 2, (y0 + y1) / 2];
  let best: Pt = [park.width / 2, park.height / 2];
  let bestScore = -Infinity;
  if (park.flat) {
    best = [park.flat.x, park.flat.y];
    bestScore = Infinity;
  }
  for (let y = Math.ceil(y0); y <= y1 && bestScore < Infinity; y += 1) {
    for (let x = Math.ceil(x0); x <= x1; x += 1) {
      const p: Pt = [x, y];
      if (park.obstacles.some((o) => inside(p, o, 0.5))) continue;
      let dist = Math.min(x, y, park.width - x, park.height - y);
      for (const b of boxes) {
        const dx = Math.max(b.x - x, 0, x - (b.x + b.w));
        const dy = Math.max(b.y - y, 0, y - (b.y + b.h));
        dist = Math.min(dist, Math.hypot(dx, dy));
      }
      // Four metres of room is plenty; past that, being central matters more.
      const score = Math.min(dist, 4) - 0.02 * Math.hypot(x - mid[0], y - mid[1]);
      if (score > bestScore) {
        bestScore = score;
        best = p;
      }
    }
  }
  const horiz = freeRun(park, best, [1, 0]) + freeRun(park, best, [-1, 0]);
  const vert = freeRun(park, best, [0, 1]) + freeRun(park, best, [0, -1]);
  const d: Pt = horiz >= vert ? [1, 0] : [0, 1];
  const len = Math.max(3, Math.min(7, Math.max(horiz, vert) - 1));
  return { c: best, d, len };
}

/** Straight through the middle of an obstacle along a direction. */
function straight(park: Park, o: Obstacle, d: Pt, extra = 0): Route {
  const c = box(o).c;
  const L = half(o, d);
  const E = sub(c, mul(d, L));
  const X = add(c, mul(d, L + extra));
  const room = Math.max(1.5, Math.min(4, freeRun(park, E, mul(d, -1), o.id)));
  return {
    runup: [sub(E, mul(d, room)), E],
    trick: [E, X],
    exit: [X, add(X, mul(d, 1.5))],
    anchor: c,
    obstacleId: o.id,
  };
}

/**
 * The route for a plan item: which line to ride, on which side of the obstacle, which way to turn on a ramp.
 * `footing` is the rider's stance (regular = left foot forward).
 */
export function routeFor(spec: VariantSpec, obstacle: Obstacle | undefined, park: Park, footing: Footing): Route {
  const trick = TRICK_BY_ID[spec.trickId];
  if (!obstacle) {
    const f = flatSpot(park);
    const a = sub(f.c, mul(f.d, f.len / 2));
    const b = add(f.c, mul(f.d, f.len / 2));
    const m1 = sub(f.c, mul(f.d, f.len * 0.1));
    const m2 = add(f.c, mul(f.d, f.len * 0.25));
    return { runup: [a, m1], trick: [m1, m2], exit: [m2, b], anchor: f.c };
  }

  const o = obstacle;
  const type = o.type;
  const facts = spec.side ? sideFacts(spec.trickId, spec.side, type) : undefined;
  const transition = trick?.category === 'transition' || facts?.shape === 'ramp';

  // Ramps: ride straight up to the coping, do the trick, come back down.
  const onCoping = RAMP_TYPES.has(type) && type !== 'bank' && (transition || trick?.category === 'grind' || trick?.category === 'slide');
  if (onCoping || type === 'bowl' || (type === 'bank' && transition)) {
    const up: Pt = type === 'bowl' ? [0, -1] : rot([0, -1], o.rotation);
    const c = box(o).c;
    const D = half(o, up);
    const top = add(c, mul(up, D * (type === 'bowl' ? 0.85 : 1)));
    const bottom = type === 'bowl' ? add(c, mul(up, -D * 0.2)) : sub(c, mul(up, D));
    const T = sub(top, mul(up, 0.35));
    const room = type === 'bowl' ? 1.2 : Math.max(1.5, Math.min(4, freeRun(park, bottom, mul(up, -1), o.id)));
    const S = sub(bottom, mul(up, room));
    const id = spec.trickId;
    if (id === 'drop-in') {
      const deck = add(top, mul(up, 0.6));
      return { runup: [clampPt(park, add(deck, mul(up, 0.6))), deck], trick: [deck, sub(top, mul(up, 0.8))], exit: [sub(top, mul(up, 0.8)), S], anchor: top, obstacleId: o.id };
    }
    if (id === 'rock-to-fakie' || id === 'tail-stall' || id === 'nose-stall' || id === 'pump' || (id === 'air' && !spec.side)) {
      const back = mul(rightOf(up), 0.45);
      return { runup: [S, bottom], trick: [bottom, T], exit: [add(T, back), add(S, back)], anchor: T, obstacleId: o.id };
    }
    const left = rampTurnsLeft(facts?.chestToWall ?? true, footing, spec.stance);
    const sideVec = mul(rightOf(up), left ? -1 : 1);
    const T2 = add(T, mul(sideVec, 1.8));
    const arc1 = add(add(T, mul(up, 0.3)), mul(sideVec, 0.3));
    const arc2 = add(add(T, mul(up, 0.3)), mul(sideVec, 1.5));
    return {
      runup: [S, bottom],
      trick: [bottom, T, arc1, arc2, T2],
      exit: [T2, add(sub(bottom, mul(up, 1.2)), mul(sideVec, 1.8))],
      anchor: T,
      obstacleId: o.id,
    };
  }

  // Which way along the obstacle: downhill for rails and stairs, up for kickers, else where there's room to push.
  let d: Pt;
  if (type === 'rail') d = rot([1, 0], o.rotation);
  else if (type === 'stairs') d = rot([0, 1], o.rotation);
  else if (type === 'kicker' || type === 'quarter' || type === 'bank') d = rot([0, -1], o.rotation);
  else d = pickWay(park, o, longAxis(o));

  if (type === 'kicker' || type === 'stairs' || type === 'gap' || type === 'quarter' || type === 'bank') return straight(park, o, d, type === 'kicker' ? 1.5 : 0);

  // Grinds and slides: ride parallel on the right side, then onto the obstacle.
  if (facts?.approach) {
    const c = box(o).c;
    const T = half(o, rightOf(d));
    const onRight = obstacleOnRight(facts, footing, spec.stance);
    const laneOf = (way: Pt) => mul(rightOf(way), onRight ? -1 : 1);
    // A ledge on the edge of the plaza can only be skated from the inside: if the side this trick
    // needs falls outside, ride the other way, which puts the same side on the inside.
    if (type !== 'rail') {
      const area = skateArea(park);
      const lane = (way: Pt) => add(c, mul(laneOf(way), T + 0.8));
      const back = mul(d, -1);
      if (!inArea(area, lane(d)) && inArea(area, lane(back))) d = back;
    }
    const L = half(o, d);
    const lateral = laneOf(d);
    const off = mul(lateral, T + 0.8);
    const E = sub(c, mul(d, L));
    const X = add(c, mul(d, L));
    const room = Math.max(2, Math.min(4.5, freeRun(park, add(E, off), mul(d, -1), o.id)));
    return {
      runup: [clampPt(park, add(sub(E, mul(d, room)), mul(off, 1.3))), add(sub(E, mul(d, 1)), off), add(E, mul(off, 0.3))],
      trick: [add(E, mul(off, 0.3)), add(E, mul(d, 0.6)), sub(X, mul(d, 0.3))],
      exit: [sub(X, mul(d, 0.3)), add(X, mul(d, 1.6))],
      anchor: add(c, mul(off, 1.6)),
      obstacleId: o.id,
    };
  }

  // Manuals, ollies onto or over things: straight down the middle.
  return straight(park, o, d);
}

/** A smooth SVG path through points (Catmull-Rom turned into cubic Béziers). */
export function smoothPath(pts: Pt[]): string {
  if (pts.length < 2) return '';
  if (pts.length === 2) return `M${pts[0][0]} ${pts[0][1]}L${pts[1][0]} ${pts[1][1]}`;
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const c1: Pt = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: Pt = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(2)} ${c1[1].toFixed(2)} ${c2[0].toFixed(2)} ${c2[1].toFixed(2)} ${p2[0].toFixed(2)} ${p2[1].toFixed(2)}`;
  }
  return d;
}
