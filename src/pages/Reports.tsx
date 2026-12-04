import { useStore } from "../store";
import { activities, subjects, worldActivities } from "../services/content";
import { badges } from "../services/badges";
import { stars } from "../services/storage";

export function Rewards() {
  const { tx, t, player } = useStore();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{t("rewards")} · ⭐ {stars(player)}</h1>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {badges.map((b) => {
          const got = b.earned(player);
          return (
            <div key={b.id} className={`card text-center ${got ? "" : "opacity-55"}`}>
              <p className="text-5xl">{got ? b.icon : "🔒"}</p>
              <h2 className="font-extrabold">{tx(b.title)}</h2>
              <p className="text-sm text-muted">{tx(b.goal)}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function Progress() {
  const { tx, t, player } = useStore();
  const recent = activities.filter((a) => player.progress[a.id])
    .sort((a, b) => player.progress[b.id].completedAt.localeCompare(player.progress[a.id].completedAt));
  const weak = recent.filter((a) => player.progress[a.id].best < 60);
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-extrabold">{t("progress")}: {player.avatar} {player.name}</h1>
      <div className="grid grid-cols-3 gap-3 text-center">
        {([["games", recent.length], ["stars", stars(player)], ["badges", badges.filter((b) => b.earned(player)).length]] as const).map(([k, v]) => (
          <div key={k} className="card"><p className="text-3xl font-extrabold">{v}</p><p className="text-sm">{t(k)}</p></div>
        ))}
      </div>
      <div className="card space-y-2">
        {subjects.map((s) => {
          const list = worldActivities(s.id);
          const done = list.filter((a) => player.progress[a.id]).length;
          return <label key={s.id} className="block">{s.icon} {tx(s.title)} ({done}/{list.length})<progress className="w-full" value={done} max={list.length} /></label>;
        })}
      </div>
      <div className="card">
        <h2 className="font-extrabold">{t("recent")}</h2>
        {recent.length ? <ul>{recent.slice(0, 5).map((a) => <li key={a.id}>{tx(a.title)} · {player.progress[a.id].best}%</li>)}</ul> : <p>{t("none")}</p>}
      </div>
      <div className="card">
        <h2 className="font-extrabold">{t("practice")}</h2>
        {weak.length ? <ul>{weak.map((a) => <li key={a.id}>{tx(a.title)}</li>)}</ul> : <p>{t("noPractice")}</p>}
      </div>
    </div>
  );
}
