import Link from "next/link";
import PlatformIcon from "@/components/PlatformIcon";
import { PLATFORM_LIST, PLATFORMS, type Platform } from "@/lib/platforms";

/**
 * Instagram / Telegram tabs. There is intentionally no "All" (mixed) tab:
 * every view shows groups of exactly one platform.
 * mode "home"  -> stays on the homepage via /?platform=x
 * mode "route" -> goes to the dedicated /x page
 */
export default function PlatformTabs({ active, mode = "route" }: { active: Platform; mode?: "home" | "route" }) {
  return (
    <nav className="max-w-6xl mx-auto px-4 mt-4 flex gap-2 overflow-x-auto no-scrollbar fade-right pr-8" aria-label="Platform">
      {PLATFORM_LIST.map((p) => (
        <Link
          key={p}
          href={mode === "home" ? `/?platform=${p}` : `/${p}`}
          aria-current={active === p ? "page" : undefined}
          className={`pill ${active === p ? "pill-active" : ""}`}
        >
          <span className="inline-flex items-center gap-1.5">
            <PlatformIcon platform={p} size={16} />
            {PLATFORMS[p].label}
          </span>
        </Link>
      ))}
    </nav>
  );
}
