import { useCallback, useEffect, useRef, useState } from "react";
import {
  Accessibility,
  Contrast,
  Link2,
  Minus,
  Moon,
  Plus,
  RotateCcw,
  Square,
  Volume2,
  X,
} from "lucide-react";

type Settings = {
  scale: number;
  contrast: boolean;
  dark: boolean;
  highlight: boolean;
};

const STORAGE_KEY = "msdc_accessibility_v1";
const DEFAULT_SETTINGS: Settings = {
  scale: 1,
  contrast: false,
  dark: false,
  highlight: false,
};

function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw) as Partial<Settings>;
    return {
      scale:
        typeof parsed.scale === "number" && parsed.scale >= 0.9 && parsed.scale <= 1.5
          ? parsed.scale
          : 1,
      contrast: Boolean(parsed.contrast),
      dark: Boolean(parsed.dark),
      highlight: Boolean(parsed.highlight),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function buildSpeechChunks(): string[] {
  const main = document.querySelector("main");
  if (!main) return [];
  const text = (main as HTMLElement).innerText
    .replace(/\s+/g, " ")
    .replace(/Skip to main content/gi, "")
    .trim();
  if (!text) return [];
  const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
  const chunks: string[] = [];
  let current = "";
  for (const sentence of sentences) {
    const piece = sentence.trim();
    if (!piece) continue;
    if ((current + " " + piece).length > 190 && current) {
      chunks.push(current.trim());
      current = piece;
    } else {
      current = `${current} ${piece}`.trim();
    }
  }
  if (current) chunks.push(current.trim());
  return chunks;
}

export default function AccessibilityToolbar() {
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState<Settings>(loadSettings);
  const [speaking, setSpeaking] = useState(false);
  const [status, setStatus] = useState("");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const speakingRef = useRef(false);

  // Apply settings to the document root so all rem-based sizing and themed
  // CSS variables respond to the controls.
  useEffect(() => {
    const root = document.documentElement;
    root.style.fontSize = `${16 * settings.scale}px`;
    root.classList.toggle("dark-mode", settings.dark);
    root.classList.toggle("high-contrast", settings.contrast);
    root.classList.toggle("highlight-links", settings.highlight);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      /* Ignore storage errors. */
    }
  }, [settings]);

  useEffect(() => {
    if (open) {
      panelRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  const changeScale = (delta: number) => {
    const next = Math.min(1.5, Math.max(0.9, Math.round((settings.scale + delta) * 10) / 10));
    setSettings((previous) => ({ ...previous, scale: next }));
    setStatus(`Text size set to ${Math.round(next * 100)} percent.`);
  };

  const stopReading = useCallback(() => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    speakingRef.current = false;
    setSpeaking(false);
    setStatus("Reading stopped.");
  }, []);

  const readPage = () => {
    if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
      setStatus("Read aloud is not supported by this browser. Try Chrome, Edge or Safari.");
      return;
    }
    window.speechSynthesis.cancel();
    const chunks = buildSpeechChunks();
    if (chunks.length === 0) {
      setStatus("There is no page text available to read.");
      return;
    }
    speakingRef.current = true;
    setSpeaking(true);
    setStatus("Reading the page aloud.");
    chunks.forEach((chunk, index) => {
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = "en-US";
      utterance.rate = 0.9;
      utterance.pitch = 1;
      if (index === chunks.length - 1) {
        utterance.onend = () => {
          if (speakingRef.current) {
            speakingRef.current = false;
            setSpeaking(false);
            setStatus("Finished reading the page.");
          }
        };
      }
      utterance.onerror = () => {
        if (speakingRef.current) {
          speakingRef.current = false;
          setSpeaking(false);
          setStatus("Reading was interrupted.");
        }
      };
      window.speechSynthesis.speak(utterance);
    });
  };

  const toggle = (key: "contrast" | "dark" | "highlight") => {
    setSettings((previous) => ({ ...previous, [key]: !previous[key] }));
    setStatus(`${key === "dark" ? "Dark mode" : key === "contrast" ? "High contrast" : "Highlight links"} updated.`);
  };

  const resetAll = () => {
    setSettings(DEFAULT_SETTINGS);
    stopReading();
    setStatus("All accessibility settings have been reset.");
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="a11y-fab"
        aria-expanded={open}
        aria-controls="accessibility-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <Accessibility aria-hidden="true" size={26} strokeWidth={2.5} />
        <span className="a11y-fab-label">Accessibility</span>
      </button>

      {open && (
        <div
          id="accessibility-panel"
          ref={panelRef}
          role="region"
          aria-labelledby="a11y-title"
          className="a11y-panel"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <h2 id="a11y-title" className="text-[1.35rem] font-bold">
              Accessibility Tools
            </h2>
            <button
              type="button"
              className="a11y-control !w-auto !min-h-[48px] !px-3"
              onClick={() => {
                setOpen(false);
                triggerRef.current?.focus();
              }}
              aria-label="Close accessibility tools"
            >
              <X aria-hidden="true" size={22} />
              <span className="sr-only">Close</span>
            </button>
          </div>

          <p className="text-soft mb-3 text-[1rem] leading-normal">
            Adjust this page to make it easier to read and use. Your choices are remembered on
            this device.
          </p>

          <fieldset className="mb-4 border-0 p-0">
            <legend className="mb-2 text-[1rem] font-extrabold">Text size</legend>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                className="a11y-control !justify-center !px-1"
                onClick={() => changeScale(0.1)}
                aria-label="Increase text size"
              >
                <Plus aria-hidden="true" size={20} />
                <span className="text-[1rem]">Bigger</span>
              </button>
              <button
                type="button"
                className="a11y-control !justify-center !px-1"
                onClick={() => changeScale(-0.1)}
                aria-label="Decrease text size"
              >
                <Minus aria-hidden="true" size={20} />
                <span className="text-[1rem]">Smaller</span>
              </button>
              <button
                type="button"
                className="a11y-control !justify-center !px-1"
                onClick={() => {
                  setSettings((previous) => ({ ...previous, scale: 1 }));
                  setStatus("Text size reset to 100 percent.");
                }}
                aria-label="Reset text size"
              >
                <RotateCcw aria-hidden="true" size={18} />
                <span className="text-[1rem]">Reset</span>
              </button>
            </div>
            <p className="text-soft mt-2 text-[1rem]">
              Current text size: {Math.round(settings.scale * 100)}%
            </p>
          </fieldset>

          <fieldset className="mb-4 border-0 p-0">
            <legend className="mb-2 text-[1rem] font-extrabold">Display options</legend>
            <div className="space-y-2">
              <button
                type="button"
                className="a11y-control"
                aria-pressed={settings.contrast}
                onClick={() => toggle("contrast")}
              >
                <Contrast aria-hidden="true" size={22} /> High Contrast Mode
              </button>
              <button
                type="button"
                className="a11y-control"
                aria-pressed={settings.dark}
                onClick={() => toggle("dark")}
              >
                <Moon aria-hidden="true" size={22} /> Dark Mode
              </button>
              <button
                type="button"
                className="a11y-control"
                aria-pressed={settings.highlight}
                onClick={() => toggle("highlight")}
              >
                <Link2 aria-hidden="true" size={22} /> Highlight Links
              </button>
            </div>
          </fieldset>

          <fieldset className="mb-4 border-0 p-0">
            <legend className="mb-2 text-[1rem] font-extrabold">Read aloud</legend>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                className="a11y-control !justify-center !px-1"
                onClick={readPage}
                aria-label="Read page aloud"
              >
                <Volume2 aria-hidden="true" size={20} />
                <span className="text-[1rem]">Read Aloud</span>
              </button>
              <button
                type="button"
                className="a11y-control !justify-center !px-1"
                onClick={stopReading}
                aria-label="Stop reading"
              >
                <Square aria-hidden="true" size={18} />
                <span className="text-[1rem]">Stop Reading</span>
              </button>
            </div>
          </fieldset>

          <button type="button" className="a11y-control mb-2" onClick={resetAll}>
            <RotateCcw aria-hidden="true" size={20} /> Reset All Settings
          </button>
          <p className="text-soft text-[1rem]" role="status" aria-live="polite">
            {speaking ? "Reading aloud is on. " : ""}
            {status}
          </p>
        </div>
      )}
    </>
  );
}
