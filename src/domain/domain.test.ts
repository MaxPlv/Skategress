import { describe, expect, it } from 'vitest';
import { TRICKS, TRICK_BY_ID } from '../data/tricks';
import { applySession, DAY, progressFromArchaeology, type Progress } from './mastery';
import { frontier, generatePlan } from './planner';
import { makeKey, parseKey, trickName } from './variants';
import type { Park, PlanBlock, SessionLog } from './types';

const NOW = new Date('2026-12-13T10:00:00Z').getTime();
const seeded = (seed = 1) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

const park: Park = {
  id: 'p1',
  name: 'Test park',
  width: 30,
  height: 20,
  createdAt: NOW,
  obstacles: [
    { id: 'ledge-low', type: 'ledge', name: 'Low ledge', x: 1, y: 1, w: 5, h: 1, rotation: 0, height: 'low' },
    { id: 'ledge-high', type: 'ledge', name: 'High ledge', x: 1, y: 4, w: 5, h: 1, rotation: 0, height: 'high' },
    { id: 'bar', type: 'flatbar', name: 'Flat bar', x: 1, y: 8, w: 5, h: 1, rotation: 0, height: 'low' },
    { id: 'mini', type: 'quarter', name: 'Mini', x: 10, y: 1, w: 5, h: 2, rotation: 0, height: 'mid' },
    { id: 'pad', type: 'manualpad', name: 'Pad', x: 10, y: 6, w: 4, h: 2, rotation: 0, height: 'low' },
  ],
};

function known(...keys: string[]): Progress {
  const p: Progress = {};
  for (const k of keys) p[k] = progressFromArchaeology(k, 'now', NOW, () => 0)!;
  return p;
}

const OLLIE = makeKey({ trickId: 'ollie', side: null, stance: 'regular', obstacle: 'flat' });
const KICKFLIP = makeKey({ trickId: 'kickflip', side: null, stance: 'regular', obstacle: 'flat' });
const BS5050 = makeKey({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'ledge' });

describe('trick library', () => {
  it('has unique ids, valid prerequisites and both languages everywhere', () => {
    const ids = new Set<string>();
    for (const t of TRICKS) {
      expect(ids.has(t.id), t.id).toBe(false);
      ids.add(t.id);
      for (const p of t.prereqs) expect(TRICK_BY_ID[p], `${t.id} -> ${p}`).toBeDefined();
      expect(t.stances).toContain('regular');
      expect(t.steps.length).toBeGreaterThanOrEqual(3);
      for (const text of [t.summary, ...t.steps, ...t.mistakes, ...Object.values(t.obstacleTips)]) {
        expect(text?.en, t.id).toBeTruthy();
        expect(text?.ru, t.id).toBeTruthy();
      }
    }
  });
});

describe('variants', () => {
  it('round-trips keys and names variants like skaters do', () => {
    const spec = { trickId: '50-50', side: 'bs' as const, stance: 'fakie' as const, obstacle: 'ledge' as const };
    expect(parseKey(makeKey(spec))).toEqual(spec);
    expect(trickName(spec, 'en')).toBe('Fakie BS 50-50');
    expect(trickName({ trickId: 'ollie', side: null, stance: 'nollie' }, 'en')).toBe('Nollie');
    expect(trickName({ trickId: 'kickflip', side: null, stance: 'switch' }, 'en')).toBe('Switch kickflip');
  });
});

describe('frontier', () => {
  it('suggests the other side and other obstacles of a known grind', () => {
    const f = frontier(known(OLLIE, BS5050), park);
    const keys = f.map((c) => c.key);
    expect(keys).toContain(makeKey({ trickId: '50-50', side: 'fs', stance: 'regular', obstacle: 'ledge' }));
    expect(keys).toContain(makeKey({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'flatbar' }));
    expect(f.find((c) => c.spec.obstacle === 'ledge')?.obstacleId).toBe('ledge-low');
  });

  it('does not suggest tricks whose prerequisites are missing', () => {
    const f = frontier(known(OLLIE), park);
    expect(f.some((c) => c.spec.trickId === 'tre-flip')).toBe(false);
    expect(f.some((c) => c.spec.trickId === 'kickflip')).toBe(true);
  });

  it('skips risky tricks when something hurts', () => {
    const f = frontier(known(OLLIE, KICKFLIP), park, 'sore');
    expect(f.every((c) => TRICK_BY_ID[c.spec.trickId].risk === 1)).toBe(true);
  });
});

