import { useId, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/Icon";

export type FaqItem = { q: string; a: string };

/** Accessible accordion: real buttons, aria-expanded, Up/Down/Home/End keys move between questions. */
export function Faq({ items }: { items: FaqItem[] }) {
  const uid = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const keys = ["ArrowDown", "ArrowUp", "Home", "End"];
    if (!keys.includes(e.key)) return;
    e.preventDefault();
    let next = i;
    if (e.key === "ArrowDown") next = (i + 1) % items.length;
    if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = items.length - 1;
    document.getElementById(`${uid}-btn-${next}`)?.focus();
  };

  return (
    <div className="space-y-4">
      {items.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q} className="card !p-0">
            <h3>
              <button
                id={`${uid}-btn-${i}`}
                type="button"
                aria-expanded={open}
                aria-controls={`${uid}-panel-${i}`}
                onClick={() => setOpenIndex(open ? null : i)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`flex min-h-16 w-full cursor-pointer items-center justify-between gap-4 bg-white px-5 py-4 text-left text-xl font-bold text-brand ${open ? "rounded-t-2xl" : "rounded-2xl"}`}
              >
                <span>{item.q}</span>
                <span className="inline-flex shrink-0 items-center gap-1 text-base text-ink">
                  {open ? "Close" : "Open"}
                  <Icon name="chevron" className={`h-6 w-6 ${open ? "rotate-180" : ""}`} />
                </span>
              </button>
            </h3>
            <div id={`${uid}-panel-${i}`} role="region" aria-labelledby={`${uid}-btn-${i}`} hidden={!open} className="rounded-b-2xl border-t border-black/10 bg-brand-50 px-5 py-4">
              <p className="text-lg">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
