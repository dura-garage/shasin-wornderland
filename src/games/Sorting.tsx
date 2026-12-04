import { useState } from "react";
import { useStore } from "../store";
import { shuffle, type GameProps } from "./shared";

/** Tap (or keyboard) an item then a group; dragging with a mouse also works. */
export default function Sorting({ activity, onAnswer, onDone }: GameProps<"sorting">) {
  const { tx } = useStore();
  const [order] = useState(() => shuffle(activity.items.map((_, i) => i)));
  const [placed, setPlaced] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [missed, setMissed] = useState<number[]>([]);

  const drop = (bin: number, item = selected) => {
    if (item === null || placed.includes(item)) return;
    const ok = activity.items[item].bin === bin;
    onAnswer(ok);
    setSelected(null);
    if (!ok) return setMissed((m) => (m.includes(item) ? m : [...m, item]));
    const all = [...placed, item];
    setPlaced(all);
    const total = activity.items.length;
    if (all.length === total) onDone({ correct: total - missed.length, total });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap justify-center gap-3">
        {order.filter((i) => !placed.includes(i)).map((i) => (
          <button key={i} draggable aria-pressed={selected === i} className={`btn text-xl ${selected === i ? "btn-on" : ""}`}
            onClick={() => setSelected(i)} onDragStart={(e) => e.dataTransfer.setData("text/plain", String(i))}>
            {tx(activity.items[i].label)}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {activity.bins.map((bin, b) => (
          <div key={b} onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => { e.preventDefault(); const d = e.dataTransfer.getData("text/plain"); if (d) drop(b, Number(d)); }}
            className="min-h-40 rounded-3xl border-4 border-dashed border-primary/40 bg-white p-3 text-center">
            <button className="btn btn-primary w-full" onClick={() => drop(b)}>{tx(bin)}</button>
            {placed.filter((i) => activity.items[i].bin === b).map((i) => <p key={i} className="pop mt-2">✅ {tx(activity.items[i].label)}</p>)}
          </div>
        ))}
      </div>
    </div>
  );
}
