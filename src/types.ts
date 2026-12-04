export type Lang = "en" | "ne";
/** [English, Nepali] */
export type Text = [string, string];
export type Level = 1 | 2 | 3;

export interface Subject { id: string; title: Text; icon: string; mascot: string; color: string }

interface Base { id: string; subject: string; level: number; title: Text; help: Text }
export type Activity = Base &
  (
    | { type: "quiz"; questions: { q: Text; options: Text[]; answer: number; why: Text }[] }
    | { type: "matching"; pairs: [Text, Text][] }
    | { type: "sorting"; bins: Text[]; items: { label: Text; bin: number }[] }
    | { type: "pattern"; rounds: { seq: string[]; options: string[]; answer: number; hint: Text }[] }
    | { type: "word"; words: { clue: Text; units: string[] }[] }
  );

export interface Result { correct: number; total: number }
export interface Progress { attempts: number; best: number; completedAt: string }
export interface Player { id: string; name: string; avatar: string; level: Level; progress: Record<string, Progress> }
export interface Save { version: 1; lang: Lang; sound: boolean; activeId: string; players: Player[] }
