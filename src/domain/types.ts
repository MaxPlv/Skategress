// Core domain types for Skategress.

export type Lang = 'en' | 'ru';

/** A text in every UI language. */
export interface L10n {
  en: string;
  ru: string;
}

export type Category = 'flat' | 'manual' | 'grind' | 'slide' | 'transition';

export const CATEGORIES: Category[] = ['flat', 'manual', 'grind', 'slide', 'transition'];

/**
 * Kinds of skatepark obstacles. `flat` is flatground and is always available.
 */
export type ObstacleType =
  | 'flat' // flatground
  | 'manualpad' // manual pad / manny pad
  | 'ledge' // ledge, box, curb
  | 'flatbar' // flat bar / flat rail
  | 'rail' // down handrail
  | 'bank' // bank / wedge
  | 'quarter' // quarterpipe or miniramp (has coping)
  | 'bowl'
  | 'pyramid' // funbox / pyramid
  | 'kicker' // launch ramp
  | 'stairs' // stair set
  | 'gap';

export const OBSTACLE_TYPES: ObstacleType[] = [
  'flat',
  'manualpad',
  'ledge',
  'flatbar',
  'rail',
  'bank',
  'quarter',
  'bowl',
  'pyramid',
  'kicker',
  'stairs',
  'gap',
];

export type Side = 'fs' | 'bs';
export type Stance = 'regular' | 'fakie' | 'nollie' | 'switch';
export const STANCES: Stance[] = ['regular', 'fakie', 'nollie', 'switch'];

/** How the rider stands: left foot forward (regular) or right foot forward (goofy). */
export type Footing = 'regular' | 'goofy';

/** A trick in the library. Side and stance variants are derived, not listed. */
export interface TrickDef {
  /** kebab-case, stable forever (used as a storage key) */
  id: string;
  /** Canonical English skate name without side or stance prefix, e.g. "50-50", "Kickflip". */
  name: string;
  category: Category;
  /** 1..10, on the easiest obstacle in regular stance. Ollie = 2, kickflip = 4, tre flip = 7. */
  difficulty: number;
  /** 1 = low impact, 2 = can slam, 3 = scary / high-impact. */
  risk: 1 | 2 | 3;
  /** Ids of tricks that should be landed before this one makes sense. */
  prereqs: string[];
  /** Whether the trick has frontside / backside variants. */
  sides: boolean;
  /** Stances that make sense for this trick (always includes 'regular'). */
  stances: Stance[];
  /** Obstacle types where this trick can be done. The FIRST one is where you learn it. */
  obstacles: ObstacleType[];
  /** One line: what the trick is. */
  summary: L10n;
  /** Progression ladder, easiest step first (4-6 steps). */
  steps: L10n[];
  /** Common mistakes, each with its fix (2-4). */
  mistakes: L10n[];
  /** Approach tips for specific obstacle types: speed, angle, where to start. */
  obstacleTips: Partial<Record<ObstacleType, L10n>>;
  /** Optional: what frontside / backside means for this trick. */
  sideNotes?: { fs?: L10n; bs?: L10n };
}

export type Height = 'low' | 'mid' | 'high';

export interface Obstacle {
  id: string;
  type: ObstacleType;
  name: string;
  /** Position and size in park grid units (1 unit ~ 1 m). */
  x: number;
  y: number;
  w: number;
  h: number;
  rotation: 0 | 90 | 180 | 270;
  /** Old coarse size; kept for saves made before `size` existed. */
  height?: Height;
  /** Height in cm, number of steps or gap length in m, depending on the type (see data/obstacles SIZES). */
  size?: number;
}

export interface Park {
  id: string;
  name: string;
  city?: string;
  lat?: number;
  lng?: number;
  /** Grid size in units. */
  width: number;
  height: number;
  obstacles: Obstacle[];
  /** Where to do flatground tricks, in park units; picked automatically when missing. */
  flat?: { x: number; y: number };
  /** Optional background image (data URL), e.g. a satellite screenshot. */
  background?: string;
  backgroundOpacity?: number;
  createdAt: number;
}

