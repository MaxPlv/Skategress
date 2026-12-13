import { OBSTACLES, SIZES } from './data/obstacles';
import { obstacleTypeLabel } from './domain/variants';
import { getLang } from './i18n';
import { uid } from './store';
import type { Obstacle, ObstacleType, Park } from './domain/types';

export const PARK_W = 30;
export const PARK_H = 20;

export function newPark(name: string, city?: string): Park {
  return { id: uid('p'), name, city, width: PARK_W, height: PARK_H, obstacles: [], createdAt: Date.now(), backgroundOpacity: 0.5 };
}

/** Footprint of an obstacle after rotation. */
export function footprint(o: Pick<Obstacle, 'w' | 'h' | 'rotation'>): { w: number; h: number } {
  return o.rotation === 90 || o.rotation === 270 ? { w: o.h, h: o.w } : { w: o.w, h: o.h };
}

function overlaps(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }, gap = 1) {
  return a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;
}

/** Default footprint: stairs and handrails get longer with more steps. */
function defaultFootprint(type: ObstacleType, size: number | undefined): { w: number; h: number } {
  const meta = OBSTACLES[type];
  if (type === 'stairs' && size) return { w: meta.w, h: Math.max(1.5, Math.round((size * 0.35 + 0.4) * 2) / 2) };
  if (type === 'rail' && size) return { w: Math.max(2.5, Math.round((size * 0.4 + 1.5) * 2) / 2), h: meta.h };
  if (type === 'gap' && size) return { w: meta.w, h: Math.max(1.5, size + 1) };
  return { w: meta.w, h: meta.h };
}

/** A new obstacle of a type, placed in the first free spot of the park grid. */
export function newObstacle(park: Pick<Park, 'width' | 'height' | 'obstacles'>, type: ObstacleType, size?: number): Obstacle {
  const sameType = park.obstacles.filter((o) => o.type === type).length;
  const base = obstacleTypeLabel(type, getLang());
  const s = size ?? SIZES[type]?.default;
  const o: Obstacle = {
    id: uid('o'),
    type,
    name: sameType ? `${base} ${sameType + 1}` : base,
    x: 1,
    y: 1,
    ...defaultFootprint(type, s),
    rotation: 0,
    size: s,
  };
  const rects = park.obstacles.map((p) => ({ x: p.x, y: p.y, ...footprint(p) }));
  for (let y = 1; y + o.h <= park.height - 1; y++) {
    for (let x = 1; x + o.w <= park.width - 1; x++) {
      const r = { x, y, w: o.w, h: o.h };
      if (!rects.some((q) => overlaps(r, q))) return { ...o, x, y };
    }
  }
  return o;
}
