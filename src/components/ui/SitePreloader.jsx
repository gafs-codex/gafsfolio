"use client";

import { useEffect, useState } from "react";

const KEY = "gaf-preloader-seen";
const DURATION = 1600; // minimum time on screen (ms)

export default function SitePreloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState("loading"); // loading | leaving | done

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}

    if (seen) {
      setPhase("done");
      return;
    }

    const root = document.documentElement;
    root.style.overflow = "hidden"; // lock scroll while loading

    let raf;
    let t1;
    let t2;
    let cancelled = false;

    const leave = () => {
      if (cancelled) return;
      setPhase("leaving");
      t2 = setTimeout(() => {
        root.style.overflow = "";
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
        setPhase("done");
      }, 800);
    };

    const finish = () => {
      setProgress(100);
      t1 = setTimeout(() => {
        if (document.readyState === "complete") {
          leave();
        } else {
          window.addEventListener("load", leave, { once: true });
        }
      }, 250);
    };

    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else finish();
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      window.removeEventListener("load", leave);
      root.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className="site-preloader"
      data-leaving={phase === "leaving"}
      role="status"
      aria-live="polite"
      aria-label="Loading site"
    >
      <div className="preloader-inner">
        <span className="wordmark-mark preloader-mark">AA</span>
        <p className="preloader-name">Abdulmuiz Abdulgafar</p>
        <div className="preloader-bar">
          <span style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <p className="preloader-count">{String(progress).padStart(3, "0")}</p>
      </div>
    </div>
  );
}