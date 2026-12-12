import { TRICK_BY_ID } from '../data/tricks';
import type { Progress } from './mastery';
import { parseKey } from './variants';
import type { L10n, Park, SessionLog } from './types';

export interface AchievementContext {
  progress: Progress;
  sessions: SessionLog[];
  park?: Park;
  obstacleLog: Record<string, string[]>;
  pastYear?: number;
}

export interface Achievement {
  id: string;
  icon: string;
  title: L10n;
  desc: L10n;
  check: (ctx: AchievementContext) => boolean;
}

/** Variants landed during sessions in the app (onboarding answers don't count). */
function landedInApp(ctx: AchievementContext) {
  return Object.values(ctx.progress).filter((p) => p.lastLandedAt);
}

const finished = (ctx: AchievementContext) => ctx.sessions.filter((s) => s.endedAt);

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first-session',
    icon: '🛹',
    title: { en: 'Dropped in', ru: 'Сезон открыт' },
    desc: { en: 'Finish your first session.', ru: 'Закончи первую сессию.' },
    check: (c) => finished(c).length >= 1,
  },
  {
    id: 'first-new',
    icon: '✨',
    title: { en: 'Fresh one', ru: 'Новенький' },
    desc: { en: 'Land a trick you never did before.', ru: 'Приземли трюк, который раньше не получался.' },
    check: (c) => c.sessions.some((s) => s.firstLandings.length > 0),
  },
  {
    id: 'new-10',
    icon: '🔟',
    title: { en: 'Ten new', ru: 'Десятка' },
    desc: { en: 'Land 10 new trick variants.', ru: 'Приземли 10 новых вариантов трюков.' },
    check: (c) => c.sessions.reduce((n, s) => n + s.firstLandings.length, 0) >= 10,
  },
  {
    id: 'revival',
    icon: '⚡',
    title: { en: 'Back from the dead', ru: 'Воскрешение' },
    desc: { en: 'Land a trick from your past for the first time since.', ru: 'Приземли трюк из прошлого — впервые с тех пор.' },
    check: (c) => Object.values(c.progress).some((p) => p.wasDormant && !p.dormant),
  },
  {
    id: 'revival-5',
    icon: '📼',
    title: { en: 'Old school is back', ru: 'Олдскул вернулся' },
    desc: { en: 'Revive 5 tricks from your past.', ru: 'Верни 5 трюков из прошлого.' },
    check: (c) => Object.values(c.progress).filter((p) => p.wasDormant && !p.dormant).length >= 5,
  },
  {
    id: 'caught-up',
    icon: '🏁',
    title: { en: 'Caught up', ru: 'Как раньше' },
    desc: { en: 'Revive every trick you could do back in the day.', ru: 'Верни все трюки, которые получались раньше.' },
    check: (c) => {
      const was = Object.values(c.progress).filter((p) => p.wasDormant);
      return was.length >= 3 && was.every((p) => !p.dormant);
    },
  },
  {
    id: 'both-ways',
    icon: '↔️',
    title: { en: 'Both ways', ru: 'В обе стороны' },
    desc: { en: 'Land the same trick frontside and backside.', ru: 'Сделай один трюк и FS, и BS.' },
    check: (c) => {
      const sides = new Map<string, Set<string>>();
      for (const p of landedInApp(c)) {
        const v = parseKey(p.key);
        if (!v.side) continue;
        const id = `${v.trickId}|${v.stance}`;
        if (!sides.has(id)) sides.set(id, new Set());
        sides.get(id)!.add(v.side);
      }
      // The other side can come from onboarding, but at least one must be landed in a session.
      for (const p of Object.values(c.progress)) {
        if (p.level < 2) continue;
        const v = parseKey(p.key);
        if (!v.side) continue;
        const id = `${v.trickId}|${v.stance}`;
        if (sides.has(id)) sides.get(id)!.add(v.side);
      }
      return [...sides.values()].some((s) => s.size === 2);
    },
  },
  {
    id: 'switch-hitter',
    icon: '🔀',
    title: { en: 'Switch hitter', ru: 'Свитч' },
    desc: { en: 'Land any trick switch.', ru: 'Приземли любой трюк в свитче.' },
    check: (c) => landedInApp(c).some((p) => parseKey(p.key).stance === 'switch'),
  },
  {
    id: 'fakie-five',
    icon: '↩️',
    title: { en: 'Fakie friend', ru: 'Фейки ×5' },
    desc: { en: 'Land 5 different tricks fakie.', ru: 'Приземли 5 разных трюков из фейки.' },
    check: (c) => landedInApp(c).filter((p) => parseKey(p.key).stance === 'fakie').length >= 5,
  },
  {
    id: 'full-park',
    icon: '🗺️',
    title: { en: 'Whole park', ru: 'Весь парк' },
    desc: { en: 'Land something on every obstacle of your park.', ru: 'Приземли хоть что-то на каждом объекте своего парка.' },
    check: (c) => !!c.park && c.park.obstacles.length >= 3 && c.park.obstacles.every((o) => (c.obstacleLog[o.id] ?? []).length > 0),
  },
  {
    id: 'ledge-rat',
    icon: '🧱',
    title: { en: 'Ledge rat', ru: 'Леджевая крыса' },
    desc: { en: 'Land 10 different grinds and slides.', ru: 'Приземли 10 разных грайндов и слайдов.' },
    check: (c) =>
      landedInApp(c).filter((p) => {
        const cat = TRICK_BY_ID[parseKey(p.key).trickId]?.category;
        return cat === 'grind' || cat === 'slide';
      }).length >= 10,
  },
  {
    id: 'tranny',
    icon: '🌊',
    title: { en: 'Tranny time', ru: 'Транзишн' },
    desc: { en: 'Land 5 transition tricks.', ru: 'Приземли 5 трюков на рампе.' },
    check: (c) => landedInApp(c).filter((p) => TRICK_BY_ID[parseKey(p.key).trickId]?.category === 'transition').length >= 5,
  },
  {
    id: 'dialed',
    icon: '🎯',
    title: { en: 'Dialed', ru: 'Отточено' },
    desc: { en: 'Get a trick consistent: 7 out of 10.', ru: 'Доведи трюк до стабильности: 7 из 10.' },
    check: (c) => c.sessions.some((s) => s.levelChanges.some((lc) => lc.to >= 3 && lc.from < 3)),
  },
  {
    id: 'skate-win',
    icon: '🏆',
    title: { en: 'Beat yourself', ru: 'Победа над собой' },
    desc: { en: 'Finish S.K.A.T.E. against yourself without spelling the word.', ru: 'Пройди S.K.A.T.E. против себя, не собрав слово.' },
    check: (c) => c.sessions.some((s) => s.skateLetters !== undefined && s.skateLetters < 5 && s.blocks.some((b) => b.mode === 'skate')),
  },
  {
    id: 'sessions-10',
    icon: '📅',
    title: { en: 'Regular', ru: 'Десять сессий' },
    desc: { en: 'Finish 10 sessions.', ru: 'Проведи 10 сессий.' },
    check: (c) => finished(c).length >= 10,
  },
  {
    id: 'attempts-1000',
    icon: '💪',
    title: { en: 'A thousand tries', ru: 'Тысяча попыток' },
    desc: { en: 'Log 1000 attempts.', ru: 'Запиши 1000 попыток.' },
    check: (c) => Object.values(c.progress).reduce((n, p) => n + p.attempts, 0) >= 1000,
  },
];

/** Ids of achievements unlocked now but not recorded yet. */
export function newlyUnlocked(ctx: AchievementContext, already: Record<string, number>): string[] {
  return ACHIEVEMENTS.filter((a) => !already[a.id] && a.check(ctx)).map((a) => a.id);
}
