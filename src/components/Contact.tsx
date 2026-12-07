import type { ReactNode } from "react";
import { Icon } from "@/components/Icon";
import { BUSINESS } from "@/config";

/** Phone number as a tap-to-call link. Clicks are tracked globally in App. */
export function PhoneLink({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <a href={BUSINESS.phoneTel} className={className}>
      {children ?? BUSINESS.phoneDisplay}
    </a>
  );
}

/** Big "Call 505-235-3135" button. */
export function CallButton({ variant = "accent", className = "", label }: { variant?: "accent" | "primary" | "light" | "outline"; className?: string; label?: string }) {
  return (
    <a href={BUSINESS.phoneTel} className={`btn btn-${variant} ${className}`}>
      <Icon name="phone" className="h-6 w-6" />
      {label ?? `Call ${BUSINESS.phoneDisplay}`}
    </a>
  );
}

/** Email link, or a clear placeholder until the client email is added in config. */
export function EmailLine({ className = "" }: { className?: string }) {
  if (BUSINESS.email) {
    return (
      <a href={`mailto:${BUSINESS.email}`} className={className}>
        {BUSINESS.email}
      </a>
    );
  }
  return <span>{BUSINESS.emailPlaceholder}</span>;
}
