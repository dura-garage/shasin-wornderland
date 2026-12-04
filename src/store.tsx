import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { load, persist } from "./services/storage";
import { ui } from "./i18n";
import type { Player, Save, Text } from "./types";

function useValue() {
  const [save, setSave] = useState<Save>(load);
  useEffect(() => {
    persist(save);
    document.documentElement.lang = save.lang;
  }, [save]);
  const player = save.players.find((p) => p.id === save.activeId)!;
  const tx = (t: Text) => t[save.lang === "en" ? 0 : 1];
  return {
    save, setSave, player, tx,
    t: (k: keyof typeof ui) => tx(ui[k]),
    updatePlayer: (fn: (p: Player) => Player) =>
      setSave((s) => ({ ...s, players: s.players.map((p) => (p.id === s.activeId ? fn(p) : p)) })),
  };
}

const Ctx = createContext<ReturnType<typeof useValue> | null>(null);
export const StoreProvider = ({ children }: { children: ReactNode }) => <Ctx.Provider value={useValue()}>{children}</Ctx.Provider>;
export const useStore = () => useContext(Ctx)!;
