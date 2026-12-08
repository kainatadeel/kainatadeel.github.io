"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SignatureLogo from "./SignatureLogo";

export default function Entrance() {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const exitTimer = useRef<number | null>(null);
  const autoTimer = useRef<number | null>(null);
  const beginExit = useCallback(() => {
    setLeaving(true);
    if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    exitTimer.current = window.setTimeout(() => setVisible(false), 150);
  }, []);

  useEffect(() => {
    const wasInternalNavigation = sessionStorage.getItem("ka-internal-navigation");
    sessionStorage.removeItem("ka-internal-navigation");
    if (wasInternalNavigation) {
      setVisible(false);
      return;
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setVisible(false);
      return;
    }

    autoTimer.current = window.setTimeout(beginExit, 1320);
    return () => {
      if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
      if (exitTimer.current !== null) window.clearTimeout(exitTimer.current);
    };
  }, [beginExit]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") beginExit();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [beginExit]);

  if (!visible) return null;

  return (
    <div className={`entrance ${leaving ? "is-leaving" : ""}`} role="group" aria-label="Kainat Adeel signature introduction">
      <SignatureLogo className="entrance-signature" animated />
      <button className="entrance-skip" onClick={beginExit} aria-label="Skip signature introduction">
        Skip intro
      </button>
    </div>
  );
}
