"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Check, RotateCcw, X } from "lucide-react";

const DEFAULT_ACCENT = "#ed101b";
const STORAGE_KEY = "rf-accent";
const CYCLE_STORAGE_KEY = "rf-accent-cycle";
const ACCENT_PALETTE = [
  "#ed101b", // RovaForge Red
  "#f05a28", // Signal Orange
  "#2878ff", // Electric Blue
  "#8757e8", // Ion Violet
  "#159b72", // Emerald
  "#c39a45", // Graphite Gold
];

function normalizeHex(value: string) {
  const trimmed = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(trimmed)) return trimmed.toLowerCase();
  if (/^[0-9a-fA-F]{6}$/.test(trimmed)) return `#${trimmed.toLowerCase()}`;
  return null;
}

export default function AppearanceControls() {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useState(DEFAULT_ACCENT);
  const [hexInput, setHexInput] = useState(DEFAULT_ACCENT);
  const [cycleEnabled, setCycleEnabled] = useState(false);

  useEffect(() => {
    const saved = normalizeHex(localStorage.getItem(STORAGE_KEY) || "");
    if (saved) {
      setAccent(saved);
      setHexInput(saved);
      document.documentElement.style.setProperty("--red", saved);
    }

    const savedCycle = localStorage.getItem(CYCLE_STORAGE_KEY) === "true";
    setCycleEnabled(savedCycle);

    const openPicker = () => setOpen(true);
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen(true);
      }
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("rovaforge:open-accent-picker", openPicker);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("rovaforge:open-accent-picker", openPicker);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!cycleEnabled) return;

    // Change one palette colour every 8 seconds; the CSS colour property
    // interpolates between values for a slow, smooth transition.
    const timer = window.setTimeout(() => {
      const currentIndex = ACCENT_PALETTE.indexOf(accent);
      const next = ACCENT_PALETTE[(currentIndex + 1 + ACCENT_PALETTE.length) % ACCENT_PALETTE.length];
      setAccent(next);
      setHexInput(next);
      document.documentElement.style.setProperty("--red", next);
      localStorage.setItem(STORAGE_KEY, next);
    }, 8000);

    return () => window.clearTimeout(timer);
  }, [cycleEnabled, accent]);

  const toggleCycle = (enabled: boolean) => {
    setCycleEnabled(enabled);
    localStorage.setItem(CYCLE_STORAGE_KEY, String(enabled));
  };

  const applyAccent = (value: string) => {
    const normalized = normalizeHex(value);
    if (!normalized) return;
    setAccent(normalized);
    setHexInput(normalized);
    document.documentElement.style.setProperty("--red", normalized);
    localStorage.setItem(STORAGE_KEY, normalized);
  };

  const reset = () => {
    applyAccent(DEFAULT_ACCENT);
  };

  return (
    <>
      {open && (
        <div className="accent-overlay" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setOpen(false);
        }}>
          <section className="accent-panel" role="dialog" aria-modal="true" aria-labelledby="accent-title">
            <div className="accent-panel-heading">
              <div>
                <span className="accent-panel-kicker">ROVAFORGE / APPEARANCE</span>
                <h2 id="accent-title">MAKE IT YOURS<span>.</span></h2>
              </div>
              <button className="accent-close" onClick={() => setOpen(false)} aria-label="Close colour settings"><X size={19}/></button>
            </div>
            <p className="accent-description">Choose an accent colour for highlights, controls and interface details. Your choice is saved on this device.</p>
            <div className="accent-picker-row">
              <label className="accent-wheel-label" htmlFor="rf-accent-wheel">ACCENT COLOUR</label>
              <input
                id="rf-accent-wheel"
                className="accent-wheel"
                type="color"
                value={accent}
                onChange={(event) => applyAccent(event.target.value)}
                aria-label="Choose accent colour"
              />
            </div>
            <div className="accent-hex-row">
              <label htmlFor="rf-accent-hex">HEX VALUE</label>
              <input
                id="rf-accent-hex"
                className="accent-hex"
                value={hexInput}
                maxLength={7}
                spellCheck={false}
                onChange={(event) => setHexInput(event.target.value)}
                onBlur={() => {
                  const normalized = normalizeHex(hexInput);
                  if (normalized) applyAccent(normalized);
                  else setHexInput(accent);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    const normalized = normalizeHex(hexInput);
                    if (normalized) applyAccent(normalized);
                    else setHexInput(accent);
                  }
                }}
              />
              <span className="accent-preview" style={{ background: accent }} aria-label={`Current accent ${accent}`} />
            </div>
            <div className="accent-presets" aria-label="Suggested accent colours">
              {[
                ["RovaForge Red", ACCENT_PALETTE[0]],
                ["Signal Orange", ACCENT_PALETTE[1]],
                ["Electric Blue", ACCENT_PALETTE[2]],
                ["Ion Violet", ACCENT_PALETTE[3]],
                ["Emerald", ACCENT_PALETTE[4]],
                ["Graphite Gold", ACCENT_PALETTE[5]],
              ].map(([name, value]) => (
                <button
                  key={value}
                  className={`accent-swatch${accent === value ? " selected" : ""}`}
                  style={{ "--swatch": value } as CSSProperties}
                  onClick={() => applyAccent(value)}
                  aria-label={`Use ${name}`}
                  title={name}
                >
                  {accent === value && <Check size={14}/>}
                </button>
              ))}
            </div>
            <label className="accent-cycle-toggle">
              <input
                type="checkbox"
                checked={cycleEnabled}
                onChange={(event) => toggleCycle(event.target.checked)}
              />
              <span className="accent-cycle-check" aria-hidden="true" />
              <span className="accent-cycle-copy">
                <strong>Automatically cycle colours</strong>
                <small>Slowly transition through the colour palette every 8 seconds</small>
              </span>
            </label>
            <div className="accent-panel-footer">
              <button className="accent-reset" onClick={reset}><RotateCcw size={14}/> RESET TO ROVAFORGE RED</button>
              <button className="accent-done" onClick={() => setOpen(false)}>DONE <Check size={15}/></button>
            </div>
            <span className="accent-shortcut">SHORTCUT: ⌘ / CTRL + SHIFT + K</span>
          </section>
        </div>
      )}
    </>
  );
}
