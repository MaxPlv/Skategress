import { sizeMod } from '../data/obstacles';
import { TRICKS, TRICK_BY_ID } from '../data/tricks';
import { DAY, isDue, type Progress } from './mastery';
import { makeKey, parseKey, rootVariants, variantDifficulty, variantsOf, type VariantSpec } from './variants';
import type { BlockKind, Category, Feeling, Obstacle, ObstacleType, Park, PlanBlock, PlanItem, ReasonCode, VariantProgress } from './types';

export interface Candidate {
  key: string;
  spec: VariantSpec;
  obstacleId?: string;
  difficulty: number;
  reason: ReasonCode;
  fromKey?: string;
  score: number;
}

export interface PlanOptions {
  minutes: number;
  feeling: Feeling;
  now: number;
  /** The project variant chosen earlier, kept across sessions until it's consistent. */
  projectKey?: string;
  /** Number of finished sessions (alternates the game block). */
  sessionCount: number;
  /** Trick ids the rider doesn't want to learn: never suggested. */
  archived?: Set<string>;
  rand?: () => number;
}

export interface Plan {
  blocks: PlanBlock[];
  projectKey?: string;
}

let idCounter = 0;
function newId(prefix: string): string {
  idCounter += 1;
  return `${prefix}-${Date.now().toString(36)}-${idCounter}`;
}

/** Obstacle types available in a park; flatground is always there. */
export function availableTypes(park?: Park): Set<ObstacleType> {
  const types = new Set<ObstacleType>(['flat']);
  park?.obstacles.forEach((o) => types.add(o.type));
  return types;
}

function obstaclesOfType(park: Park | undefined, type: ObstacleType): Obstacle[] {
  return (park?.obstacles ?? []).filter((o) => o.type === type);
}

/** Obstacles of a type, smallest first. */
function bySize(park: Park | undefined, type: ObstacleType): Obstacle[] {
  return [...obstaclesOfType(park, type)].sort((a, b) => sizeMod(a) - sizeMod(b));
}

/** The easiest (smallest) obstacle of a type: where to try something new. */
export function easiestObstacle(park: Park | undefined, type: ObstacleType): Obstacle | undefined {
  return bySize(park, type)[0];
}

/**
 * Where to do a trick the rider already knows: one of the obstacles it was landed on,
 * otherwise the smallest one. Never sends a known-on-a-low-bar trick to a waist-high bar.
 */
export function comfortObstacle(park: Park | undefined, type: ObstacleType, p: VariantProgress | undefined, rand: () => number): Obstacle | undefined {
  const list = bySize(park, type);
  const done = list.filter((o) => (p?.on?.[o.id] ?? 0) > 0);
  if (done.length) return done[Math.floor(rand() * done.length)];
  return list[0];
}

/**
 * The next size up: the rider is consistent on this kind of obstacle, and the park has a bigger one
 * they haven't landed it on yet. One step at a time, never a jump of more than ~1 difficulty point.
 */
export function stepUps(progress: Progress, park: Park | undefined, archived?: Set<string>, feeling: Feeling = 'ok'): Candidate[] {
  const out: Candidate[] = [];
  if (!park) return out;
  for (const p of Object.values(progress)) {
    if (p.level < 3) continue;
    const spec = parseKey(p.key);
    const trick = TRICK_BY_ID[spec.trickId];
    if (!trick || spec.obstacle === 'flat' || archived?.has(trick.id)) continue;
    if (feeling === 'sore' || (feeling === 'tired' && trick.risk >= 2)) continue;
    const list = bySize(park, spec.obstacle);
    if (list.length < 2) continue;
    const doneIdx = list.map((o, i) => ((p.on?.[o.id] ?? 0) > 0 ? i : -1)).filter((i) => i >= 0);
    // Without records per obstacle, assume the smallest one is done.
    const best = doneIdx.length ? Math.max(...doneIdx) : 0;
    const next = list.slice(best + 1).find((o) => sizeMod(o) > sizeMod(list[best]));
    if (!next || sizeMod(next) - sizeMod(list[best]) > 1.25) continue;
    const difficulty = variantDifficulty(spec, sizeMod(next));
    out.push({ key: p.key, spec, obstacleId: next.id, difficulty, reason: 'bigger', score: -difficulty });
  }
  return out.sort((a, b) => b.score - a.score);
}

