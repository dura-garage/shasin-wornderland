import { useState } from "react";
import { useStore } from "../store";
import { shuffle, type GameProps } from "./shared";

const scramble = (units: string[]) => {
  const ids = units.map((_, i) => i);
  let out = shuffle(ids);
  // Avoid handing the child an already-solved word.
  if (out.map((i) => units[i]).join("") === units.join("")) out = [...out.slice(1), out[0]];
  return out;
};

/** Letter units come from the content, so Nepali मात्रा and conjuncts are never split. */
export default function WordBuilder({ activity, onAnswer, onDone }: GameProps<"word">) {
  const { tx, t } = useStore();
  const [i, setI] = useState(0);
  const [tiles, setTiles] = useState(() => scramble(activity.words[0].units));
  const [built, setBuilt] = useState<number[]>([]);
  const [missed, setMissed] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [solved, setSolved] = useState(false);
  const word = activity.words[i];
  const total = activity.words.length;

  const tap = (id: number) => {
    const next = [...built, id];
    setBuilt(next);
    if (next.length < word.units.length) return;
    const ok = next.map((n) => word.units[n]).join("") === word.units.join("");
    onAnswer(ok);
    if (ok) {
      setSolved(true);
      if (!missed) setCorrect((c) => c + 1);
    } else {
      setMissed(true);
      setBuilt([]);
    }
  };
  const next = () => {
    if (i + 1 === total) return onDone({ correct, total });
    setTiles(scramble(activity.words[i + 1].units));
    setI(i + 1); setBuilt([]); setMissed(false); setSolved(false);
  };

  return (
    <div className="space-y-4 text-center">
      <p className="text-sm text-muted">{i + 1} / {total}</p>
      <p className="text-3xl font-extrabold">{tx(word.clue)}</p>
      <p aria-live="polite" className="min-h-14 rounded-2xl bg-white p-3 text-3xl font-extrabold">{built.map((n) => word.units[n]).join("") || "…"}</p>
      <div className="flex flex-wrap justify-center gap-3">
        {tiles.map((n) => <button key={`${i}-${n}`} className="btn text-2xl" disabled={built.includes(n)} onClick={() => tap(n)}>{word.units[n]}</button>)}
      </div>
      {missed && !solved && <p>💡 {word.units[0]}…</p>}
      {solved
        ? <button className="btn btn-primary" onClick={next}>{t("cont")} →</button>
        : <button className="btn" disabled={!built.length} onClick={() => setBuilt(built.slice(0, -1))}>⌫ {t("undo")}</button>}
    </div>
  );
}
