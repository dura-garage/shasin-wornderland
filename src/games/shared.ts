import type { Activity } from "../types";

export type Of<T extends Activity["type"]> = Extract<Activity, { type: T }>;
export interface GameProps<T extends Activity["type"]> {
  activity: Of<T>;
  /** Report each try so the shell can show feedback. */
  onAnswer: (ok: boolean, note?: string) => void;
  onDone: (result: { correct: number; total: number }) => void;
}

export function shuffle<T>(list: T[], random = Math.random): T[] {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
