import { OBSTACLES } from '../data/obstacles';
import { TRICKS, TRICK_BY_ID } from '../data/tricks';
import type { Lang, ObstacleType, Side, Stance, TrickDef } from './types';

/** One cell of the trick matrix. */
export interface VariantSpec {
  trickId: string;
  side: Side | null;
  stance: Stance;
  obstacle: ObstacleType;
}

const SEP = '|';

export function makeKey(v: VariantSpec): string {
  return [v.trickId, v.side ?? '-', v.stance, v.obstacle].join(SEP);
}

export function parseKey(key: string): VariantSpec {
  const [trickId, side, stance, obstacle] = key.split(SEP);
  return {
    trickId,
    side: side === '-' ? null : (side as Side),
    stance: stance as Stance,
    obstacle: obstacle as ObstacleType,
  };
}

// Trick names stay in English in every language: that's how skaters say them.
const STANCE_PREFIX: Record<Stance, string> = { regular: '', fakie: 'Fakie', nollie: 'Nollie', switch: 'Switch' };

/** "Fakie BS 50-50", "Nollie", "Switch kickflip". */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function trickName(v: Pick<VariantSpec, 'trickId' | 'side' | 'stance'>, _lang?: Lang): string {
  const trick = TRICK_BY_ID[v.trickId];
  const base = trick?.name ?? v.trickId;
  if (v.trickId === 'ollie' && v.stance === 'nollie') return 'Nollie';
  const parts: string[] = [];
  const stance = STANCE_PREFIX[v.stance];
  if (stance) parts.push(stance);
  if (v.side) parts.push(v.side.toUpperCase());
  parts.push(parts.length ? lowerFirst(base) : base);
  return parts.join(' ');
}

function lowerFirst(s: string): string {
  // Keep names that start with a digit or are acronyms as is.
  if (/^[A-Z][a-z]/.test(s)) return s[0].toLowerCase() + s.slice(1);
  return s;
}

export function obstacleTypeLabel(type: ObstacleType, lang: Lang): string {
  return OBSTACLES[type].label[lang];
}

const STANCE_MOD: Record<Stance, number> = { regular: 0, fakie: 0.75, nollie: 1.25, switch: 1.75 };

/**
 * Estimated difficulty of a variant, 1..~14.
 * `sizeMod` is the extra for a particular obstacle's size (see data/obstacles sizeMod): a waist-high bar is not a low one.
 */
export function variantDifficulty(v: VariantSpec, sizeMod = 0): number {
  const trick = TRICK_BY_ID[v.trickId];
  if (!trick) return 10;
  const learnedOn = trick.obstacles[0];
  const obstacleMod = v.obstacle === learnedOn ? 0 : Math.max(0.5, OBSTACLES[v.obstacle].difficultyMod);
  return trick.difficulty + STANCE_MOD[v.stance] + obstacleMod + (v.obstacle === 'flat' ? 0 : sizeMod);
}

export function sidesOf(trick: TrickDef): (Side | null)[] {
  return trick.sides ? ['bs', 'fs'] : [null];
}

/** All variants of a trick, optionally limited to some obstacle types. */
export function variantsOf(trick: TrickDef, obstacleTypes?: Set<ObstacleType>): VariantSpec[] {
  const out: VariantSpec[] = [];
  for (const obstacle of trick.obstacles) {
    if (obstacleTypes && !obstacleTypes.has(obstacle)) continue;
    for (const side of sidesOf(trick)) {
      for (const stance of trick.stances) {
        out.push({ trickId: trick.id, side, stance, obstacle });
      }
    }
  }
  return out;
}

/** The variants where a trick is first learned: regular stance, on its learning obstacle. */
export function rootVariants(trick: TrickDef): VariantSpec[] {
  return sidesOf(trick).map((side) => ({ trickId: trick.id, side, stance: 'regular' as Stance, obstacle: trick.obstacles[0] }));
}

/**
 * Variants shown in onboarding ("Archaeology"): every trick's root variants,
 * plus the stance variants of the ollie, which are how most people measure their stance skills.
 */
export function archaeologyVariants(): VariantSpec[] {
  const out: VariantSpec[] = [];
  for (const trick of TRICKS) {
    out.push(...rootVariants(trick));
    if (trick.id === 'ollie') {
      for (const stance of ['fakie', 'nollie', 'switch'] as Stance[]) {
        out.push({ trickId: 'ollie', side: null, stance, obstacle: 'flat' });
      }
    }
  }
  return out;
}

/** YouTube search for a tutorial. */
export function tutorialUrl(v: Pick<VariantSpec, 'trickId' | 'side' | 'stance'>): string {
  const q = `how to ${trickName(v, 'en')} skateboard tutorial`;
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(q)}`;
}
