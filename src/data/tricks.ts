import type { TrickDef } from '../domain/types';
import { FLAT_TRICKS } from './tricks-flat';
import { OBSTACLE_TRICKS } from './tricks-obstacle';

export const TRICKS: TrickDef[] = [...FLAT_TRICKS, ...OBSTACLE_TRICKS];

export const TRICK_BY_ID: Record<string, TrickDef> = Object.fromEntries(TRICKS.map((t) => [t.id, t]));

export function getTrick(id: string): TrickDef | undefined {
  return TRICK_BY_ID[id];
}

/** Tricks that list `id` as a prerequisite. */
export function childrenOf(id: string): TrickDef[] {
  return TRICKS.filter((t) => t.prereqs.includes(id));
}
