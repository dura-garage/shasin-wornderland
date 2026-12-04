import { activities } from "./content";
import type { Player, Text } from "../types";

const done = (p: Player, subject?: string) =>
  activities.filter((a) => p.progress[a.id] && (!subject || a.subject === subject)).length;

export const badges: { id: string; icon: string; title: Text; goal: Text; earned: (p: Player) => boolean }[] = [
  { id: "first", icon: "🌟", title: ["First Discovery", "पहिलो खोज"], goal: ["Finish 1 game", "१ खेल पूरा गर"], earned: (p) => done(p) >= 1 },
  { id: "number", icon: "🥷", title: ["Number Ninja", "अङ्क निन्जा"], goal: ["Finish 3 math games", "३ वटा गणित खेल"], earned: (p) => done(p, "math") >= 3 },
  { id: "word", icon: "🧙", title: ["Word Wizard", "शब्द जादुगर"], goal: ["Finish 3 English or Nepali games", "३ वटा भाषा खेल"], earned: (p) => done(p, "english") + done(p, "nepali") >= 3 },
  { id: "nature", icon: "🌿", title: ["Nature Explorer", "प्रकृति अन्वेषक"], goal: ["Finish 3 biology games", "३ वटा जीव विज्ञान खेल"], earned: (p) => done(p, "biology") >= 3 },
  { id: "science", icon: "🔬", title: ["Curious Scientist", "जिज्ञासु वैज्ञानिक"], goal: ["Finish 3 science or physics games", "३ वटा विज्ञान खेल"], earned: (p) => done(p, "science") + done(p, "physics") >= 3 },
  { id: "super", icon: "🏆", title: ["Super Explorer", "महान अन्वेषक"], goal: ["Finish 15 games", "१५ खेल पूरा गर"], earned: (p) => done(p) >= 15 },
];
