import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState, type ReactNode } from "react";

export type Settings = {
  textSize: 0 | 1 | 2;
  contrast: boolean;
  reduceMotion: boolean;
  highlightLinks: boolean;
};

const KEY = "msd-accessibility-v1";

function defaults(): Settings {
  let prefersReduced = false;
  try {
    prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    /* ignore */
  }
  return { textSize: 0, contrast: false, reduceMotion: prefersReduced, highlightLinks: false };
}

function load(): Settings {
  const base = defaults();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const p = JSON.parse(raw) as Partial<Settings>;
    return {
      textSize: p.textSize === 1 || p.textSize === 2 ? p.textSize : 0,
      contrast: !!p.contrast,
      reduceMotion: typeof p.reduceMotion === "boolean" ? p.reduceMotion : base.reduceMotion,
      highlightLinks: !!p.highlightLinks,
    };
  } catch {
    return base;
  }
}

type Ctx = {
  settings: Settings;
  update: (patch: Partial<Settings>) => void;
  reset: () => void;
};

const SettingsContext = createContext<Ctx | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(load);

  useLayoutEffect(() => {
    const c = document.documentElement.classList;
    c.toggle("text-size-1", settings.textSize === 1);
    c.toggle("text-size-2", settings.textSize === 2);
    c.toggle("hc", settings.contrast);
    c.toggle("rm", settings.reduceMotion);
    c.toggle("hl", settings.highlightLinks);
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
      /* storage may be blocked; settings still work for this visit */
    }
  }, [settings]);

  const update = useCallback((patch: Partial<Settings>) => setSettings((s) => ({ ...s, ...patch })), []);
  const reset = useCallback(() => {
    // Reset means factory defaults: the system "reduce motion" choice is still respected.
    setSettings(defaults());
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo(() => ({ settings, update, reset }), [settings, update, reset]);
  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside SettingsProvider");
  return ctx;
}
