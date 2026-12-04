import { useState } from "react";
import { useStore } from "../store";
import { newPlayer } from "../services/storage";
import { Progress } from "./Reports";
import type { Level } from "../types";

const avatars = ["🦁", "🐯", "🐰", "🐼", "🦄", "🐸"];

export default function Parent() {
  const { t, save, setSave, player, updatePlayer } = useStore();
  const [q] = useState(() => [6 + Math.floor(Math.random() * 4), 6 + Math.floor(Math.random() * 4)]);
  const [answer, setAnswer] = useState("");
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(avatars[1]);

  // A usability barrier for small children, not security.
  if (!open)
    return (
      <form className="card mx-auto max-w-sm space-y-3 text-center" onSubmit={(e) => { e.preventDefault(); if (Number(answer) === q[0] * q[1]) setOpen(true); else setAnswer(""); }}>
        <label className="block font-bold">{t("gate")} {q[0]} × {q[1]}?
          <input className="btn mt-2 w-full" inputMode="numeric" value={answer} onChange={(e) => setAnswer(e.target.value)} />
        </label>
        <button className="btn btn-primary">{t("enter")}</button>
      </form>
    );

  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <div className="card space-y-3">
        <div className="flex flex-wrap gap-2">
          {save.players.map((p) => (
            <button key={p.id} aria-pressed={p.id === save.activeId} className={`btn ${p.id === save.activeId ? "btn-on" : ""}`}
              onClick={() => setSave({ ...save, activeId: p.id })}>{p.avatar} {p.name}</button>
          ))}
        </div>
        <form className="flex flex-wrap gap-2" onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          const p = newPlayer(name.trim(), avatar);
          setSave({ ...save, activeId: p.id, players: [...save.players, p] });
          setName("");
        }}>
          <input className="btn" aria-label={t("name")} placeholder={t("name")} maxLength={16} value={name} onChange={(e) => setName(e.target.value)} />
          <select className="btn" aria-label="Avatar" value={avatar} onChange={(e) => setAvatar(e.target.value)}>{avatars.map((a) => <option key={a}>{a}</option>)}</select>
          <button className="btn btn-primary">{t("add")}</button>
        </form>
        <label className="block">{t("level")}
          <select className="btn w-full" value={player.level} onChange={(e) => updatePlayer((p) => ({ ...p, level: Number(e.target.value) as Level }))}>
            <option value={1}>{t("little")}</option><option value={2}>{t("curious")}</option><option value={3}>{t("young")}</option>
          </select>
        </label>
        <label className="flex min-h-12 items-center gap-2"><input type="checkbox" className="size-6" checked={save.sound} onChange={(e) => setSave({ ...save, sound: e.target.checked })} />{t("sound")}</label>
        <button className="btn" onClick={() => { if (confirm(t("confirm"))) updatePlayer((p) => ({ ...p, progress: {} })); }}>🗑 {t("reset")}</button>
        <p className="text-sm text-muted">{t("local")}</p>
      </div>
      <Progress />
    </div>
  );
}
