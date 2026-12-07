import { Icon } from "@/components/Icon";
import { Link } from "@/lib/router";
import { BUSINESS } from "@/config";

/** Sticky bar on phones only. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t-2 border-brand bg-white p-2 shadow-[0_-4px_12px_rgba(0,0,0,0.15)] md:hidden">
      <a href={BUSINESS.phoneTel} className="btn btn-accent px-2">
        <Icon name="phone" className="h-6 w-6" />
        Call Now
      </a>
      <Link to="/?section=interest-form" className="btn btn-primary px-2 text-white no-underline hover:text-white" style={{ color: "#fff" }}>
        Tell Us What Interests You
      </Link>
    </div>
  );
}
