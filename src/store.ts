import { create } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';
import { del, get, set } from 'idb-keyval';
import { newlyUnlocked } from './domain/achievements';
import { applySession, progressFromArchaeology, withManualLevel, type ArchaeologyChoice, type Progress } from './domain/mastery';
import type { Debrief, Feeling, Lang, Level, Obstacle, Park, PlanBlock, Profile, SessionLog } from './domain/types';

const idbStorage: StateStorage = {
  getItem: async (name) => (await get<string>(name)) ?? null,
  setItem: async (name, value) => set(name, value),
  removeItem: async (name) => del(name),
};

export function uid(prefix = 'id'): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export interface Data {
  version: 1;
  profile: Profile;
  progress: Progress;
  parks: Park[];
  activeParkId?: string;
  sessions: SessionLog[];
  activeSession?: SessionLog;
  projectKey?: string;
  /** obstacle id -> variant keys landed on it */
  obstacleLog: Record<string, string[]>;
  /** achievement id -> unlocked at */
  achievements: Record<string, number>;
  /** How many variants the rider could do back then (for the "overtake" quest). */
  pastSkillCount?: number;
  lastBackupAt?: number;
  /** trick id -> archived at: tricks the rider doesn't want to learn. Never suggested. */
  archived?: Record<string, number>;
}

export interface FinishResult {
  session: SessionLog;
  newAchievements: string[];
}

interface Actions {
  setProfile: (patch: Partial<Profile>) => void;
  completeOnboarding: (choices: Record<string, ArchaeologyChoice>, park?: Park) => void;
  addPark: (park: Park) => void;
  updatePark: (id: string, patch: Partial<Park>) => void;
  setActivePark: (id: string) => void;
  upsertObstacle: (parkId: string, obstacle: Obstacle) => void;
  removeObstacle: (parkId: string, obstacleId: string) => void;
  startSession: (blocks: PlanBlock[], minutes: number, feeling: Feeling, projectKey?: string) => void;
  logAttempt: (itemId: string, landed: boolean) => void;
  undoAttempt: (itemId: string, landed: boolean) => void;
  setSkateLetters: (n: number) => void;
  finishSession: (debrief: Debrief) => FinishResult | undefined;
  discardSession: () => void;
  setProject: (key: string | undefined) => void;
  archiveTrick: (trickId: string) => void;
  unarchiveTrick: (trickId: string) => void;
  /** Add a park from a file, or replace the one with the same id. */
  importPark: (park: Park) => void;
  setLevel: (key: string, level: Level) => void;
  markBackup: () => void;
  importData: (data: Data) => void;
  reset: () => void;
}

export type State = Data & Actions & { hydrated: boolean };

export function initialData(lang: Lang): Data {
  return {
    version: 1,
    profile: { footing: 'regular', lang, onboarded: false },
    progress: {},
    parks: [],
    sessions: [],
    obstacleLog: {},
    achievements: {},
  };
}

