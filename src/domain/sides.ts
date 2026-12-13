// What frontside / backside physically means for each trick, and which way that puts the rider in the park.
//
// Conventions (checked against the trick texts in data/tricks-obstacle.ts):
// - grinds and boardslides are named by the approach: FS = obstacle in front of you (toe side), BS = behind (heel side);
// - nose-, tail-, lip- and bluntslides are named by the way the body turns: FS = you end up facing forward;
//   for tail-, lip- and bluntslides that matches the approach, for noseslides it's the opposite;
// - ramps: FS = you turn with your chest to the wall / coping, BS = with your back to it.
//
// Geometry: a regular rider (left foot forward) rolling forward faces to the right of the direction of travel,
// so their toes point right. Fakie and switch flip that; nollie doesn't.

import type { Footing, ObstacleType, Side, Stance } from './types';

export type SideShape = 'grind' | 'board' | 'lip' | 'nose' | 'tail' | 'blunt' | 'ramp';
/** How the board sits on a ledge or rail in a grind. */
export type GrindPose = 'along' | 'crooked' | 'smith' | 'feeble';

const SHAPES: Record<string, { shape: SideShape; pose?: GrindPose }> = {
  '50-50': { shape: 'grind', pose: 'along' },
  '5-0': { shape: 'grind', pose: 'along' },
  nosegrind: { shape: 'grind', pose: 'along' },
  'crooked-grind': { shape: 'grind', pose: 'crooked' },
  'smith-grind': { shape: 'grind', pose: 'smith' },
  'feeble-grind': { shape: 'grind', pose: 'feeble' },
  boardslide: { shape: 'board' },
  lipslide: { shape: 'lip' },
  noseslide: { shape: 'nose' },
  tailslide: { shape: 'tail' },
  bluntslide: { shape: 'blunt' },
  kickturn: { shape: 'ramp' },
  'axle-stall': { shape: 'ramp' },
  disaster: { shape: 'ramp' },
  air: { shape: 'ramp' },
};

/** Obstacles with a wall and coping: there FS/BS is about turning, not about the approach. */
export const RAMP_TYPES = new Set<ObstacleType>(['quarter', 'bowl', 'bank']);

export interface SideFacts {
  shape: SideShape;
  pose?: GrindPose;
  /** Where the obstacle is as you roll up to it. */
  approach?: 'toes' | 'heels';
  /** Which way you face while sliding. */
  facing?: 'forward' | 'back';
  /** Which truck goes over to the far side (board- and lipslides). */
  over?: 'front' | 'back';
  /** Whether the name follows the approach or the body turn. */
  namedBy: 'approach' | 'turn';
  /** Ramps: chest to the wall (FS) or back to it (BS). */
  chestToWall?: boolean;
}

export function sideShape(trickId: string): SideShape | undefined {
  return SHAPES[trickId]?.shape;
}

/** What FS or BS means for this trick on this kind of obstacle. Undefined for tricks without sides. */
export function sideFacts(trickId: string, side: Side, obstacle?: ObstacleType): SideFacts | undefined {
  const entry = SHAPES[trickId];
  if (!entry) return undefined;
  const fs = side === 'fs';
  if (entry.shape === 'ramp' || (obstacle && RAMP_TYPES.has(obstacle))) {
    return { shape: 'ramp', namedBy: 'turn', chestToWall: fs };
  }
  switch (entry.shape) {
    case 'grind':
      return { shape: 'grind', pose: entry.pose, approach: fs ? 'toes' : 'heels', namedBy: 'approach' };
    case 'board':
      return { shape: 'board', approach: fs ? 'toes' : 'heels', facing: fs ? 'back' : 'forward', over: 'front', namedBy: 'approach' };
    case 'lip':
      return { shape: 'lip', approach: fs ? 'toes' : 'heels', facing: fs ? 'forward' : 'back', over: 'back', namedBy: 'turn' };
    case 'nose':
      return { shape: 'nose', approach: fs ? 'heels' : 'toes', facing: fs ? 'forward' : 'back', namedBy: 'turn' };
    case 'tail':
    case 'blunt':
      return { shape: entry.shape, approach: fs ? 'toes' : 'heels', facing: fs ? 'forward' : 'back', namedBy: 'turn' };
    default:
      return undefined;
  }
}

/** Do the rider's toes point to the right of the direction of travel? */
export function toesRight(footing: Footing, stance: Stance): boolean {
  const forwardStance = stance === 'regular' || stance === 'nollie';
  return (footing === 'regular') === forwardStance;
}

/** Street tricks: is the obstacle on the right of the line you ride? */
export function obstacleOnRight(facts: Pick<SideFacts, 'approach'>, footing: Footing, stance: Stance): boolean {
  const right = toesRight(footing, stance);
  return facts.approach === 'heels' ? !right : right;
}

/**
 * Ramps: going straight up the wall, does the turn swing to the left?
 * Turning your chest to the wall means rotating from facing sideways to facing ahead,
 * which swings the board toward your heel side.
 */
export function rampTurnsLeft(chestToWall: boolean, footing: Footing, stance: Stance): boolean {
  return chestToWall === toesRight(footing, stance);
}
