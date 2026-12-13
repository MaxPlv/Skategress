import { TRICKS, TRICK_BY_ID } from '../data/tricks';
import type { Progress } from './mastery';
import { makeKey, parseKey, sidesOf } from './variants';
import type { Category, Obstacle, SessionLog } from './types';

export type RadarAxis = Category | 'stances';
export const RADAR_AXES: RadarAxis[] = ['flat', 'manual', 'grind', 'slide', 'transition', 'stances'];

/** Landed variants per skill area, for the radar chart. */
export function radar(progress: Progress): Record<RadarAxis, number> {
  const r: Record<RadarAxis, number> = { flat: 0, manual: 0, grind: 0, slide: 0, transition: 0, stances: 0 };
  for (const p of Object.values(progress)) {
    if (p.level < 2) continue;
    const v = parseKey(p.key);
    const t = TRICK_BY_ID[v.trickId];
    if (!t) continue;
    const weight = p.level >= 3 ? 1.5 : 1;
    r[t.category] += weight;
    if (v.stance !== 'regular') r.stances += weight;
  }
  return r;
}

export interface QuestState {
  kind: 'catch-up' | 'overtake' | 'none';
  done: number;
  total: number;
  year?: number;
}

/**
 * "Catch up with your {year} self": revive every trick you could do back then.
 * Then "Overtake": know more tricks than back then.
 */
export function quest(progress: Progress, pastYear: number | undefined, pastSkillCount: number | undefined, archived?: Set<string>): QuestState {
  const all = Object.values(progress);
  // Archived tricks don't count: catching up means the tricks you still want.
  const wasDormant = all.filter((p) => p.wasDormant && !archived?.has(parseKey(p.key).trickId));
  if (!pastYear || !wasDormant.length) return { kind: 'none', done: 0, total: 0 };
  const revived = wasDormant.filter((p) => !p.dormant).length;
  if (revived < wasDormant.length) return { kind: 'catch-up', done: revived, total: wasDormant.length, year: pastYear };
  const knownNow = all.filter((p) => p.level >= 2).length;
  const target = (pastSkillCount ?? wasDormant.length) + 1;
  return { kind: 'overtake', done: Math.min(knownNow, target), total: target, year: pastYear };
}

/** Distinct trick + side pairs landed on one obstacle, out of all that are possible there. */
export function obstacleCollection(obstacle: Obstacle, landedKeys: string[] | undefined, archived?: Set<string>): { done: number; total: number } {
  const possible = new Set<string>();
  for (const t of TRICKS) {
    if (!t.obstacles.includes(obstacle.type) || archived?.has(t.id)) continue;
    for (const side of sidesOf(t)) possible.add(`${t.id}|${side ?? '-'}`);
  }
  const done = new Set<string>();
  for (const key of landedKeys ?? []) {
    const v = parseKey(key);
    const id = `${v.trickId}|${v.side ?? '-'}`;
    if (possible.has(id)) done.add(id);
  }
  return { done: done.size, total: possible.size };
}

export interface Totals {
  landed: number;
  consistent: number;
  sessions: number;
  attempts: number;
  newThisMonth: number;
  revived: number;
  minutes: number;
}

export function totals(progress: Progress, sessions: SessionLog[], now: number): Totals {
  const all = Object.values(progress);
  const monthStart = new Date(now);
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);
  const finished = sessions.filter((s) => s.endedAt);
  return {
    landed: all.filter((p) => p.level >= 2).length,
    consistent: all.filter((p) => p.level >= 3).length,
    sessions: finished.length,
    attempts: all.reduce((s, p) => s + p.attempts, 0),
    newThisMonth: finished.filter((s) => s.startedAt >= monthStart.getTime()).reduce((n, s) => n + s.firstLandings.length + s.revivals.length, 0),
    revived: all.filter((p) => p.wasDormant && !p.dormant).length,
    minutes: finished.reduce((m, s) => m + Math.round(((s.endedAt ?? s.startedAt) - s.startedAt) / 60000), 0),
  };
}

/** Best level across all variants of a trick, and how many variants are landed. */
export function trickSummary(progress: Progress, trickId: string): { best: number; landed: number; dormant: boolean } {
  let best = 0;
  let landed = 0;
  let dormant = false;
  for (const p of Object.values(progress)) {
    if (parseKey(p.key).trickId !== trickId) continue;
    best = Math.max(best, p.level);
    if (p.level >= 2) landed += 1;
    if (p.dormant) dormant = true;
  }
  return { best, landed, dormant };
}

export { makeKey };
