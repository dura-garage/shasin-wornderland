import subjectData from "../data/subjects.json";
import activityData from "../data/activities.json";
import type { Activity, Subject } from "../types";

export const subjects = subjectData as unknown as Subject[];
export const activities = activityData as unknown as Activity[];

/** Activities of one world, easiest first. This order drives unlocking. */
export const worldActivities = (subject: string) =>
  activities.filter((a) => a.subject === subject).sort((a, b) => a.level - b.level);

/** Returns a list of problems; an empty list means the content is valid. */
export function validate(list: Activity[]): string[] {
  const errors: string[] = [];
  const ids = new Set<string>();
  const inRange = (i: number, n: number) => Number.isInteger(i) && i >= 0 && i < n;
  for (const a of list) {
    const bad = (m: string) => errors.push(`${a.id}: ${m}`);
    if (ids.has(a.id)) bad("duplicate id");
    ids.add(a.id);
    if (!subjects.some((s) => s.id === a.subject)) bad("unknown subject");
    if (a.type === "quiz") {
      if (!a.questions.length || a.questions.some((q) => !inRange(q.answer, q.options.length))) bad("bad quiz");
    } else if (a.type === "matching") {
      if (a.pairs.length < 2) bad("needs two pairs");
    } else if (a.type === "sorting") {
      if (!a.items.length || a.items.some((i) => !inRange(i.bin, a.bins.length))) bad("bad sorting");
    } else if (a.type === "pattern") {
      if (!a.rounds.length || a.rounds.some((r) => !inRange(r.answer, r.options.length))) bad("bad pattern");
    } else if (a.type === "word") {
      if (!a.words.length || a.words.some((w) => w.units.length < 2)) bad("bad word");
    } else bad("unknown type");
  }
  return errors;
}
