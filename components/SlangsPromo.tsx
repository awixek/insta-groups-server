import Link from "next/link";
import { slangAnchor } from "@/lib/slangs";

const CHIPS = ["Cooked", "Aura Farming", "NGL", "SYBAU", "Kat Gaya", "Jugaad"];

/** Compact "GC Slangs Guide" strip for the homepage (links into /slangs). */
export default function SlangsPromo() {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-4" aria-label="GC Slangs Guide">
      <div className="card !p-3 sm:!p-4 flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="min-w-0">
          <p className="font-semibold text-sm">💬 GC Slangs Guide</p>
          <p className="text-xs text-muted mt-0.5">GC me log kya bol rahe hain? Gen Z & Hinglish slangs ka matlab aur kab use karein.</p>
        </div>
        <ul className="flex flex-wrap gap-1.5 sm:ml-auto">
          {CHIPS.map((c) => (
            <li key={c}>
              <Link
                href={`/slangs#${slangAnchor(c)}`}
                className="inline-block rounded-full border border-border px-2.5 py-1 text-xs text-muted hover:text-fg hover:border-accent/60 transition-colors"
              >
                {c}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/slangs" className="inline-block rounded-full px-2.5 py-1 text-xs font-semibold text-accent hover:underline">
              Sab dekho →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
