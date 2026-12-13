import { parseKey } from './variants';
import type { Level, LevelChange, PlanItem, SessionLog, VariantProgress } from './types';

export const DAY = 24 * 60 * 60 * 1000;

/** Minimum spaced-repetition interval by level, in days. Sessions happen every ~1-2 weeks. */
const BASE_INTERVAL: Record<Level, number> = { 0: 7, 1: 7, 2: 7, 3: 14, 4: 30 };
const MAX_INTERVAL = 120;

export type Progress = Record<string, VariantProgress>;

export function emptyProgress(key: string): VariantProgress {
  return { key, level: 0, intervalDays: 7, attempts: 0, landed: 0, consistentSessions: 0 };
}

export function levelOf(progress: Progress, key: string): Level {
  return progress[key]?.level ?? 0;
}

export function isDue(p: VariantProgress, now: number): boolean {
  return p.level >= 2 && (p.dueAt ?? 0) <= now;
}

/**
 * How fresh a known trick is, 0..1. 1 = recently practiced, 0 = overdue by a full interval or more.
 * Undefined for tricks that aren't landed yet.
 */
export function freshness(p: VariantProgress | undefined, now: number): number | undefined {
  if (!p || p.level < 2) return undefined;
  if (!p.dueAt || now <= p.dueAt) return 1;
  const overdueDays = (now - p.dueAt) / DAY;
  return Math.max(0, 1 - overdueDays / Math.max(7, p.intervalDays));
}

/** Onboarding answer for one variant. */
export type ArchaeologyChoice = 'now' | 'sometimes' | 'past' | 'never';

export function progressFromArchaeology(key: string, choice: ArchaeologyChoice, now: number, rand = Math.random): VariantProgress | undefined {
  if (choice === 'never') return undefined;
  const p = emptyProgress(key);
  if (choice === 'past') return { ...p, dormant: true, wasDormant: true };
  const level: Level = choice === 'now' ? 3 : 2;
  const intervalDays = BASE_INTERVAL[level];
  // Spread the first refreshes over the first couple of sessions instead of all at once.
  return { ...p, level, intervalDays, dueAt: now + Math.floor(rand() * intervalDays) * DAY };
}

/** Set a level by hand (from the trick screen). */
export function withManualLevel(prev: VariantProgress | undefined, key: string, level: Level, now: number): VariantProgress {
  const p = prev ?? emptyProgress(key);
  const next: VariantProgress = { ...p, level };
  if (level >= 2) {
    next.intervalDays = Math.max(p.intervalDays, BASE_INTERVAL[level]);
    next.dueAt = now + next.intervalDays * DAY;
    if (p.dormant) {
      next.dormant = false;
      next.revivedAt = now;
    }
  }
  return next;
}

export interface SessionOutcome {
  progress: Progress;
  firstLandings: string[];
  revivals: string[];
  levelChanges: LevelChange[];
  /** obstacle id -> variant keys landed on it in this session */
  landedOn: Record<string, string[]>;
}

/** Sum the per-item stats of a session by variant. */
export function statsByVariant(session: Pick<SessionLog, 'blocks' | 'stats'>): Record<string, { attempts: number; landed: number; obstacleIds: Set<string> }> {
  const out: Record<string, { attempts: number; landed: number; obstacleIds: Set<string> }> = {};
  const items: PlanItem[] = session.blocks.flatMap((b) => b.items);
  for (const item of items) {
    const s = session.stats[item.id];
    if (!s || s.attempts === 0) continue;
    const agg = (out[item.variantKey] ??= { attempts: 0, landed: 0, obstacleIds: new Set() });
    agg.attempts += s.attempts;
    agg.landed += s.landed;
    if (item.obstacleId && s.landed > 0) agg.obstacleIds.add(item.obstacleId);
  }
  return out;
}

