import type { Player, Result, Save } from "../types";

export const KEY = "wonderworld_save";
export const STARS_PER_ACTIVITY = 3;

export const newPlayer = (name: string, avatar = "🦁"): Player => ({
  id: Math.random().toString(36).slice(2, 10), name, avatar, level: 1, progress: {},
});

const fresh = (): Save => {
  const p = newPlayer("Explorer");
  return { version: 1, lang: "en", sound: true, activeId: p.id, players: [p] };
};

export function load(): Save {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) ?? "") as Save;
    if (s?.version === 1 && Array.isArray(s.players) && s.players.every((p) => p && p.progress) &&
        s.players.some((p) => p.id === s.activeId)) return s;
  } catch { /* missing, blocked or malformed: start fresh */ }
  return fresh();
}

export function persist(s: Save) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable */ }
}

/** Stars are for participation and are counted once per activity, so replays cannot duplicate them. */
export function complete(p: Player, id: string, r: Result): Player {
  const old = p.progress[id];
  return {
    ...p,
    progress: {
      ...p.progress,
      [id]: {
        attempts: (old?.attempts ?? 0) + 1,
        best: Math.max(old?.best ?? 0, Math.round((r.correct / r.total) * 100)),
        completedAt: new Date().toISOString(),
      },
    },
  };
}

export const stars = (p: Player) => Object.keys(p.progress).length * STARS_PER_ACTIVITY;
