import { Link } from "react-router-dom";
import { useStore } from "../store";
import { activities, subjects, worldActivities } from "../services/content";
import { badges } from "../services/badges";

export function Worlds() {
  const { tx, t, player } = useStore();
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-extrabold">{t("worlds")}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((s) => {
          const list = worldActivities(s.id);
          const done = list.filter((a) => player.progress[a.id]).length;
          return (
            <Link key={s.id} to={`/world/${s.id}`} className="card block hover:-translate-y-1 transition" style={{ borderTop: `12px solid ${s.color}` }}>
              <div className="rounded-2xl py-4 text-center text-6xl" style={{ background: `${s.color}33` }}>{s.icon} {s.mascot}</div>
              <h3 className="mt-2 text-xl font-extrabold">{tx(s.title)}</h3>
              <progress className="w-full" value={done} max={list.length} aria-label={tx(s.title)} />
              <p className="text-sm text-muted">{done} / {list.length}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default function Home() {
  const { tx, t, player } = useStore();
  // Next unlocked game, preferring the child's chosen level.
  const open = subjects.map((s) => worldActivities(s.id).find((a) => !player.progress[a.id])).filter((a) => !!a);
  const next = open.find((a) => a.level === player.level) ?? open[0] ?? activities[0];
  const earned = badges.filter((b) => b.earned(player));
  return (
    <div className="space-y-6">
      <section className="card text-center" style={{ background: "linear-gradient(120deg,#6c63ff,#4b9fd6)", color: "#fff" }}>
        <p className="text-6xl">{player.avatar} 🌈</p>
        <h1 className="text-3xl font-extrabold">{t("hello")}, {player.name}!</h1>
        <p>{t("ready")}</p>
      </section>
      <section className="card flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="font-extrabold">{t("next")}</h2><p>{tx(next.title)}</p></div>
        <Link className="btn btn-primary" to={`/activity/${next.id}`}>▶ {t("start")}</Link>
      </section>
      <Worlds />
      <Link to="/rewards" className="card block">
        <h2 className="font-extrabold">{t("rewards")}</h2>
        <p className="text-4xl">{earned.length ? earned.map((b) => b.icon).join(" ") : "🎁"}</p>
      </Link>
    </div>
  );
}