/** Trick ids that have at least one landed variant. */
export function landedTrickIds(progress: Progress): Set<string> {
  const ids = new Set<string>();
  for (const p of Object.values(progress)) if (p.level >= 2) ids.add(parseKey(p.key).trickId);
  return ids;
}

/** Average difficulty of the rider's five hardest landed variants: a rough skill estimate. */
export function skillEstimate(progress: Progress): number {
  const ds = Object.values(progress)
    .filter((p) => p.level >= 2)
    .map((p) => variantDifficulty(parseKey(p.key)))
    .sort((a, b) => b - a)
    .slice(0, 5);
  if (!ds.length) return 2;
  return ds.reduce((a, b) => a + b, 0) / ds.length;
}

function categoryShares(progress: Progress): Record<Category, number> {
  const counts: Record<Category, number> = { flat: 0, manual: 0, grind: 0, slide: 0, transition: 0 };
  let total = 0;
  for (const p of Object.values(progress)) {
    if (p.level < 2) continue;
    const t = TRICK_BY_ID[parseKey(p.key).trickId];
    if (!t) continue;
    counts[t.category] += 1;
    total += 1;
  }
  const shares = { ...counts };
  for (const c of Object.keys(shares) as Category[]) shares[c] = total ? counts[c] / total : 0;
  return shares;
}

/**
 * The "adjacent possible": variants one step away from what the rider can do, in this park.
 * - a new trick whose prerequisites are landed;
 * - a known trick on the other side, in another stance, or on another obstacle.
 */
export function frontier(progress: Progress, park: Park | undefined, feeling: Feeling = 'ok', onlyType?: ObstacleType, archived?: Set<string>): Candidate[] {
  const types = availableTypes(park);
  const landed = landedTrickIds(progress);
  const skill = skillEstimate(progress);
  const shares = categoryShares(progress);
  const lvl = (spec: VariantSpec) => progress[makeKey(spec)]?.level ?? 0;
  const out: Candidate[] = [];

  for (const trick of TRICKS) {
    if (archived?.has(trick.id)) continue;
    if (feeling === 'sore' && trick.risk >= 2) continue;
    const prereqsMet = trick.prereqs.every((id) => !TRICK_BY_ID[id] || landed.has(id));
    for (const spec of variantsOf(trick, types)) {
      if (onlyType && spec.obstacle !== onlyType) continue;
      const key = makeKey(spec);
      const p = progress[key];
      if (p && (p.level >= 2 || p.dormant)) continue;

      let reason: ReasonCode | undefined;
      let fromKey: string | undefined;
      const isRoot = spec.stance === 'regular' && spec.obstacle === trick.obstacles[0];
      if (isRoot && prereqsMet) {
        reason = p?.level === 1 ? 'trying' : 'next';
      } else {
        const otherSide = spec.side ? { ...spec, side: spec.side === 'bs' ? 'fs' : 'bs' } as VariantSpec : undefined;
        const regular = spec.stance !== 'regular' ? { ...spec, stance: 'regular' } as VariantSpec : undefined;
        const learnedOn = spec.obstacle !== trick.obstacles[0] ? { ...spec, obstacle: trick.obstacles[0] } as VariantSpec : undefined;
        const elsewhere = trick.obstacles
          .filter((o) => o !== spec.obstacle)
          .map((o) => ({ ...spec, obstacle: o }) as VariantSpec)
          .find((v) => lvl(v) >= 2);
        if (regular && lvl(regular) >= 3) {
          reason = 'transfer-stance';
          fromKey = makeKey(regular);
        } else if (otherSide && lvl(otherSide) >= 2) {
          reason = 'transfer-side';
          fromKey = makeKey(otherSide);
        } else if (learnedOn && lvl(learnedOn) >= 2) {
          reason = 'transfer-obstacle';
          fromKey = makeKey(learnedOn);
        } else if (elsewhere && spec.stance === 'regular') {
          reason = 'transfer-obstacle';
          fromKey = makeKey(elsewhere);
        }
        if (reason && p?.level === 1) reason = 'trying';
      }
      if (!reason) continue;

      const obstacle = spec.obstacle === 'flat' ? undefined : easiestObstacle(park, spec.obstacle);
      const difficulty = variantDifficulty(spec, obstacle ? sizeMod(obstacle) : 0);
      if (difficulty > skill + 3) continue;

      let score = -Math.abs(difficulty - (skill + 0.75));
      if (reason === 'trying') score += 1;
      if (reason.startsWith('transfer')) score += 0.5;
      score += 0.6 * (1 - shares[trick.category]);
      if (spec.obstacle !== 'flat') score += 0.2;
      if (feeling === 'tired') score -= trick.risk === 3 ? 1.5 : trick.risk === 2 ? 0.4 : 0;
      if (feeling === 'fresh' && trick.risk >= 2) score += 0.1;

      out.push({ key, spec, obstacleId: obstacle?.id, difficulty, reason, fromKey, score });
    }
  }
  return out.sort((a, b) => b.score - a.score);
}

