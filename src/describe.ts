import { OBSTACLES, obstacleSize, sizeText } from './data/obstacles';
import { getLang, reasonKey, t } from './i18n';
import { obstacleTypeLabel, parseKey, trickName } from './domain/variants';
import type { Park, PlanItem } from './domain/types';

const STANCE_WORD = {
  en: { regular: 'regular', fakie: 'fakie', nollie: 'nollie', switch: 'switch' },
  ru: { regular: 'своей стойке', fakie: 'фейки', nollie: 'нолли', switch: 'свитч' },
} as const;

export function variantTitle(key: string): string {
  return trickName(parseKey(key), getLang());
}

/** Name plus the obstacle when it isn't flatground: "Ollie · Stairs". For lists outside the park context. */
export function variantLabel(key: string): string {
  const spec = parseKey(key);
  const name = trickName(spec, getLang());
  return spec.obstacle === 'flat' ? name : `${name} · ${obstacleTypeLabel(spec.obstacle, getLang())}`;
}

/** Where to do it: the park obstacle's own name, or the obstacle type. */
export function whereLabel(key: string, park?: Park, obstacleId?: string): string {
  const spec = parseKey(key);
  const obstacle = obstacleId ? park?.obstacles.find((o) => o.id === obstacleId) : undefined;
  if (obstacle) {
    const name = obstacle.name || obstacleTypeLabel(obstacle.type, getLang());
    const size = sizeText(obstacle.type, obstacleSize(obstacle), getLang());
    return size ? `${name} · ${size}` : name;
  }
  return obstacleTypeLabel(spec.obstacle, getLang());
}

export function obstacleColor(key: string): string {
  return OBSTACLES[parseKey(key).obstacle].color;
}

export function reasonText(item: Pick<PlanItem, 'reason' | 'fromKey' | 'variantKey'>): string {
  const lang = getLang();
  const spec = parseKey(item.variantKey);
  const from = item.fromKey ? parseKey(item.fromKey) : undefined;
  let fromText = '';
  if (item.reason === 'transfer-side' && from?.side) fromText = from.side.toUpperCase();
  if (item.reason === 'transfer-obstacle' && from) fromText = obstacleTypeLabel(from.obstacle, lang).toLowerCase();
  return t(reasonKey(item.reason), { from: fromText, stance: STANCE_WORD[lang][spec.stance] });
}
