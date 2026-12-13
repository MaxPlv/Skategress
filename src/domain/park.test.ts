import { describe, expect, it } from 'vitest';
import { obstacleSize, sizeMod, sizeText } from '../data/obstacles';
import { TRICKS } from '../data/tricks';
import { applySession, progressFromArchaeology, type Progress } from './mastery';
import { frontier, generatePlan, stepUps } from './planner';
import { flatSpot, routeFor } from './route';
import { obstacleOnRight, rampTurnsLeft, sideFacts } from './sides';
import { quest } from './stats';
import { makeKey, parseKey } from './variants';
import type { Obstacle, Park } from './types';

const NOW = new Date('2026-12-13T10:00:00Z').getTime();
const seeded = (seed = 7) => () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};

function known(...keys: string[]): Progress {
  const p: Progress = {};
  for (const k of keys) p[k] = progressFromArchaeology(k, 'now', NOW, () => 0)!;
  return p;
}

const bar = (id: string, size: number, y: number): Obstacle => ({ id, type: 'flatbar', name: id, x: 2, y, w: 5, h: 0.5, rotation: 0, size });

const OLLIE = makeKey({ trickId: 'ollie', side: null, stance: 'regular', obstacle: 'flat' });
const BS5050_BAR = makeKey({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'flatbar' });

describe('obstacle sizes', () => {
  it('reads old low/mid/high saves and gets harder with size', () => {
    expect(obstacleSize({ type: 'ledge', height: 'low' })).toBe(35);
    expect(obstacleSize({ type: 'flatbar', size: 95 })).toBe(95);
    expect(sizeMod({ type: 'flatbar', size: 25 })).toBe(0);
    expect(sizeMod({ type: 'flatbar', size: 95 })).toBeGreaterThan(sizeMod({ type: 'flatbar', size: 40 }));
    expect(sizeText('stairs', 5, 'ru')).toBe('5 ступенек');
    expect(sizeText('stairs', 3, 'ru')).toBe('3 ступеньки');
  });

  it('sends a new grind to the low bar, never the waist-high one', () => {
    const park: Park = { id: 'p', name: 'p', width: 30, height: 20, createdAt: NOW, obstacles: [bar('waist', 95, 2), bar('low', 25, 6)] };
    const progress = known(OLLIE, makeKey({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'ledge' }));
    const c = frontier(progress, park).find((x) => x.key === BS5050_BAR);
    expect(c?.obstacleId).toBe('low');
  });

  it('suggests the next size up once a trick is consistent on the smaller one', () => {
    const park: Park = { id: 'p', name: 'p', width: 30, height: 20, createdAt: NOW, obstacles: [bar('low', 25, 2), bar('mid', 40, 6), bar('waist', 95, 10)] };
    const items = [{ id: 'i1', variantKey: BS5050_BAR, obstacleId: 'low', reason: 'known' as const }];
    const after = applySession(known(BS5050_BAR), { blocks: [{ kind: 'warmup', minutes: 10, items }], stats: { i1: { attempts: 8, landed: 7 } } }, NOW).progress;
    expect(after[BS5050_BAR].on).toEqual({ low: 7 });
    const ups = stepUps(after, park);
    // One step at a time: the 40 cm bar, not the waist-high one.
    expect(ups.map((u) => u.obstacleId)).toEqual(['mid']);
    expect(ups[0].reason).toBe('bigger');
  });
});

describe('archive', () => {
  it('keeps archived tricks out of plans and the catch-up quest', () => {
    const park: Park = { id: 'p', name: 'p', width: 30, height: 20, createdAt: NOW, obstacles: [] };
    const progress = known(OLLIE, makeKey({ trickId: 'kickflip', side: null, stance: 'regular', obstacle: 'flat' }), makeKey({ trickId: 'heelflip', side: null, stance: 'regular', obstacle: 'flat' }));
    const treKey = makeKey({ trickId: 'tre-flip', side: null, stance: 'regular', obstacle: 'flat' });
    progress[treKey] = progressFromArchaeology(treKey, 'past', NOW)!;
    const archived = new Set(['tre-flip', 'varial-kickflip', '360-shuvit']);
    for (let i = 0; i < 20; i++) {
      const plan = generatePlan(progress, park, { minutes: 120, feeling: 'fresh', now: NOW, sessionCount: i, archived, rand: seeded(i + 1) });
      for (const it of plan.blocks.flatMap((b) => b.items)) expect(archived.has(parseKey(it.variantKey).trickId)).toBe(false);
    }
    expect(quest(progress, 2007, 3).total).toBe(1);
    expect(quest(progress, 2007, 3, archived).kind).toBe('none');
  });
});