function itemFromCandidate(c: Candidate, reason?: ReasonCode): PlanItem {
  return { id: newId('it'), variantKey: c.key, obstacleId: c.obstacleId, reason: reason ?? c.reason, fromKey: c.fromKey };
}

function shuffle<T>(arr: T[], rand: () => number): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Known (landed) variants that can be done in this park. */
function knownHere(progress: Progress, park: Park | undefined, archived?: Set<string>) {
  const types = availableTypes(park);
  return Object.values(progress).filter((p) => {
    const spec = parseKey(p.key);
    return p.level >= 2 && types.has(spec.obstacle) && !archived?.has(spec.trickId);
  });
}

const WEIGHTS: Record<Feeling, Record<BlockKind, number>> = {
  fresh: { warmup: 0.12, project: 0.35, variations: 0.25, revival: 0.14, game: 0.14 },
  ok: { warmup: 0.12, project: 0.33, variations: 0.25, revival: 0.15, game: 0.15 },
  tired: { warmup: 0.15, project: 0.25, variations: 0.25, revival: 0.13, game: 0.22 },
  sore: { warmup: 0.18, project: 0.25, variations: 0.27, revival: 0.1, game: 0.2 },
};

/** Build today's session: warm-up, project, variations, revival, game. */
export function generatePlan(progress: Progress, park: Park | undefined, opts: PlanOptions): Plan {
  const rand = opts.rand ?? Math.random;
  const { now, feeling, minutes } = opts;
  const types = availableTypes(park);
  const archived = opts.archived;
  const candidates = frontier(progress, park, feeling, undefined, archived);
  const known = knownHere(progress, park, archived);
  const usedKeys = new Set<string>();

  // Project: keep the current one until it's consistent, otherwise pick the best new trick.
  let project: PlanItem | undefined;
  let projectKey: string | undefined;
  const current = opts.projectKey ? progress[opts.projectKey] : undefined;
  const currentSpec = opts.projectKey ? parseKey(opts.projectKey) : undefined;
  if (opts.projectKey && currentSpec && types.has(currentSpec.obstacle) && (current?.level ?? 0) < 3 && TRICK_BY_ID[currentSpec.trickId] && !archived?.has(currentSpec.trickId)) {
    const trick = TRICK_BY_ID[currentSpec.trickId];
    if (!(feeling === 'sore' && trick.risk >= 2)) {
      const obstacle = currentSpec.obstacle === 'flat' ? undefined : easiestObstacle(park, currentSpec.obstacle);
      project = { id: newId('it'), variantKey: opts.projectKey, obstacleId: obstacle?.id, reason: 'project' };
      projectKey = opts.projectKey;
    }
  }
  if (!project) {
    const pick = candidates.find((c) => c.reason === 'trying' || c.reason === 'next') ?? candidates[0];
    if (pick) {
      project = itemFromCandidate(pick, 'project');
      projectKey = pick.key;
    }
  }
  if (project) usedKeys.add(project.variantKey);
  const projectTrick = projectKey ? parseKey(projectKey).trickId : undefined;

  // Variations: one size-up if there is one, then transfers and next tricks on different obstacles.
  const variationCount = minutes <= 60 ? 2 : 3;
  const variations: PlanItem[] = [];
  const usedTypes = new Set<ObstacleType>();
  const bigger = stepUps(progress, park, archived, feeling).find((c) => c.spec.trickId !== projectTrick);
  if (bigger) {
    variations.push(itemFromCandidate(bigger));
    usedKeys.add(bigger.key);
    usedTypes.add(bigger.spec.obstacle);
  }
  for (const pass of [0, 1]) {
    for (const c of candidates) {
      if (variations.length >= variationCount) break;
      if (usedKeys.has(c.key) || c.spec.trickId === projectTrick) continue;
      if (pass === 0 && usedTypes.has(c.spec.obstacle)) continue;
      variations.push(itemFromCandidate(c));
      usedKeys.add(c.key);
      usedTypes.add(c.spec.obstacle);
    }
  }

  // Revival: dormant tricks from the past, easiest first.
  const revivalCount = feeling === 'tired' || feeling === 'sore' ? 1 : 2;
  const revival: PlanItem[] = Object.values(progress)
    .filter((p) => p.dormant)
    .map((p) => {
      const spec = parseKey(p.key);
      const trick = TRICK_BY_ID[spec.trickId];
      if (!trick || archived?.has(trick.id)) return undefined;
      if (feeling === 'sore' && trick.risk >= 2) return undefined;
      // If the park lacks the obstacle, try the trick on another one it has.
      const type = types.has(spec.obstacle) ? spec.obstacle : trick.obstacles.find((o) => types.has(o));
      if (!type) return undefined;
      const s = { ...spec, obstacle: type };
      const obstacle = type === 'flat' ? undefined : easiestObstacle(park, type);
      return { s, obstacle, d: variantDifficulty(s, obstacle ? sizeMod(obstacle) : 0) };
    })
    .filter((x): x is NonNullable<typeof x> => !!x)
    .sort((a, b) => a.d - b.d)
    .filter((x) => !usedKeys.has(makeKey(x.s)))
    .slice(0, revivalCount)
    .map((x) => {
      usedKeys.add(makeKey(x.s));
      return { id: newId('it'), variantKey: makeKey(x.s), obstacleId: x.obstacle?.id, reason: 'revival' as ReasonCode };
    });

  // Warm-up: known tricks due for a refresh, easiest first; fill with other known tricks.
  const warmupCount = minutes >= 120 ? 5 : 4;
  const due = known
    .filter((p) => isDue(p, now) && !usedKeys.has(p.key))
    .sort((a, b) => variantDifficulty(parseKey(a.key)) - variantDifficulty(parseKey(b.key)));
  const warmupPicks = due.slice(0, warmupCount).map((p) => ({ key: p.key, reason: 'due' as ReasonCode }));
  if (warmupPicks.length < warmupCount) {
    const fillers = shuffle(
      known.filter((p) => !usedKeys.has(p.key) && !warmupPicks.some((w) => w.key === p.key)),
      rand,
    ).sort((a, b) => variantDifficulty(parseKey(a.key)) - variantDifficulty(parseKey(b.key)));
    for (const p of fillers.slice(0, warmupCount - warmupPicks.length)) warmupPicks.push({ key: p.key, reason: 'known' });
  }
  if (!warmupPicks.length) {
    // Nothing known yet: warm up with the basics.
    for (const id of ['kickturn', 'manual', 'ollie']) {
      const t = TRICK_BY_ID[id];
      if (!t || archived?.has(id)) continue;
      const spec = rootVariants(t).find((v) => types.has(v.obstacle)) ?? { ...rootVariants(t)[0], obstacle: 'flat' as ObstacleType };
      if (!types.has(spec.obstacle)) continue;
      const key = makeKey(spec);
      if (usedKeys.has(key)) continue;
      warmupPicks.push({ key, reason: 'known' });
    }
  }
  const warmup: PlanItem[] = warmupPicks.map((w) => {
    usedKeys.add(w.key);
    const spec = parseKey(w.key);
    return { id: newId('it'), variantKey: w.key, obstacleId: spec.obstacle === 'flat' ? undefined : comfortObstacle(park, spec.obstacle, progress[w.key], rand)?.id, reason: w.reason };
  });

  // Game: S.K.A.T.E. against yourself, or a line through the park.
  let game: PlanBlock | undefined;
  if (known.length >= 3) {
    // S.K.A.T.E. is played with real tricks: no kickturns or pumping.
    const skateable = known.filter((p) => {
      const t = TRICK_BY_ID[parseKey(p.key).trickId];
      return t && t.category !== 'transition' && t.difficulty >= 2;
    });
    const mode: 'skate' | 'line' = skateable.length >= 5 && opts.sessionCount % 2 === 0 ? 'skate' : 'line';
    if (mode === 'skate') {
      const picks = shuffle(skateable, rand).slice(0, 10);
      game = {
        kind: 'game',
        mode,
        minutes: 0,
        items: picks.map((p) => {
          const spec = parseKey(p.key);
          return { id: newId('it'), variantKey: p.key, obstacleId: spec.obstacle === 'flat' ? undefined : comfortObstacle(park, spec.obstacle, p, rand)?.id, reason: 'game' as ReasonCode };
        }),
      };
    } else {
      // A line: up to three known tricks on different obstacles, flatground allowed once.
      const seen = new Set<ObstacleType>();
      const line: PlanItem[] = [];
      for (const p of shuffle(known, rand)) {
        const spec = parseKey(p.key);
        if (seen.has(spec.obstacle)) continue;
        seen.add(spec.obstacle);
        line.push({ id: newId('it'), variantKey: p.key, obstacleId: spec.obstacle === 'flat' ? undefined : comfortObstacle(park, spec.obstacle, p, rand)?.id, reason: 'line' });
        if (line.length === 3) break;
      }
      if (line.length >= 2) game = { kind: 'game', mode, minutes: 0, items: line };
    }
  }

  const blocks: PlanBlock[] = [];
  if (warmup.length) blocks.push({ kind: 'warmup', minutes: 0, items: warmup });
  if (project) blocks.push({ kind: 'project', minutes: 0, items: [project] });
  if (variations.length) blocks.push({ kind: 'variations', minutes: 0, items: variations });
  if (revival.length) blocks.push({ kind: 'revival', minutes: 0, items: revival });
  if (game) blocks.push(game);

  // Share the time between the blocks that made it, in steps of 5 minutes.
  const w = WEIGHTS[feeling];
  const total = blocks.reduce((s, b) => s + w[b.kind], 0) || 1;
  let left = minutes;
  blocks.forEach((b, i) => {
    const m = i === blocks.length - 1 ? left : Math.max(5, Math.round((minutes * w[b.kind]) / total / 5) * 5);
    b.minutes = Math.max(5, m);
    left -= b.minutes;
  });

  return { blocks, projectKey };
}

/** When is the next session "due"? Used for a gentle nudge on the Today screen. */
export function daysSince(ts: number | undefined, now: number): number | undefined {
  return ts ? Math.floor((now - ts) / DAY) : undefined;
}
