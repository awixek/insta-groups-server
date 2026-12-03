"use client";

import { useMemo, useState } from "react";
import { SLANGS, SLANG_CATEGORIES, TONE_INFO, slangAnchor, type SlangCategoryId, type SlangTone } from "@/lib/slangs";

const TONE_STYLE: Record<SlangTone, string> = {
  Safe: "bg-emerald-500/15 text-emerald-500 border-emerald-500/30",
  Banter: "bg-amber-500/15 text-amber-500 border-amber-500/30",
  Caution: "bg-rose-500/15 text-rose-500 border-rose-500/30",
};

type CatFilter = SlangCategoryId | "all";
type ToneFilter = SlangTone | "all";

/** Search + category + tone filter over the slang list (client-side, instant). */
export default function SlangsExplorer() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<CatFilter>("all");
  const [tone, setTone] = useState<ToneFilter>("all");

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: SLANGS.length };
    for (const s of SLANGS) m[s.category] = (m[s.category] ?? 0) + 1;
    return m;
  }, []);

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return SLANGS.filter((s) => {
      if (cat !== "all" && s.category !== cat) return false;
      if (tone !== "all" && s.tone !== tone) return false;
      if (!needle) return true;
      const hay = [s.term, s.meaning, s.use, s.example, ...(s.aka ?? [])].join(" ").toLowerCase();
      return hay.includes(needle);
    });
  }, [q, cat, tone]);

  return (
    <section aria-label="Slang dictionary">
      <div className="relative">
        <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search slang — cooked, kat gaya, ngl, kya scene hai…"
          aria-label="Search slangs"
          className="w-full rounded-full bg-surface border border-border pl-11 pr-4 py-3 text-base outline-none focus:border-accent transition-colors"
        />
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar fade-right pr-8" role="tablist" aria-label="Slang categories">
        <button type="button" role="tab" aria-selected={cat === "all"} onClick={() => setCat("all")} className={`pill ${cat === "all" ? "pill-active" : ""}`}>
          All ({counts.all})
        </button>
        {SLANG_CATEGORIES.map((c) => (
          <button key={c.id} type="button" role="tab" aria-selected={cat === c.id} onClick={() => setCat(c.id)} className={`pill ${cat === c.id ? "pill-active" : ""}`}>
            {c.emoji} {c.label} ({counts[c.id] ?? 0})
          </button>
        ))}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-muted">Tone:</span>
        {(["all", "Safe", "Banter", "Caution"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTone(t)}
            aria-pressed={tone === t}
            title={t === "all" ? "Sab dikhao" : TONE_INFO[t].hint}
            className={`rounded-full border px-3 py-1 font-medium transition-colors ${
              tone === t ? "bg-fg/10 text-fg border-fg/30" : "border-border text-muted hover:text-fg"
            }`}
          >
            {t === "all" ? "All" : t}
          </button>
        ))}
        <span className="ml-auto text-muted" aria-live="polite">
          {results.length} result{results.length === 1 ? "" : "s"}
        </span>
      </div>

      {results.length === 0 ? (
        <div className="card text-center py-12 mt-5">
          <p className="font-semibold">Koi slang nahi mila</p>
          <p className="text-sm text-muted mt-1">Dusra word try karo ya category/tone filter hata do.</p>
          <button type="button" className="btn-ghost mt-4 text-sm" onClick={() => { setQ(""); setCat("all"); setTone("all"); }}>
            Filters reset karo
          </button>
        </div>
      ) : (
        <ul className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {results.map((s) => (
            <li key={`${s.category}-${s.term}`} id={slangAnchor(s.term)} className="card flex flex-col gap-2 scroll-mt-20">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-semibold text-base leading-snug">{s.term}</h3>
                <span title={TONE_INFO[s.tone].hint} className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${TONE_STYLE[s.tone]}`}>
                  {s.tone}
                </span>
              </div>
              <p className="text-sm leading-relaxed">{s.meaning}</p>
              <p className="text-sm text-muted leading-relaxed">
                <span className="font-medium text-fg/80">Kab use karein: </span>
                {s.use}
              </p>
              {s.example !== "—" && (
                <p className="text-sm rounded-lg bg-fg/5 px-3 py-2 text-fg/90">
                  <span className="text-muted">GC example: </span>
                  {s.example}
                </p>
              )}
              {s.note && (
                <p className={`text-xs leading-relaxed rounded-lg px-3 py-2 border ${s.tone === "Caution" ? "border-rose-500/30 bg-rose-500/10" : "border-border bg-fg/5"}`}>
                  <span aria-hidden="true">{s.tone === "Caution" ? "⚠️ " : "💡 "}</span>
                  {s.note}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