describe('plan', () => {
  it('builds blocks that add up to the session length', () => {
    const progress = known(OLLIE, KICKFLIP, BS5050);
    progress[makeKey({ trickId: 'heelflip', side: null, stance: 'regular', obstacle: 'flat' })] = progressFromArchaeology(
      makeKey({ trickId: 'heelflip', side: null, stance: 'regular', obstacle: 'flat' }),
      'past',
      NOW,
    )!;
    const plan = generatePlan(progress, park, { minutes: 120, feeling: 'ok', now: NOW, sessionCount: 0, rand: seeded() });
    const kinds = plan.blocks.map((b) => b.kind);
    expect(kinds).toEqual(['warmup', 'project', 'variations', 'revival', 'game']);
    expect(plan.blocks.reduce((m, b) => m + b.minutes, 0)).toBe(120);
    expect(plan.projectKey).toBeDefined();
    const revival = plan.blocks.find((b) => b.kind === 'revival')!;
    expect(parseKey(revival.items[0].variantKey).trickId).toBe('heelflip');
  });

  it('keeps the current project until it is consistent', () => {
    const project = makeKey({ trickId: 'kickflip', side: null, stance: 'regular', obstacle: 'flat' });
    const plan = generatePlan(known(OLLIE), park, { minutes: 90, feeling: 'ok', now: NOW, projectKey: project, sessionCount: 1, rand: seeded() });
    expect(plan.projectKey).toBe(project);
  });

  it('works for a total beginner with no park', () => {
    const plan = generatePlan({}, undefined, { minutes: 60, feeling: 'fresh', now: NOW, sessionCount: 0, rand: seeded() });
    expect(plan.blocks.length).toBeGreaterThan(0);
    expect(plan.blocks.reduce((m, b) => m + b.minutes, 0)).toBe(60);
  });
});

function sessionWith(items: { key: string; attempts: number; landed: number; obstacleId?: string }[]): Pick<SessionLog, 'blocks' | 'stats'> {
  const blocks: PlanBlock[] = [{ kind: 'project', minutes: 30, items: items.map((it, i) => ({ id: 'i' + i, variantKey: it.key, obstacleId: it.obstacleId, reason: 'project' })) }];
  const stats = Object.fromEntries(items.map((it, i) => ['i' + i, { attempts: it.attempts, landed: it.landed }]));
  return { blocks, stats };
}

describe('mastery', () => {
  it('first landing lifts to "landed", consistency to level 3, three consistent sessions to level 4', () => {
    let progress: Progress = {};
    let out = applySession(progress, sessionWith([{ key: KICKFLIP, attempts: 20, landed: 1 }]), NOW);
    expect(out.progress[KICKFLIP].level).toBe(2);
    expect(out.firstLandings).toEqual([KICKFLIP]);
    progress = out.progress;
    for (let i = 0; i < 3; i++) {
      out = applySession(progress, sessionWith([{ key: KICKFLIP, attempts: 10, landed: 8 }]), NOW + (i + 1) * 14 * DAY);
      progress = out.progress;
    }
    expect(progress[KICKFLIP].level).toBe(4);
  });

  it('a bad day drops a consistent trick one level and shortens its interval', () => {
    const progress = known(KICKFLIP);
    const out = applySession(progress, sessionWith([{ key: KICKFLIP, attempts: 10, landed: 1 }]), NOW);
    expect(out.progress[KICKFLIP].level).toBe(2);
    expect(out.progress[KICKFLIP].intervalDays).toBeLessThan(progress[KICKFLIP].intervalDays);
  });

  it('landing a dormant trick on another obstacle revives it', () => {
    const dormant = makeKey({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'ledge' });
    const progress: Progress = { [dormant]: progressFromArchaeology(dormant, 'past', NOW)! };
    const onBar = makeKey({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'flatbar' });
    const out = applySession(progress, sessionWith([{ key: onBar, attempts: 5, landed: 2, obstacleId: 'bar' }]), NOW);
    expect(out.progress[dormant].dormant).toBe(false);
    expect(out.progress[dormant].wasDormant).toBe(true);
    expect(out.revivals).toContain(dormant);
    expect(out.landedOn.bar).toEqual([onBar]);
  });
});
