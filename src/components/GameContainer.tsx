import { useState } from "react";
import { useStore } from "../store";
import { beep } from "../services/sound";
import { complete, STARS_PER_ACTIVITY } from "../services/storage";
import Choice from "../games/Choice";
import Matching from "../games/Matching";
import Sorting from "../games/Sorting";
import WordBuilder from "../games/WordBuilder";
import type { Activity, Result } from "../types";

export default function GameContainer({ activity, onExit }: { activity: Activity; onExit: () => void }) {
  const { tx, t, save, updatePlayer } = useStore();
  const [feedback, setFeedback] = useState<{ ok: boolean; note?: string } | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [run, setRun] = useState(0);

  const onAnswer = (ok: boolean, note?: string) => {
    setFeedback({ ok, note });
    if (save.sound) beep(ok);
  };
  const onDone = (r: Result) => {
    setResult(r);
    updatePlayer((p) => complete(p, activity.id, r));
  };
  const props = { onAnswer, onDone };

  return (
    <section className="mx-auto max-w-2xl space-y-4">
      <button className="btn" onClick={onExit}>← {t("exit")}</button>
      <h1 className="text-2xl font-extrabold">{tx(activity.title)}</h1>
      {result ? (
        <div className="card pop space-y-3 text-center">
          <p className="text-6xl">🎉</p>
          <h2 className="text-3xl font-extrabold">{t("done")}</h2>
          <p className="text-3xl" aria-label={`${STARS_PER_ACTIVITY} ${t("stars")}`}>{"⭐".repeat(STARS_PER_ACTIVITY)}</p>
          <p>{result.correct} / {result.total} {t("first")}</p>
          <button className="btn btn-primary" onClick={() => { setResult(null); setFeedback(null); setRun(run + 1); }}>↻ {t("replay")}</button>
        </div>
      ) : (
        <>
          <p className="text-muted">{tx(activity.help)}</p>
          {activity.type === "matching" ? <Matching key={run} activity={activity} {...props} />
            : activity.type === "sorting" ? <Sorting key={run} activity={activity} {...props} />
            : activity.type === "word" ? <WordBuilder key={run} activity={activity} {...props} />
            : activity.type === "quiz" ? <Choice key={run} activity={activity} {...props} />
            : <Choice key={run} activity={activity} {...props} />}
          <p role="status" className="min-h-8 text-center text-lg font-bold">
            {feedback && `${feedback.ok ? "😄 " + t("great") : "🤗 " + t("tryAgain")}${feedback.note ? " " + feedback.note : ""}`}
          </p>
        </>
      )}
    </section>
  );
}
