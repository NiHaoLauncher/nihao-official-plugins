/*
 * Standalone design harness for the Minecraft module UI.
 *
 *   npm run dev:ui     (from plugin-sources/games/minecraft/ui)
 *
 * Renders the real pages (ModpacksList / Launch / Screenshots) with a mocked backend at the
 * launcher's real window size, inside a minimal copy of the launcher's page chrome. Nothing here
 * ships: the module build only bundles src/.
 */
import { useState } from "react";
import ReactDOM from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { BridgeStoreContext } from "@shared";
import type { BridgeStore, LauncherBridge } from "@shared";
import { PagesBrowser } from "../src/minecraftPages";
import { INSTANCES } from "./mock";
import "../src/minecraft.css";
import "./tokens.css";
import "./harness.css";

const bridge: LauncherBridge = {
  confirm: async () => true,
  openModal: () => {},
  closeModal: () => {},
  toast: (o: { message: string; variant?: string }) => console.log("[toast]", o),
  setQuickPanel: (items: { id: string }[]) => console.log("[quick panel]", items.map((i) => i.id)),
  language: "uk",
  languageRevision: 0,
  setLanguage: () => {},
  moduleId: "minecraft",
  view: "page",
  gamePath: "C:/Users/demo/.nihao/minecraft",
  gameSettings: { ram: 4096 },
  signedIn: true,
} as unknown as LauncherBridge;

const store = {
  subscribe: () => () => {},
  getState: () => bridge,
} as unknown as BridgeStore;

const SCREENS = [
  { id: "list", label: "My modpacks" },
  { id: "play", label: "Instance page" },
  { id: "screenshots", label: "Screenshots" },
] as const;

type ScreenId = (typeof SCREENS)[number]["id"];

function initialEntry(screen: ScreenId) {
  if (screen === "play") {
    const pack = INSTANCES[0];
    return [{ pathname: "/play", state: { name: pack.name, profile: pack.profile, icon_data: pack.icon_data, banner_data: pack.banner_data } }];
  }
  if (screen === "screenshots") return ["/screenshots"];
  return ["/"];
}

function Harness() {
  const [screen, setScreen] = useState<ScreenId>("list");
  const [size, setSize] = useState<"1000x600" | "1200x760">("1000x600");
  const [w, h] = size.split("x").map(Number);

  return (
    <div className="hx-root">
      <div className="hx-toolbar">
        {SCREENS.map((s) => (
          <button
            key={s.id}
            className={`hx-btn${screen === s.id ? " on" : ""}`}
            onClick={() => setScreen(s.id)}
          >
            {s.label}
          </button>
        ))}
        <span className="hx-gap" />
        {(["1000x600", "1200x760"] as const).map((s) => (
          <button key={s} className={`hx-btn${size === s ? " on" : ""}`} onClick={() => setSize(s)}>{s}</button>
        ))}
      </div>

      <div className="hx-window" style={{ width: w, height: h }}>
        {/* Launcher chrome replica: the built-in SimpleShell top bar + page area. */}
        <div className="hx-bar">
          <div className="hx-brand">N</div>
          <div className="hx-quick">
            <span className="hx-tile on">MC</span>
            <span className="hx-tile">HS</span>
            <span className="hx-tile">ST</span>
          </div>
          <div className="hx-quick hx-quick-game">
            <span className="hx-icon" title="Modpack market">▦</span>
            <span className="hx-icon" title="Player profiles">👕</span>
            <span className="hx-icon" title="Screenshots">▣</span>
          </div>
          <span className="hx-gap" />
          <div className="hx-wc"><i>–</i><i>▢</i><i>✕</i></div>
        </div>
        <div className="hx-page">
          <MemoryRouter key={screen} initialEntries={initialEntry(screen)}>
            <PagesBrowser />
          </MemoryRouter>
        </div>
        <div className="hx-progress">
          <b>Aurora SMP</b><span>Завантаження бібліотек (3/7)</span>
          <span className="hx-bar-track"><i /></span><span>62%</span>
        </div>
      </div>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BridgeStoreContext.Provider value={store}>
    <Harness />
  </BridgeStoreContext.Provider>
);
