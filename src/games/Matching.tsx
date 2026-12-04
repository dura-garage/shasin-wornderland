import { useState } from "react";
import { useStore } from "../store";
import { shuffle, type GameProps } from "./shared";

export default function Matching({ activity, onAnswer, onDone }: GameProps<"matching">) {
  const { tx } = useStore();
  const ids = activity.pairs.map((_, i) => i);
  const [order] = useState(() => [shuffle(ids), shuffle(ids)]);
  const [pick, setPick] = useState<[number | null, number | null]>([null, null]);
  const [matched, setMatched] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);

  const choose = (side: 0 | 1, id: number) => {
    const next: [number | null, number | null] = [...pick];
    next[side] = id;
    const [a, b] = next;
    if (a === null || b === null) return setPick(next);
    setPick([null, null]);
    const ok = a === b;
    onAnswer(ok);
    if (!ok) return setMisses((m) => m + 1);
    const all = [...matched, a];
    setMatched(all);
    const total = ids.length;
    if (all.length === total) onDone({ correct: Math.max(0, total - misses), total });
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {([0, 1] as const).map((side) => (
        <div key={side} className="flex flex-col gap-3">
          {order[side].map((id) => (
            <button key={id} aria-pressed={pick[side] === id} disabled={matched.includes(id)}
              className={`btn text-xl ${pick[side] === id ? "btn-on" : ""} ${matched.includes(id) ? "!bg-success" : ""}`}
              onClick={() => choose(side, id)}>{tx(activity.pairs[id][side])}</button>
          ))}
        </div>
      ))}
    </div>
  );
}
