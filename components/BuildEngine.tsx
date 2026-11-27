"use client";

import { useEffect } from "react";
import { engine } from "@/lib/engine";

/** Mounts the robot cursor build engine. Renders nothing. */
export default function BuildEngine() {
  useEffect(() => {
    engine.init();
    return () => engine.destroy();
  }, []);
  return null;
}
