import { useState } from "react";
import { useStore } from "../store";
import type { GameProps } from "./shared";

/** Quiz and pattern games: one question at a time, retry until right. */
export default function Choice({ activity, onAnswer, onDone }: GameProps<"quiz"> | GameProps<"pattern">) {
  const { tx, t } = useStore();
  const [i, setI] = useState(0);
  const [missed, setMissed] = useState(false);
  const [solved, setSolved] = useState(false);
  const [correct, setCorrect] = useState(0);
  const [hint, setHint] = useState(false);

  const total = activity.type === "quiz" ? activity.questions.length : activity.rounds.length;
  const round = activity.type === "pattern" ? activity.rounds[i] : null;
  const question = activity.type === "quiz" ? activity.questions[i] : null;
  const options = question ? question.options.map(tx) : round!.options;
  const answer = (question ?? round)!.answer;

  const pick = (n: number) => {
    const ok = n === answer;
    if (ok) {
      setSolved(true);
      if (!missed) setCorrect((c) => c + 1);
    } else setMissed(true);
    onAnswer(ok, ok ? question && tx(question.why) || undefined : round ? tx(round.hint) : undefined);
  };
  const next = () => {
    if (i + 1 === total) return onDone({ correct, total });
    setI(i + 1); setMissed(false); setSolved(false); setHint(false);
  };

  return (
    <div className="space-y-4 text-center">
      <p className="text-sm text-muted">{i + 1} / {total}</p>
      <p className="text-3xl font-extrabold">{question ? tx(question.q) : `${round!.seq.join("  ")}  ❓`}</p>
      <div className="grid gap-3 sm:grid-cols-3">
        {options.map((o, n) => (
          <button key={`${i}-${n}`} className={`btn text-2xl ${solved && n === answer ? "!bg-success pop" : ""}`}
            disabled={solved} onClick={() => pick(n)}>{o}</button>
        ))}
      </div>
      {round && !solved && (hint ? <p>💡 {tx(round.hint)}</p> : <button className="btn" onClick={() => setHint(true)}>💡 {t("hint")}</button>)}
      {solved && <button className="btn btn-primary" onClick={next}>{t("cont")} →</button>}
    </div>
  );
}