describe('frontside / backside', () => {
  it('describes each slide the way it is named', () => {
    expect(sideFacts('boardslide', 'bs')).toMatchObject({ approach: 'heels', facing: 'forward', over: 'front' });
    expect(sideFacts('boardslide', 'fs')).toMatchObject({ approach: 'toes', facing: 'back' });
    expect(sideFacts('lipslide', 'fs')).toMatchObject({ approach: 'toes', facing: 'forward', over: 'back' });
    // Noseslides are named by the turn: FS is approached with the ledge behind you.
    expect(sideFacts('noseslide', 'fs')).toMatchObject({ approach: 'heels', facing: 'forward' });
    expect(sideFacts('axle-stall', 'fs')).toMatchObject({ shape: 'ramp', chestToWall: true });
    expect(sideFacts('50-50', 'bs', 'quarter')).toMatchObject({ shape: 'ramp', chestToWall: false });
    // Every sided obstacle trick has a rule.
    for (const t of TRICKS.filter((x) => x.sides && x.category !== 'flat')) expect(sideFacts(t.id, 'fs'), t.id).toBeDefined();
  });

  it('puts the obstacle on the right side of your line for your stance', () => {
    const toes = { approach: 'toes' as const };
    expect(obstacleOnRight(toes, 'regular', 'regular')).toBe(true);
    expect(obstacleOnRight(toes, 'goofy', 'regular')).toBe(false);
    expect(obstacleOnRight(toes, 'regular', 'fakie')).toBe(false);
    expect(obstacleOnRight(toes, 'regular', 'nollie')).toBe(true);
    expect(obstacleOnRight(toes, 'regular', 'switch')).toBe(false);
    // Chest to the wall swings the board toward your heels: left for a regular rider going up.
    expect(rampTurnsLeft(true, 'regular', 'regular')).toBe(true);
    expect(rampTurnsLeft(true, 'goofy', 'regular')).toBe(false);
  });

  it('draws the route on the correct side of a ledge and the correct turn on a ramp', () => {
    const ledge: Obstacle = { id: 'l', type: 'ledge', name: 'Ledge', x: 10, y: 10, w: 5, h: 1, rotation: 0, size: 35 };
    const quarter: Obstacle = { id: 'q', type: 'quarter', name: 'Q', x: 10, y: 2, w: 5, h: 2, rotation: 0, size: 100 };
    const park: Park = { id: 'p', name: 'p', width: 30, height: 20, createdAt: NOW, obstacles: [ledge, quarter] };
    const centerY = 10.5;
    const bs = routeFor({ trickId: '50-50', side: 'bs', stance: 'regular', obstacle: 'ledge' }, ledge, park, 'regular');
    const fs = routeFor({ trickId: '50-50', side: 'fs', stance: 'regular', obstacle: 'ledge' }, ledge, park, 'regular');
    const heading = Math.sign(bs.trick[bs.trick.length - 1][0] - bs.runup[0][0]);
    // Rolling east, a regular rider's toes point south: BS keeps the ledge north, so you ride south of it.
    expect(heading === 1 ? bs.runup[0][1] > centerY : bs.runup[0][1] < centerY).toBe(true);
    expect(Math.sign(fs.runup[0][1] - centerY)).toBe(-Math.sign(bs.runup[0][1] - centerY));
    const kick = routeFor({ trickId: 'kickturn', side: 'fs', stance: 'regular', obstacle: 'quarter' }, quarter, park, 'regular');
    const top = kick.trick[1];
    const end = kick.trick[kick.trick.length - 1];
    expect(end[0]).toBeLessThan(top[0]);
    // Flatground tricks get a clear patch of ground.
    const flat = routeFor({ trickId: 'ollie', side: null, stance: 'regular', obstacle: 'flat' }, undefined, park, 'regular');
    expect(flat.obstacleId).toBeUndefined();
  });

  it('skates a ledge on the edge of the plaza from the inside, whatever the side', () => {
    const edge: Obstacle = { id: 'e', type: 'ledge', name: 'Edge', x: 2, y: 5, w: 8, h: 1, rotation: 90, size: 35 };
    const others = ['a', 'b', 'c'].map((id, i): Obstacle => ({ id, type: 'manualpad', name: id, x: 10 + i * 6, y: 6 + i * 3, w: 3, h: 2, rotation: 0, size: 25 }));
    const park: Park = { id: 'p', name: 'p', width: 40, height: 20, createdAt: NOW, obstacles: [edge, ...others] };
    for (const trickId of ['50-50', 'noseslide', 'boardslide'])
      for (const side of ['fs', 'bs'] as const)
        for (const stance of ['regular', 'fakie'] as const) {
          const r = routeFor({ trickId, side, stance, obstacle: 'ledge' }, edge, park, 'regular');
          expect(r.runup[1][0], `${stance} ${side} ${trickId}`).toBeGreaterThan(2.5);
        }
  });

  it('uses the flat spot a park names', () => {
    const park: Park = { id: 'p', name: 'p', width: 30, height: 20, createdAt: NOW, obstacles: [], flat: { x: 7, y: 4 } };
    expect(flatSpot(park).c).toEqual([7, 4]);
  });

  it('keeps flatground on the plaza when the park is drawn over a wide photo', () => {
    // A 20 x 10 m plaza in the middle of a 60 x 40 m aerial photo.
    const o = (id: string, x: number, y: number): Obstacle => ({ id, type: 'ledge', name: id, x, y, w: 4, h: 1, rotation: 0, size: 35 });
    const park: Park = { id: 'p', name: 'p', width: 60, height: 40, createdAt: NOW, obstacles: [o('a', 20, 15), o('b', 36, 15), o('c', 20, 24), o('d', 36, 24)] };
    const [x, y] = flatSpot(park).c;
    expect(x).toBeGreaterThanOrEqual(20);
    expect(x).toBeLessThanOrEqual(40);
    expect(y).toBeGreaterThanOrEqual(15);
    expect(y).toBeLessThanOrEqual(25);
  });
});