/** Mastery level of one trick variant. */
export type Level = 0 | 1 | 2 | 3 | 4;
// 0 never tried, 1 trying, 2 landed, 3 consistent (~7/10), 4 on command (consistent over several sessions)

/** Progress on one cell of the trick matrix: trick x side x stance x obstacle type. */
export interface VariantProgress {
  key: string;
  level: Level;
  /** The rider could do it in the past but not now: a candidate for revival. */
  dormant?: boolean;
  /** Was marked dormant at onboarding; stays true after revival (for stats and the quest). */
  wasDormant?: boolean;
  revivedAt?: number;
  firstLandedAt?: number;
  lastPracticedAt?: number;
  lastLandedAt?: number;
  /** Spaced repetition: days until it should be refreshed again. */
  intervalDays: number;
  dueAt?: number;
  attempts: number;
  landed: number;
  /** Number of sessions where it was consistent (>= 60% with >= 5 landed). */
  consistentSessions: number;
  /** Landings per park obstacle (obstacle id -> count): which sizes the rider has already done. */
  on?: Record<string, number>;
}

export type Feeling = 'fresh' | 'ok' | 'tired' | 'sore';

export type BlockKind = 'warmup' | 'project' | 'variations' | 'revival' | 'game';

export interface PlanItem {
  id: string;
  variantKey: string;
  /** Specific obstacle in the park (absent for flatground). */
  obstacleId?: string;
  /** Why this was suggested. */
  reason: ReasonCode;
  /** For "transfer" reasons: the known variant it builds on. */
  fromKey?: string;
}

export type ReasonCode =
  | 'due' // spaced repetition says refresh it
  | 'known' // filler from known tricks
  | 'project' // the main project
  | 'trying' // already in progress
  | 'transfer-side' // known trick, other side
  | 'transfer-stance' // known trick, other stance
  | 'transfer-obstacle' // known trick, other obstacle
  | 'next' // a new trick whose prerequisites are met
  | 'revival' // dormant trick from the past
  | 'bigger' // solid on a smaller obstacle of the same kind: size up
  | 'game' // S.K.A.T.E.
  | 'line'; // part of a line

export interface PlanBlock {
  kind: BlockKind;
  minutes: number;
  items: PlanItem[];
  /** For the game block: 'skate' (S.K.A.T.E. vs yourself) or 'line'. */
  mode?: 'skate' | 'line';
}

export interface ItemStats {
  attempts: number;
  landed: number;
}

export interface Debrief {
  clicked: string;
  blocked: string;
  note: string;
  body: 'good' | 'sore' | 'hurt';
}

export interface LevelChange {
  key: string;
  from: Level;
  to: Level;
}

export interface SessionLog {
  id: string;
  parkId?: string;
  startedAt: number;
  endedAt?: number;
  plannedMinutes: number;
  feeling: Feeling;
  blocks: PlanBlock[];
  /** Keyed by PlanItem id. */
  stats: Record<string, ItemStats>;
  /** Variant keys landed for the first time (or first time since the past) in this session. */
  firstLandings: string[];
  revivals: string[];
  levelChanges: LevelChange[];
  /** S.K.A.T.E. letters collected (0..5). */
  skateLetters?: number;
  debrief?: Debrief;
}

/** How the rider got here: just starting, skating for years without a long break, or back after one. */
export type Experience = 'new' | 'steady' | 'returned';

export interface Profile {
  name?: string;
  footing: Footing;
  experience?: Experience;
  /** Last year the rider skated before a break, e.g. 2007. Only for riders who came back. */
  pastYear?: number;
  /** The year the rider came back, e.g. 2020. */
  returnYear?: number;
  lang: Lang;
  onboarded: boolean;
}
