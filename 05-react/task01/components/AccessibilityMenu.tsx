"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Preferences = {
  textSize: "normal" | "large" | "extra";
  contrast: boolean;
  reduceMotion: boolean;
};

const defaults: Preferences = { textSize: "normal", contrast: false, reduceMotion: false };
const storageKey = "stacklab-accessibility";
const changeEvent = "stacklab-accessibility-change";
const defaultSnapshot = JSON.stringify(defaults);
let fallbackSnapshot = defaultSnapshot;

function getSnapshot() {
  try {
    return window.localStorage.getItem(storageKey) ?? fallbackSnapshot;
  } catch {
    return fallbackSnapshot;
  }
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(changeEvent, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(changeEvent, listener);
  };
}

function savePreferences(preferences: Preferences) {
  fallbackSnapshot = JSON.stringify(preferences);
  try {
    window.localStorage.setItem(storageKey, fallbackSnapshot);
  } catch {
    // Preferences remain available for this session when storage is blocked.
  }
  window.dispatchEvent(new Event(changeEvent));
}

function parsePreferences(snapshot: string): Preferences {
  try {
    const value = JSON.parse(snapshot) as Partial<Preferences>;
    return {
      textSize: value.textSize === "large" || value.textSize === "extra" ? value.textSize : "normal",
      contrast: value.contrast === true,
      reduceMotion: value.reduceMotion === true,
    };
  } catch {
    return defaults;
  }
}

function AccessibilityIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="4.5" r="2"/>
      <path d="m4 9 8 2 8-2M12 11v4m0 0-5 6m5-6 5 6"/>
    </svg>
  );
}

export default function AccessibilityMenu() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, () => defaultSnapshot);
  const preferences = parsePreferences(snapshot);
  const [open, setOpen] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.textSize = preferences.textSize;
    root.dataset.contrast = preferences.contrast ? "high" : "normal";
    root.dataset.motion = preferences.reduceMotion ? "reduced" : "normal";
    return () => {
      delete root.dataset.textSize;
      delete root.dataset.contrast;
      delete root.dataset.motion;
    };
  }, [preferences.textSize, preferences.contrast, preferences.reduceMotion]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !container.current?.contains(event.target)) setOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  function update(change: Partial<Preferences>) {
    savePreferences({ ...preferences, ...change });
  }

  return (
    <div className="accessibility-widget" ref={container}>
      <button ref={trigger} type="button" className="accessibility-trigger" aria-expanded={open} aria-controls={open ? "accessibility-panel" : undefined} onClick={() => setOpen(!open)}>
        <AccessibilityIcon/> <span>Acessibilidade</span>
      </button>
      {open && (
        <section id="accessibility-panel" className="accessibility-panel" aria-label="Opções de acessibilidade">
          <div className="accessibility-heading">
            <h2>Acessibilidade</h2>
            <button type="button" className="accessibility-close" aria-label="Fechar opções de acessibilidade" onClick={() => { setOpen(false); trigger.current?.focus(); }}>×</button>
          </div>
          <fieldset>
            <legend>Tamanho do texto</legend>
            <div className="text-size-options">
              {([["normal", "Normal"], ["large", "Grande"], ["extra", "Extra"]] as const).map(([value, label]) => (
                <button key={value} type="button" aria-pressed={preferences.textSize === value} onClick={() => update({ textSize: value })}>{label}</button>
              ))}
            </div>
          </fieldset>
          <label className="accessibility-option">
            <span>Alto contraste</span>
            <input type="checkbox" checked={preferences.contrast} onChange={(event) => update({ contrast: event.target.checked })}/>
          </label>
          <label className="accessibility-option">
            <span>Reduzir animações</span>
            <input type="checkbox" checked={preferences.reduceMotion} onChange={(event) => update({ reduceMotion: event.target.checked })}/>
          </label>
          <button type="button" className="accessibility-reset" onClick={() => savePreferences(defaults)}>Restaurar padrão</button>
        </section>
      )}
    </div>
  );
}
