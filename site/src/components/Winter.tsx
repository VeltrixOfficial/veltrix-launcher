"use client";

import { Snowflake } from "lucide-react";
import { useState, useEffect } from "react";

const key = "veltrix-snow";

export function SnowSwitch({ english }: { english: boolean }) {
  const [enabled, setEnabled] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let active = !media.matches;
      try { active &&= localStorage.getItem(key) !== "off"; } catch {}
      document.documentElement.dataset.snow = active ? "on" : "off";
      setEnabled(active);
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const label = english ? "Snow and festive lights" : "Снег и гирлянда";
  return (
    <button className="icon-btn snow-switch" type="button" aria-pressed={enabled}
      title={label} aria-label={label} onClick={() => {
        const value = enabled ? "off" : "on";
        document.documentElement.dataset.snow = value;
        try { localStorage.setItem(key, value); } catch {}
        setEnabled(!enabled);
      }}>
      <Snowflake size={19} />
    </button>
  );
}

export function WinterDecor() {
  useEffect(() => {
    const sync = () => document.documentElement.classList.toggle("winter-paused", document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);
  return (
    <div aria-hidden="true" className="winter-decor">
      <div className="winter-snow" />
      <div className="winter-lights" />
    </div>
  );
}