/**
 * Apply a finished session to the progress map.
 *
 * Rules:
 * - any landing lifts a variant to level 2 ("landed");
 * - a session with >= 5 landed at >= 60% counts as consistent: level 3; three consistent sessions: level 4;
 * - a known trick that goes badly (>= 3 attempts, < 30%) drops one level, never below 2;
 * - landing a trick revives every dormant variant with the same trick, side and stance;
 * - spaced repetition: good practice doubles the interval, bad practice halves it.
 */
export function applySession(progress: Progress, session: Pick<SessionLog, 'blocks' | 'stats'>, now: number): SessionOutcome {
  const next: Progress = { ...progress };
  const firstLandings: string[] = [];
  const revivals: string[] = [];
  const levelChanges: LevelChange[] = [];
  const landedOn: Record<string, string[]> = {};

  // Landings per obstacle, so the planner knows which sizes are already done.
  const landedPer: Record<string, Record<string, number>> = {};
  for (const item of session.blocks.flatMap((b) => b.items)) {
    const landed = session.stats[item.id]?.landed ?? 0;
    if (!item.obstacleId || !landed) continue;
    const m = (landedPer[item.variantKey] ??= {});
    m[item.obstacleId] = (m[item.obstacleId] ?? 0) + landed;
  }

  for (const [key, s] of Object.entries(statsByVariant(session))) {
    const prev = next[key] ?? emptyProgress(key);
    const p: VariantProgress = { ...prev };
    if (landedPer[key]) {
      const on = { ...(prev.on ?? {}) };
      for (const [id, n] of Object.entries(landedPer[key])) on[id] = (on[id] ?? 0) + n;
      p.on = on;
    }
    p.attempts += s.attempts;
    p.landed += s.landed;
    p.lastPracticedAt = now;
    const rate = s.attempts ? s.landed / s.attempts : 0;
    let level: Level = p.level;

    if (s.landed > 0) {
      p.lastLandedAt = now;
      if (level < 2) {
        level = 2;
        p.firstLandedAt ??= now;
        if (p.dormant) {
          revivals.push(key);
        } else {
          firstLandings.push(key);
        }
      }
      for (const obstacleId of s.obstacleIds) (landedOn[obstacleId] ??= []).push(key);
    } else if (level === 0) {
      level = 1;
    }

    if (s.landed >= 5 && rate >= 0.6) {
      p.consistentSessions += 1;
      if (level < 3) level = 3;
      if (p.consistentSessions >= 3) level = 4;
    } else if (level >= 3 && s.attempts >= 3 && rate < 0.3) {
      level = (level - 1) as Level;
    }

    if (level >= 2) {
      const base = BASE_INTERVAL[level];
      p.intervalDays = rate >= 0.5 ? Math.min(MAX_INTERVAL, Math.max(base, p.intervalDays * 2)) : Math.max(7, Math.round(p.intervalDays / 2));
      p.dueAt = now + p.intervalDays * DAY;
    }

    if (level !== prev.level) levelChanges.push({ key, from: prev.level, to: level });
    p.level = level;
    if (p.dormant && level >= 2) {
      p.dormant = false;
      p.revivedAt = now;
    }
    next[key] = p;
  }

  // Revive dormant variants of the same trick, side and stance landed elsewhere (e.g. another obstacle).
  const landedTricks = new Set(
    Object.entries(statsByVariant(session))
      .filter(([, s]) => s.landed > 0)
      .map(([key]) => {
        const v = parseKey(key);
        return `${v.trickId}|${v.side ?? '-'}|${v.stance}`;
      }),
  );
  for (const p of Object.values(next)) {
    if (!p.dormant) continue;
    const v = parseKey(p.key);
    if (!landedTricks.has(`${v.trickId}|${v.side ?? '-'}|${v.stance}`)) continue;
    next[p.key] = { ...p, dormant: false, revivedAt: now, level: Math.max(p.level, 2) as Level, lastLandedAt: now, firstLandedAt: p.firstLandedAt ?? now, intervalDays: 7, dueAt: now + 7 * DAY };
    revivals.push(p.key);
  }

  return { progress: next, firstLandings, revivals: [...new Set(revivals)], levelChanges, landedOn };
}
