"use client";

import { useSyncExternalStore } from "react";
import { Bot, Pause, Play, Route, Square } from "lucide-react";
import { engine } from "@/lib/engine";

export default function Dock() {
  const s = useSyncExternalStore(engine.subscribe, engine.getSnapshot, engine.getServerSnapshot);
  const canPause = s.agentsOn || s.touring;

  return (
    <div
      data-dock
      role="toolbar"
      aria-label="Page controls"
      className="fixed bottom-4 left-1/2 z-[95] flex -translate-x-1/2 items-center gap-1 rounded-xl border border-zinc-800 bg-zinc-950 p-1 shadow-[0_10px_40px_rgba(0,0,0,0.6)]"
    >
      <button
        type="button"
        className="dock-btn"
        onClick={engine.togglePause}
        disabled={!canPause}
        aria-pressed={s.paused}
        title="Pause or resume the build (P)"
      >
        {s.paused ? <Play size={15} aria-hidden /> : <Pause size={15} aria-hidden />}
        <span>{s.paused ? "Resume" : "Pause"}</span>
        <kbd>P</kbd>
      </button>

      <button
        type="button"
        className="dock-btn"
        onClick={engine.toggleAgents}
        aria-pressed={s.agentsOn}
        data-on={s.agentsOn}
        title="Turn the robot agents on or off (A)"
      >
        <Bot size={15} aria-hidden />
        <span>Agents {s.agentsOn ? "on" : "off"}</span>
        <kbd>A</kbd>
      </button>

      <button
        type="button"
        className="dock-btn"
        onClick={engine.toggleTour}
        disabled={!s.ready}
        aria-pressed={s.touring}
        data-on={s.touring}
        title="Reload and auto scroll the whole site (T). Scroll or press Esc to stop."
      >
        {s.touring ? <Square size={14} aria-hidden /> : <Route size={15} aria-hidden />}
        <span>{s.touring ? "Stop tour" : "Tour"}</span>
        <kbd>T</kbd>
      </button>
    </div>
  );
}
