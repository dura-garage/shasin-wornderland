import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import GameContainer from "../components/GameContainer";
import { useStore } from "../store";
import { activities, subjects, worldActivities } from "../services/content";
import type { Activity, Player } from "../types";

export const unlocked = (a: Activity, p: Player) => {
  const list = worldActivities(a.subject);
  const i = list.findIndex((x) => x.id === a.id);
  return i === 0 || !!p.progress[a.id] || !!p.progress[list[i - 1].id];
};

function Path({ subject, level }: { subject: string; level: number }) {
  const { tx, t, player } = useStore();
  return (
    <ol className="space-y-3">
      {worldActivities(subject).filter((a) => !level || a.level === level).map((a) => {
        const open = unlocked(a, player);
        const body = (
          <>
            <span className="text-3xl">{player.progress[a.id] ? "✅" : open ? "▶️" : "🔒"}</span>
            <span><b>{tx(a.title)}</b><br /><small className="text-muted">{"●".repeat(a.level)} {!open && t("locked")}</small></span>
          </>
        );
        return (
          <li key={a.id}>
            {open ? <Link className="card flex items-center gap-3" to={`/activity/${a.id}`}>{body}</Link>
              : <div className="card flex items-center gap-3 opacity-60">{body}</div>}
          </li>
        );
      })}
    </ol>
  );
}

export function World() {
  const { id } = useParams();
  const { tx, t } = useStore();
  const [level, setLevel] = useState(0);
  const s = subjects.find((x) => x.id === id);
  if (!s) return <Navigate to="/explore" replace />;
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      <h1 className="rounded-3xl p-5 text-center text-3xl font-extrabold" style={{ background: s.color }}>{s.icon} {tx(s.title)} {s.mascot}</h1>
      <div className="flex flex-wrap gap-2" role="group" aria-label={t("level")}>
        {[0, 1, 2, 3].map((l) => (
          <button key={l} aria-pressed={level === l} className={`btn ${level === l ? "btn-on" : ""}`} onClick={() => setLevel(l)}>
            {l ? "●".repeat(l) : "★"}
          </button>
        ))}
      </div>
      <Path subject={s.id} level={level} />
    </div>
  );
}

export function Play() {
  const { tx } = useStore();
  return (
    <div className="mx-auto max-w-2xl space-y-4">
      {subjects.map((s) => (
        <section key={s.id} className="space-y-2">
          <h2 className="text-xl font-extrabold">{s.icon} {tx(s.title)}</h2>
          <Path subject={s.id} level={0} />
        </section>
      ))}
    </div>
  );
}

export function Game() {
  const { id } = useParams();
  const { player } = useStore();
  const navigate = useNavigate();
  const a = activities.find((x) => x.id === id);
  if (!a) return <Navigate to="/play" replace />;
  if (!unlocked(a, player)) return <Navigate to={`/world/${a.subject}`} replace />;
  return <GameContainer key={`${player.id}-${a.id}`} activity={a} onExit={() => navigate(`/world/${a.subject}`)} />;
}
