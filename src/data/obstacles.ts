import type { Height, L10n, ObstacleType } from '../domain/types';

export interface ObstacleMeta {
  label: L10n;
  /** Default footprint in grid units (1 unit ~ 1 m). */
  w: number;
  h: number;
  color: string;
  /** How much harder a trick gets on this obstacle compared to where it is learned. */
  difficultyMod: number;
  /** Whether the obstacle can be placed on the park map (flatground cannot). */
  placeable: boolean;
}

export const OBSTACLES: Record<ObstacleType, ObstacleMeta> = {
  flat: { label: { en: 'Flatground', ru: 'Флэт' }, w: 0, h: 0, color: '#3a3a3a', difficultyMod: 0, placeable: false },
  manualpad: { label: { en: 'Manual pad', ru: 'Мануал-пад' }, w: 4, h: 2, color: '#8d7bff', difficultyMod: 0.5, placeable: true },
  ledge: { label: { en: 'Ledge', ru: 'Ледж' }, w: 5, h: 1, color: '#ffb547', difficultyMod: 0, placeable: true },
  flatbar: { label: { en: 'Flat bar', ru: 'Флэтбар' }, w: 5, h: 0.5, color: '#4fd1ff', difficultyMod: 0.5, placeable: true },
  rail: { label: { en: 'Handrail', ru: 'Перила' }, w: 4, h: 0.5, color: '#ff5d73', difficultyMod: 2, placeable: true },
  bank: { label: { en: 'Bank', ru: 'Бэнк' }, w: 4, h: 3, color: '#6ee7a8', difficultyMod: 0.5, placeable: true },
  quarter: { label: { en: 'Quarter / mini', ru: 'Квотер / рампа' }, w: 5, h: 2, color: '#f472b6', difficultyMod: 0, placeable: true },
  bowl: { label: { en: 'Bowl', ru: 'Боул' }, w: 6, h: 6, color: '#c084fc', difficultyMod: 0.5, placeable: true },
  pyramid: { label: { en: 'Pyramid / funbox', ru: 'Пирамида / фанбокс' }, w: 5, h: 4, color: '#facc15', difficultyMod: 0.5, placeable: true },
  kicker: { label: { en: 'Kicker', ru: 'Кикер' }, w: 2, h: 2, color: '#fb923c', difficultyMod: 0.5, placeable: true },
  stairs: { label: { en: 'Stairs', ru: 'Ступеньки' }, w: 3, h: 3, color: '#94a3b8', difficultyMod: 1.5, placeable: true },
  gap: { label: { en: 'Gap', ru: 'Гэп' }, w: 3, h: 3, color: '#a3a3a3', difficultyMod: 2, placeable: true },
};

export const HEIGHT_MOD: Record<Height, number> = { low: 0, mid: 0.5, high: 1.5 };

export const HEIGHT_LABEL: Record<Height, L10n> = {
  low: { en: 'Low', ru: 'Низкий' },
  mid: { en: 'Mid', ru: 'Средний' },
  high: { en: 'High', ru: 'Высокий' },
};
