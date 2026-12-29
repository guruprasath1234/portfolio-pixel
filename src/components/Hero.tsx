"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  HERO_SIGNS,
  SITE_INFO,
  type HeroSign,
} from "@/data/portfolio";
import { HeroCanvas } from "./HeroCanvas";

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  media.addEventListener("change", callback);
  window.addEventListener("storage", callback);
  return () => {
    themeListeners.delete(callback);
    media.removeEventListener("change", callback);
    window.removeEventListener("storage", callback);
  };
}

type Theme = "day" | "night" | "mono";

function getThemeSnapshot(): Theme {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "day" || saved === "night" || saved === "mono") return saved;

    const legacyNight = localStorage.getItem("night");
    if (legacyNight !== null) return legacyNight === "1" ? "night" : "day";
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "night" : "day";
  } catch {
    return "day";
  }
}

function getThemeServerSnapshot(): Theme {
  return "day";
}

export function Hero() {
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getThemeServerSnapshot
  );
  const night = theme === "night";
  const mono = theme === "mono";
  const [nearSign, setNearSign] = useState<HeroSign>(HERO_SIGNS[0]);
  const controlRef = useRef<{
    setHeld: (dir: number) => void;
    nudge: (dir: number) => void;
  } | null>(null);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-night", night);
    document.documentElement.toggleAttribute("data-mono", mono);
  }, [night, mono]);

  const toggleMode = () => {
    const next = theme === "day" ? "night" : theme === "night" ? "mono" : "day";
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Ignore storage failures in private browsing
    }
    themeListeners.forEach((listener) => listener());
  };

  return (
    <div className="hero" id="top">
      <HeroCanvas
        night={night}
        onNearSignChange={setNearSign}
        controlRef={controlRef}
      />

      <header className="wrap">
        <a className="px" href="#top" style={{ fontSize: 24, textDecoration: "none" }}>
          {SITE_INFO.brand}
        </a>
        <nav className="px">
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#journey">Journey</a>
          <a href="#contact">Contact</a>
          <button className="btn" id="mode" type="button" onClick={toggleMode}>
            {theme === "day" ? "Night" : theme === "night" ? "Black & White" : "Day"}
          </button>
        </nav>
      </header>

      <div className="card">
        <h1 id="name" aria-label={SITE_INFO.name}>
          {SITE_INFO.name}
        </h1>
        <p className="lead">
          <strong>{SITE_INFO.leadHighlight}</strong> {SITE_INFO.leadBody}
        </p>
        <a className="btn go" href="#projects">
          See my projects
        </a>
        <a
          className="btn pink"
          href={SITE_INFO.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open resume
        </a>
      </div>

      <div className="pad">
        <button
          className="btn"
          type="button"
          id="l"
          aria-label="Walk left"
          onPointerDown={() => controlRef.current?.setHeld(-1)}
          onPointerUp={() => controlRef.current?.setHeld(0)}
          onPointerLeave={() => controlRef.current?.setHeld(0)}
          onPointerCancel={() => controlRef.current?.setHeld(0)}
          onClick={(e) => {
            if (!e.detail) controlRef.current?.nudge(-1);
          }}
        >
          &#9664;
        </button>
        <button
          className="btn"
          type="button"
          id="r"
          aria-label="Walk right"
          onPointerDown={() => controlRef.current?.setHeld(1)}
          onPointerUp={() => controlRef.current?.setHeld(0)}
          onPointerLeave={() => controlRef.current?.setHeld(0)}
          onPointerCancel={() => controlRef.current?.setHeld(0)}
          onClick={(e) => {
            if (!e.detail) controlRef.current?.nudge(1);
          }}
        >
          &#9654;
        </button>
        <a className="btn go" id="open" href={`#${nearSign.id}`}>
          Open {nearSign.name}
        </a>
      </div>
    </div>
  );
}
