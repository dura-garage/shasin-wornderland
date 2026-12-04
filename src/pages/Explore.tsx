import { useState } from "react";
import { useStore } from "../store";
import { Worlds } from "./Home";
import type { Text } from "../types";

const stages: { icon: string; name: Text; info: Text }[] = [
  { icon: "☀️💧⬆️", name: ["Evaporation", "वाष्पीकरण"], info: ["The Sun warms water and it rises as vapour.", "घामले पानी तताउँछ र पानी बाफ बनेर माथि जान्छ।"] },
  { icon: "☁️", name: ["Condensation", "सघनन"], info: ["High up, vapour cools into tiny drops that make clouds.", "माथि चिसो भएर बाफ साना थोपा बन्छ र बादल बन्छ।"] },
  { icon: "🌧️", name: ["Precipitation", "वर्षा"], info: ["Drops grow heavy and fall as rain or snow.", "थोपा गह्रौँ भएपछि पानी वा हिउँ भएर झर्छ।"] },
];
const plantStages = ["🌰", "🌱", "🌿", "🌳", "🌸"];

export default function Explore() {
  const { tx, t } = useStore();
  const [stage, setStage] = useState(0);
  const [water, setWater] = useState(0);
  const [sun, setSun] = useState(0);
  // A plant grows one step only when it has had both water and sunlight.
  const grown = Math.min(water, sun, plantStages.length - 1);
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-extrabold">{t("experiments")}</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="card space-y-3 text-center">
          <h2 className="text-xl font-extrabold">{t("water")}</h2>
          <p className="pop text-6xl" key={stage}>{stages[stage].icon}</p>
          <div className="flex flex-wrap justify-center gap-2">
            {stages.map((s, i) => <button key={i} aria-pressed={i === stage} className={`btn ${i === stage ? "btn-on" : ""}`} onClick={() => setStage(i)}>{i + 1}. {tx(s.name)}</button>)}
          </div>
          <p>{tx(stages[stage].info)}</p>
        </section>
        <section className="card space-y-3 text-center">
          <h2 className="text-xl font-extrabold">{t("plant")}</h2>
          <p className="pop text-7xl" key={grown} role="img" aria-label={`${grown + 1} / ${plantStages.length}`}>{plantStages[grown]}</p>
          <p>💧 {water} · ☀️ {sun}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <button className="btn" onClick={() => setWater(water + 1)}>💧 {t("addWater")}</button>
            <button className="btn" onClick={() => setSun(sun + 1)}>☀️ {t("addSun")}</button>
            <button className="btn" onClick={() => { setWater(0); setSun(0); }}>↻ {t("restart")}</button>
          </div>
          <p>{tx(["Plants need both water and sunlight to grow.", "बिरुवा बढ्न पानी र घाम दुवै चाहिन्छ।"])}</p>
        </section>
      </div>
      <Worlds />
    </div>
  );
}
