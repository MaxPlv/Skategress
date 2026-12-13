import type { Height, L10n, Obstacle, ObstacleType } from '../domain/types';

export interface ObstacleMeta {
  label: L10n;
  /** Default footprint in grid units (1 unit ~ 1 m). */
  w: number;
  h: number;
  color: string;
  /** How much harder a trick gets on this obstacle compared to where it is learned (at its smallest size). */
  difficultyMod: number;
  /** Whether the obstacle can be placed on the park map (flatground cannot). */
  placeable: boolean;
}

export const OBSTACLES: Record<ObstacleType, ObstacleMeta> = {
  flat: { label: { en: 'Flatground', ru: 'Флэт' }, w: 0, h: 0, color: '#3a3a3a', difficultyMod: 0, placeable: false },
  manualpad: { label: { en: 'Manual pad', ru: 'Мануал-пад' }, w: 4, h: 2, color: '#8d7bff', difficultyMod: 0.5, placeable: true },
  ledge: { label: { en: 'Ledge', ru: 'Ледж' }, w: 5, h: 1, color: '#ffb547', difficultyMod: 0, placeable: true },
  flatbar: { label: { en: 'Flat bar', ru: 'Флэтбар' }, w: 5, h: 0.5, color: '#4fd1ff', difficultyMod: 0.5, placeable: true },
  rail: { label: { en: 'Handrail', ru: 'Перила' }, w: 4, h: 0.5, color: '#ff5d73', difficultyMod: 1.5, placeable: true },
  bank: { label: { en: 'Bank', ru: 'Бэнк' }, w: 4, h: 3, color: '#6ee7a8', difficultyMod: 0.5, placeable: true },
  quarter: { label: { en: 'Quarter / mini', ru: 'Квотер / рампа' }, w: 5, h: 2, color: '#f472b6', difficultyMod: 0, placeable: true },
  bowl: { label: { en: 'Bowl', ru: 'Боул' }, w: 6, h: 6, color: '#c084fc', difficultyMod: 0.5, placeable: true },
  pyramid: { label: { en: 'Pyramid / funbox', ru: 'Пирамида / фанбокс' }, w: 5, h: 4, color: '#facc15', difficultyMod: 0.5, placeable: true },
  kicker: { label: { en: 'Kicker', ru: 'Кикер' }, w: 2, h: 2, color: '#fb923c', difficultyMod: 0.5, placeable: true },
  stairs: { label: { en: 'Stairs', ru: 'Ступеньки' }, w: 3, h: 3, color: '#94a3b8', difficultyMod: 1, placeable: true },
  gap: { label: { en: 'Gap', ru: 'Гэп' }, w: 3, h: 3, color: '#a3a3a3', difficultyMod: 1.5, placeable: true },
};

// ───────────────────────────── Sizes ─────────────────────────────
// Each obstacle has one size number. What it measures depends on the type:
// height in cm (ledges, bars, ramps), number of steps (stairs, handrails) or length in metres (gaps).

export type SizeUnit = 'cm' | 'steps' | 'm';

export interface SizePreset {
  value: number;
  /** How big that is, in words: "knee high", "mini ramp". */
  hint: L10n;
}

export interface SizeSpec {
  unit: SizeUnit;
  presets: SizePreset[];
  default: number;
  /** Extra difficulty by size: piecewise linear [size, mod] points, smallest size first. */
  curve: [number, number][];
}

const h = (en: string, ru: string): L10n => ({ en, ru });

