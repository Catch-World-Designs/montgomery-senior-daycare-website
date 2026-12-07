import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/Icon";
import { useSettings } from "@/lib/settings";
import { useRoute } from "@/lib/router";

type Speech = "idle" | "speaking" | "paused";

/** Break long text into sentence-sized pieces (long utterances stop early in some browsers). */
function chunkText(text: string): string[] {
  const sentences = text.match(/[^.!?:]+[.!?:]*\s*/g) ?? [text];
  const chunks: string[] = [];
  let current = "";
  for (const s of sentences) {
    if ((current + s).length > 200 && current) {
      chunks.push(current.trim());
      current = s;
    } else {
      current += s;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function Toggle({ pressed, onClick, icon, label }: { pressed: boolean; onClick: () => void; icon: Parameters<typeof Icon>[0]["name"]; label: string }) {
  return (
    <button type="button" className="tb-btn" aria-pressed={pressed} onClick={onClick}>
      <Icon name={icon} className="h-5 w-5" />
      <span>{label}</span>
      <span className="rounded bg-black/10 px-1.5 text-[14px]" aria-hidden="true">
        {pressed ? "On" : "Off"}
      </span>
      <span className="sr-only">{pressed ? ", on" : ", off"}</span>
    </button>
  );
}

export function AccessibilityToolbar() {
  const { settings, update, reset } = useSettings();
  const route = useRoute();
  const [open, setOpen] = useState(false);
  const [speech, setSpeech] = useState<Speech>("idle");
  const session = useRef(0);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

  const stop = useCallback(() => {
    session.current++;
    if (supported) window.speechSynthesis.cancel();
    setSpeech("idle");
  }, [supported]);

  // Stop reading when the visitor goes to another page or leaves.
  useEffect(() => {
    stop();
  }, [route.path, stop]);
  useEffect(() => {
    const onLeave = () => supported && window.speechSynthesis.cancel();
    window.addEventListener("beforeunload", onLeave);
    return () => {
      window.removeEventListener("beforeunload", onLeave);
      onLeave();
    };
  }, [supported]);

  const read = () => {
    if (!supported) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const id = ++session.current;
    const main = document.getElementById("main-content");
    const text = (main?.innerText ?? "").replace(/\s+/g, " ").trim();
    if (!text) return;
    const chunks = chunkText(text);
    chunks.forEach((chunk, i) => {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = "en-US";
      u.rate = 0.9;
      u.onend = () => {
        if (id === session.current && i === chunks.length - 1) setSpeech("idle");
      };
      u.onerror = (ev) => {
        if (id === session.current && ev.error !== "canceled" && ev.error !== "interrupted") setSpeech("idle");
      };
      synth.speak(u);
    });
    setSpeech("speaking");
  };

  const pauseOrResume = () => {
    if (!supported) return;
    if (speech === "speaking") {
      window.speechSynthesis.pause();
      setSpeech("paused");
    } else if (speech === "paused") {
      window.speechSynthesis.resume();
      setSpeech("speaking");
    }
  };

  const sizes: { v: 0 | 1 | 2; text: string; label: string }[] = [
    { v: 0, text: "A", label: "A, normal text size" },
    { v: 1, text: "A+", label: "A plus, larger text" },
    { v: 2, text: "A++", label: "A plus plus, largest text" },
  ];

  return (
    <div role="region" aria-label="Accessibility toolbar" className="sticky top-0 z-50 border-b-2 border-brand bg-white shadow-sm" style={{ fontSize: "16px", lineHeight: 1.3 }}>
      <div className="wrap py-2">
        {/* Phones: one clear button opens the tools */}
        <button
          type="button"
          className="tb-btn w-full justify-between md:hidden"
          aria-expanded={open}
          aria-controls="a11y-tools"
          onClick={() => setOpen((o) => !o)}
        >
          <span className="inline-flex items-center gap-2">
            <Icon name="accessibility" className="h-6 w-6" />
            Accessibility
          </span>
          <span className="inline-flex items-center gap-1">
            {open ? "Hide tools" : "Show tools"}
            <Icon name="chevron" className={`h-5 w-5 ${open ? "rotate-180" : ""}`} />
          </span>
        </button>

        <div
          id="a11y-tools"
          className={`${open ? "flex" : "hidden"} max-h-[70vh] flex-col gap-3 overflow-y-auto pt-3 md:flex md:max-h-none md:flex-row md:flex-wrap md:items-center md:gap-x-4 md:gap-y-2 md:overflow-visible md:pt-0`}
        >
          <p className="hidden items-center gap-2 text-[17px] font-bold text-brand md:inline-flex">
            <Icon name="accessibility" className="h-6 w-6" />
            Accessibility
          </p>

          <div role="group" aria-label="Text size" className="flex items-center gap-1.5">
            <span className="mr-1 font-bold text-ink" aria-hidden="true">
              Text size:
            </span>
            {sizes.map((s) => (
              <button key={s.v} type="button" className="tb-btn" aria-label={s.label} aria-pressed={settings.textSize === s.v} onClick={() => update({ textSize: s.v })}>
                {s.text}
              </button>
            ))}
          </div>

          <Toggle pressed={settings.contrast} onClick={() => update({ contrast: !settings.contrast })} icon="contrast" label="High contrast" />

          <div role="group" aria-label="Read this page aloud" className="flex flex-wrap items-center gap-1.5">
            {supported ? (
              <>
                <button type="button" className="tb-btn" onClick={read}>
                  <Icon name="volume" className="h-5 w-5" />
                  {speech === "idle" ? "Read this page aloud" : "Start over"}
                </button>
                {speech !== "idle" && (
                  <>
                    <button type="button" className="tb-btn" onClick={pauseOrResume}>
                      <Icon name="pause" className="h-5 w-5" />
                      {speech === "paused" ? "Resume" : "Pause"}
                    </button>
                    <button type="button" className="tb-btn" onClick={stop}>
                      <Icon name="stop" className="h-5 w-5" />
                      Stop
                    </button>
                  </>
                )}
              </>
            ) : (
              <span className="font-bold text-muted">Read aloud is not available in this browser.</span>
            )}
            <span className="sr-only" role="status">
              {speech === "speaking" ? "Reading the page aloud." : speech === "paused" ? "Reading paused." : ""}
            </span>
          </div>

          <Toggle pressed={settings.reduceMotion} onClick={() => update({ reduceMotion: !settings.reduceMotion })} icon="motion" label="Reduce motion" />
          <Toggle pressed={settings.highlightLinks} onClick={() => update({ highlightLinks: !settings.highlightLinks })} icon="link" label="Highlight links" />

          <button type="button" className="tb-btn" onClick={reset}>
            <Icon name="reset" className="h-5 w-5" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