export const useStore = create<State>()(
  persist(
    (setState, getState) => ({
      ...initialData('en'),
      hydrated: false,

      setProfile: (patch) => setState((s) => ({ profile: { ...s.profile, ...patch } })),

      completeOnboarding: (choices, park) =>
        setState((s) => {
          const now = Date.now();
          const progress: Progress = { ...s.progress };
          let pastSkillCount = 0;
          for (const [key, choice] of Object.entries(choices)) {
            const p = progressFromArchaeology(key, choice, now);
            if (p) {
              progress[key] = p;
              pastSkillCount += 1;
            }
          }
          const parks = park ? [...s.parks, park] : s.parks;
          return {
            progress,
            pastSkillCount,
            parks,
            activeParkId: park?.id ?? s.activeParkId,
            profile: { ...s.profile, onboarded: true },
          };
        }),

      addPark: (park) => setState((s) => ({ parks: [...s.parks, park], activeParkId: park.id })),
      updatePark: (id, patch) => setState((s) => ({ parks: s.parks.map((p) => (p.id === id ? { ...p, ...patch } : p)) })),
      setActivePark: (id) => setState({ activeParkId: id }),
      upsertObstacle: (parkId, obstacle) =>
        setState((s) => ({
          parks: s.parks.map((p) => {
            if (p.id !== parkId) return p;
            const exists = p.obstacles.some((o) => o.id === obstacle.id);
            return { ...p, obstacles: exists ? p.obstacles.map((o) => (o.id === obstacle.id ? obstacle : o)) : [...p.obstacles, obstacle] };
          }),
        })),
      removeObstacle: (parkId, obstacleId) =>
        setState((s) => ({ parks: s.parks.map((p) => (p.id === parkId ? { ...p, obstacles: p.obstacles.filter((o) => o.id !== obstacleId) } : p)) })),

      startSession: (blocks, minutes, feeling, projectKey) =>
        setState((s) => ({
          projectKey: projectKey ?? s.projectKey,
          activeSession: {
            id: uid('s'),
            parkId: s.activeParkId,
            startedAt: Date.now(),
            plannedMinutes: minutes,
            feeling,
            blocks,
            stats: {},
            firstLandings: [],
            revivals: [],
            levelChanges: [],
          },
        })),

      logAttempt: (itemId, landed) =>
        setState((s) => {
          if (!s.activeSession) return {};
          const prev = s.activeSession.stats[itemId] ?? { attempts: 0, landed: 0 };
          return {
            activeSession: {
              ...s.activeSession,
              stats: { ...s.activeSession.stats, [itemId]: { attempts: prev.attempts + 1, landed: prev.landed + (landed ? 1 : 0) } },
            },
          };
        }),

      undoAttempt: (itemId, landed) =>
        setState((s) => {
          if (!s.activeSession) return {};
          const prev = s.activeSession.stats[itemId];
          if (!prev || prev.attempts === 0 || (landed && prev.landed === 0)) return {};
          return {
            activeSession: {
              ...s.activeSession,
              stats: { ...s.activeSession.stats, [itemId]: { attempts: prev.attempts - 1, landed: prev.landed - (landed ? 1 : 0) } },
            },
          };
        }),

      setSkateLetters: (n) => setState((s) => (s.activeSession ? { activeSession: { ...s.activeSession, skateLetters: n } } : {})),

      finishSession: (debrief) => {
        const s = getState();
        const active = s.activeSession;
        if (!active) return undefined;
        const now = Date.now();
        const outcome = applySession(s.progress, active, now);
        const session: SessionLog = {
          ...active,
          endedAt: now,
          firstLandings: outcome.firstLandings,
          revivals: outcome.revivals,
          levelChanges: outcome.levelChanges,
          debrief,
        };
        const obstacleLog = { ...s.obstacleLog };
        for (const [obstacleId, keys] of Object.entries(outcome.landedOn)) {
          obstacleLog[obstacleId] = [...new Set([...(obstacleLog[obstacleId] ?? []), ...keys])];
        }
        const sessions = [...s.sessions, session];
        // The project is done once it's consistent: clear it so a new one gets picked.
        const projectKey = s.projectKey && (outcome.progress[s.projectKey]?.level ?? 0) >= 3 ? undefined : s.projectKey;
        const park = s.parks.find((p) => p.id === session.parkId);
        const newAchievements = newlyUnlocked(
          { progress: outcome.progress, sessions, park, obstacleLog, pastYear: s.profile.pastYear },
          s.achievements,
        );
        const achievements = { ...s.achievements };
        newAchievements.forEach((id) => (achievements[id] = now));
        setState({ progress: outcome.progress, sessions, obstacleLog, activeSession: undefined, projectKey, achievements });
        return { session, newAchievements };
      },

      discardSession: () => setState({ activeSession: undefined }),
      setProject: (key) => setState({ projectKey: key }),
      archiveTrick: (trickId) =>
        setState((s) => ({
          archived: { ...(s.archived ?? {}), [trickId]: Date.now() },
          // An archived project makes no sense: let the planner pick a new one.
          projectKey: s.projectKey?.split('|')[0] === trickId ? undefined : s.projectKey,
        })),
      unarchiveTrick: (trickId) =>
        setState((s) => {
          const archived = { ...(s.archived ?? {}) };
          delete archived[trickId];
          return { archived };
        }),
      importPark: (park) =>
        setState((s) => ({
          parks: s.parks.some((p) => p.id === park.id) ? s.parks.map((p) => (p.id === park.id ? park : p)) : [...s.parks, park],
          activeParkId: park.id,
        })),
      setLevel: (key, level) => setState((s) => ({ progress: { ...s.progress, [key]: withManualLevel(s.progress[key], key, level, Date.now()) } })),
      markBackup: () => setState({ lastBackupAt: Date.now() }),
      importData: (data) => setState({ ...initialData(data.profile.lang), ...data }),
      reset: () => setState({ ...initialData(getState().profile.lang) }),
    }),
    {
      name: 'skategress',
      version: 1,
      storage: createJSONStorage(() => idbStorage),
      partialize: (s) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { hydrated, ...rest } = s;
        return Object.fromEntries(Object.entries(rest).filter(([, v]) => typeof v !== 'function')) as unknown as State;
      },
      onRehydrateStorage: () => () => {
        useStore.setState({ hydrated: true });
      },
    },
  ),
);

/** Everything that goes into a backup file. */
export function exportData(s: State): Data {
  const { version, profile, progress, parks, activeParkId, sessions, activeSession, projectKey, obstacleLog, achievements, pastSkillCount, lastBackupAt, archived } = s;
  return { version, profile, progress, parks, activeParkId, sessions, activeSession, projectKey, obstacleLog, achievements, pastSkillCount, lastBackupAt, archived };
}

export function isBackup(x: unknown): x is Data {
  return !!x && typeof x === 'object' && (x as Data).version === 1 && typeof (x as Data).profile === 'object' && typeof (x as Data).progress === 'object';
}

export const useActivePark = () => useStore((s) => s.parks.find((p) => p.id === s.activeParkId) ?? s.parks[0]);

const NO_ARCHIVE: Record<string, number> = {};
/** Archived trick ids as a stable map (use with useMemo to get a Set). */
export const useArchived = () => useStore((s) => s.archived ?? NO_ARCHIVE);

/** A park file: one park, shareable between phones (and the format Claude-made parks come in). */
export interface ParkFile {
  type: 'skategress-park';
  version: 1;
  park: Park;
}

export function isParkFile(x: unknown): x is ParkFile {
  const f = x as ParkFile;
  return !!f && f.type === 'skategress-park' && !!f.park && typeof f.park.name === 'string' && Array.isArray(f.park.obstacles) && typeof f.park.width === 'number' && typeof f.park.height === 'number';
}