export const SIZES: Record<ObstacleType, SizeSpec | undefined> = {
  flat: undefined,
  manualpad: {
    unit: 'cm',
    default: 25,
    presets: [
      { value: 15, hint: h('ankle high', 'по щиколотку') },
      { value: 25, hint: h('mid shin', 'по голень') },
      { value: 40, hint: h('below the knee', 'ниже колена') },
    ],
    curve: [[15, 0], [25, 0.25], [40, 0.75]],
  },
  ledge: {
    unit: 'cm',
    default: 35,
    presets: [
      { value: 20, hint: h('curb', 'бордюр') },
      { value: 35, hint: h('mid shin', 'по голень') },
      { value: 50, hint: h('knee high', 'по колено') },
      { value: 70, hint: h('above the knee', 'выше колена') },
    ],
    curve: [[20, 0], [35, 0.25], [50, 0.75], [70, 1.5], [100, 2.5]],
  },
  flatbar: {
    unit: 'cm',
    default: 40,
    presets: [
      { value: 25, hint: h('low', 'низкий') },
      { value: 40, hint: h('mid shin', 'по голень') },
      { value: 55, hint: h('knee high', 'по колено') },
      { value: 75, hint: h('mid thigh', 'по бедро') },
      { value: 95, hint: h('waist high', 'по пояс') },
    ],
    curve: [[25, 0], [40, 0.5], [55, 1], [75, 1.75], [95, 2.5]],
  },
  rail: {
    unit: 'steps',
    default: 5,
    presets: [
      { value: 3, hint: h('short, gentle', 'короткие, пологие') },
      { value: 5, hint: h('medium', 'средние') },
      { value: 7, hint: h('long', 'длинные') },
      { value: 10, hint: h('big', 'большие') },
    ],
    curve: [[3, 0], [5, 0.75], [7, 1.5], [10, 2.5]],
  },
  stairs: {
    unit: 'steps',
    default: 3,
    presets: [
      { value: 2, hint: h('a couple of steps', 'пара ступенек') },
      { value: 3, hint: h('3-stair', 'трёшка') },
      { value: 5, hint: h('5-stair', 'пятёрка') },
      { value: 7, hint: h('big set', 'большой сет') },
    ],
    curve: [[2, 0], [3, 0.25], [5, 1], [7, 1.75], [10, 2.5]],
  },
  bank: {
    unit: 'cm',
    default: 100,
    presets: [
      { value: 50, hint: h('low wedge', 'низкий клин') },
      { value: 100, hint: h('waist high', 'по пояс') },
      { value: 150, hint: h('tall', 'высокий') },
    ],
    curve: [[50, 0], [100, 0.25], [150, 0.75]],
  },
  quarter: {
    unit: 'cm',
    default: 100,
    presets: [
      { value: 60, hint: h('mini', 'мини') },
      { value: 100, hint: h('waist high', 'по пояс') },
      { value: 150, hint: h('chest high', 'по грудь') },
      { value: 200, hint: h('over your head', 'выше головы') },
      { value: 300, hint: h('vert', 'верт') },
    ],
    curve: [[60, 0], [100, 0.25], [150, 0.75], [200, 1.25], [300, 2.5]],
  },
  bowl: {
    unit: 'cm',
    default: 180,
    presets: [
      { value: 120, hint: h('shallow', 'мелкий') },
      { value: 180, hint: h('medium', 'средний') },
      { value: 250, hint: h('deep', 'глубокий') },
    ],
    curve: [[120, 0], [180, 0.5], [250, 1.25]],
  },
  pyramid: {
    unit: 'cm',
    default: 70,
    presets: [
      { value: 40, hint: h('low', 'низкая') },
      { value: 70, hint: h('medium', 'средняя') },
      { value: 100, hint: h('tall', 'высокая') },
    ],
    curve: [[40, 0], [70, 0.25], [100, 0.75]],
  },
  kicker: {
    unit: 'cm',
    default: 50,
    presets: [
      { value: 30, hint: h('small', 'маленький') },
      { value: 50, hint: h('medium', 'средний') },
      { value: 80, hint: h('big', 'большой') },
    ],
    curve: [[30, 0], [50, 0.5], [80, 1.25]],
  },
  gap: {
    unit: 'm',
    default: 2.5,
    presets: [
      { value: 1.5, hint: h('short', 'короткий') },
      { value: 2.5, hint: h('medium', 'средний') },
      { value: 4, hint: h('long', 'длинный') },
    ],
    curve: [[1.5, 0], [2.5, 0.75], [4, 2]],
  },
};

/** Old saves stored low / mid / high instead of a size. */
const LEGACY_PRESET: Record<Height, number> = { low: 0, mid: 1, high: 2 };

/** The obstacle's size, falling back to the old low/mid/high field. */
export function obstacleSize(o: Pick<Obstacle, 'type' | 'size' | 'height'>): number | undefined {
  const spec = SIZES[o.type];
  if (!spec) return undefined;
  if (typeof o.size === 'number') return o.size;
  if (o.height) {
    const i = Math.min(spec.presets.length - 1, LEGACY_PRESET[o.height] + (spec.presets.length > 3 ? 1 : 0));
    return spec.presets[Math.max(0, i)].value;
  }
  return spec.default;
}

function interpolate(x: number, curve: [number, number][]): number {
  if (x <= curve[0][0]) return curve[0][1];
  for (let i = 1; i < curve.length; i++) {
    const [x1, y1] = curve[i];
    const [x0, y0] = curve[i - 1];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  const [xa, ya] = curve[curve.length - 2];
  const [xb, yb] = curve[curve.length - 1];
  return yb + ((x - xb) / (xb - xa)) * (yb - ya);
}

/** How much harder tricks get on this particular obstacle because of its size. */
export function sizeMod(o: Pick<Obstacle, 'type' | 'size' | 'height'>): number {
  const spec = SIZES[o.type];
  const size = obstacleSize(o);
  if (!spec || size === undefined) return 0;
  return Math.max(0, interpolate(size, spec.curve));
}

/** "45 cm", "5 steps", "2.5 m". */
export function sizeText(type: ObstacleType, size: number | undefined, lang: 'en' | 'ru'): string {
  const spec = SIZES[type];
  if (!spec || size === undefined) return '';
  if (spec.unit === 'cm') return lang === 'ru' ? `${size} см` : `${size} cm`;
  if (spec.unit === 'm') return lang === 'ru' ? `${String(size).replace('.', ',')} м` : `${size} m`;
  if (lang === 'en') return `${size} ${size === 1 ? 'step' : 'steps'}`;
  const n10 = size % 10;
  const n100 = size % 100;
  const word = n10 === 1 && n100 !== 11 ? 'ступенька' : n10 >= 2 && n10 <= 4 && (n100 < 12 || n100 > 14) ? 'ступеньки' : 'ступенек';
  return `${size} ${word}`;
}

/** The closest preset's words for a size, e.g. "knee high". */
export function sizeHint(type: ObstacleType, size: number | undefined): L10n | undefined {
  const spec = SIZES[type];
  if (!spec || size === undefined) return undefined;
  return [...spec.presets].sort((a, b) => Math.abs(a.value - size) - Math.abs(b.value - size))[0]?.hint;
}
