import { Link, NavLink, Route, Routes } from "react-router-dom";
import { useStore } from "./store";
import { stars } from "./services/storage";
import Home, { Worlds } from "./pages/Home";
import { Game, Play, World } from "./pages/World";
import Explore from "./pages/Explore";
import { Progress, Rewards } from "./pages/Reports";
import Parent from "./pages/Parent";

const nav = [["/", "home", "🏠"], ["/play", "play", "🎮"], ["/explore", "explore", "🔭"], ["/rewards", "rewards", "🏅"], ["/progress", "progress", "📈"]] as const;

export default function App() {
  const { t, save, setSave, player } = useStore();
  return (
    <>
      <header className="sticky top-0 z-10 bg-white shadow">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2">
          <Link to="/" className="mr-auto text-xl font-extrabold text-primary">🌍 WonderWorld</Link>
          <span className="font-bold">{player.avatar} ⭐ {stars(player)}</span>
          <button className="btn" onClick={() => setSave({ ...save, lang: save.lang === "en" ? "ne" : "en" })}>{save.lang === "en" ? "नेपाली" : "English"}</button>
          <Link className="btn" to="/parent" aria-label={t("parents")}>👪</Link>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-4 pb-2">
          {nav.map(([to, key, icon]) => (
            <NavLink key={to} to={to} end={to === "/"} className={({ isActive }) => `btn shrink-0 flex-1 ${isActive ? "btn-primary" : ""}`}>
              <span aria-hidden>{icon}</span>{t(key)}
            </NavLink>
          ))}
        </nav>
      </header>
      <main className="mx-auto max-w-6xl p-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/play" element={<Play />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/world/:id" element={<World />} />
          <Route path="/activity/:id" element={<Game />} />
          <Route path="/rewards" element={<Rewards />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/parent" element={<Parent />} />
          <Route path="*" element={<><p className="card mb-4">{t("notFound")}</p><Worlds /></>} />
        </Routes>
      </main>
      <footer className="p-4 text-center text-sm text-muted">Learn • Play • Explore</footer>
    </>
  );
}
