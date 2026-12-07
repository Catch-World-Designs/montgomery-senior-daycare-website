import { useEffect, useRef } from "react";
import { X } from "lucide-react";

export default function PrivacyDialog({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/60 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="privacy-title"
        className="panel max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
      >
        <div className="mb-4 flex items-start justify-between gap-4">
          <h2 id="privacy-title" className="text-[1.8rem] font-bold">
            Privacy Policy
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="btn btn-outline !min-h-[52px] !px-3"
            onClick={onClose}
            aria-label="Close privacy policy"
          >
            <X aria-hidden="true" size={24} />
          </button>
        </div>
        <div className="text-soft space-y-4 text-[1.08rem]">
          <p>
            Montgomery Senior Day Care respects your privacy. This website is designed to help
            you learn about our daytime care and to contact our team.
          </p>
          <h3 className="text-ink text-[1.25rem] font-bold">Information you choose to share</h3>
          <p>
            If you complete the interest form, we collect the name and phone number you enter,
            along with the preferences and message you choose to provide. We use this information
            only to respond to your request and discuss care options. You can also contact us by
            phone instead of using the form.
          </p>
          <h3 className="text-ink text-[1.25rem] font-bold">No tracking or advertising</h3>
          <p>
            This site does not use advertising trackers or sell visitor information. Accessibility
            preferences and a short duplicate-submission record are stored only in your own
            browser.
          </p>
          <h3 className="text-ink text-[1.25rem] font-bold">Form delivery</h3>
          <p>
            When online delivery is connected, form details are sent over HTTPS to our designated
            form service for follow-up. If online delivery is not connected, the website tells you
            clearly that your details were not sent and offers a phone call or a text message
            that you send from your own device. Your details are never reported as received unless
            the delivery service confirms it.
          </p>
          <h3 className="text-ink text-[1.25rem] font-bold">Questions</h3>
          <p>
            To ask about your information, please call us at{" "}
            <a className="font-extrabold underline" href="tel:+15052353135">
              (505) 235-3135
            </a>
            .
          </p>
        </div>
        <button type="button" className="btn btn-primary mt-6 w-full" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}
