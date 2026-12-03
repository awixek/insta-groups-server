import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PlatformIcon from "@/components/PlatformIcon";
import SlangsExplorer from "@/components/SlangsExplorer";
import { getCategories, getCategoryCounts } from "@/lib/cached";
import { SLANGS_SEO } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { SLANGS, SLANG_CATEGORIES, SLANG_RULES, TONE_INFO, slangAnchor } from "@/lib/slangs";
import type { Platform } from "@/lib/platforms";

export const revalidate = 1800;

const url = "/slangs";

export const metadata: Metadata = {
  title: { absolute: SLANGS_SEO.title },
  description: SLANGS_SEO.description,
  keywords: [...SLANGS_SEO.keywords],
  alternates: { canonical: url },
  openGraph: { title: SLANGS_SEO.title, description: SLANGS_SEO.description, url },
  twitter: { title: SLANGS_SEO.title, description: SLANGS_SEO.description },
};

const CTA_PLATFORMS: Platform[] = ["instagram", "telegram"];

/** A few live categories per platform for internal links (never guessed slugs; empty ones skipped). */
async function topCategories(p: Platform) {
  try {
    const [cats, counts] = await Promise.all([getCategories(p), getCategoryCounts(p)]);
    return cats.filter((c) => (counts[c.id] ?? 0) > 0).slice(0, 6);
  } catch {
    return [];
  }
}

export default async function SlangsPage() {
  const [igCats, tgCats] = await Promise.all([topCategories("instagram"), topCategories("telegram")]);
  const catsByPlatform: Record<string, typeof igCats> = { instagram: igCats, telegram: tgCats };

  const collectionLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: SLANGS_SEO.title,
    description: SLANGS_SEO.description,
    url: `${SITE_URL}${url}`,
    inLanguage: ["en", "hi"],
    isPartOf: { "@type": "WebSite", name: "Random GC", url: SITE_URL },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: SLANGS.length,
      itemListElement: SLANGS.slice(0, 50).map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "DefinedTerm", name: s.term, description: s.meaning, url: `${SITE_URL}${url}#${slangAnchor(s.term)}` },
      })),
    },
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: SLANG_RULES.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "GC Slangs", item: `${SITE_URL}${url}` },
    ],
  };

  return (
    <>
      <Header />

      <section className="hero-glow border-b border-border">
        <div className="max-w-6xl mx-auto px-4 pt-8 pb-6 text-center">
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
            <span className="text-accent">GC Slang</span> Dictionary
          </h1>
          <p className="text-muted mt-2 max-w-2xl mx-auto text-sm sm:text-base">
            Random GC aur Gen Z slangs ka matlab, kab use karein, aur kaunse words risky hain — {SLANGS.length}+ terms, Instagram & Telegram GC culture ke liye.
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-xs">
            {(Object.keys(TONE_INFO) as (keyof typeof TONE_INFO)[]).map((t) => (
              <span key={t} className="rounded-full border border-border px-3 py-1 text-muted">
                <strong className="text-fg">{t}</strong> — {TONE_INFO[t].hint}
              </span>
            ))}
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-4 mt-6 pb-10">
        <SlangsExplorer />

        {/* Safety / etiquette */}
        <section className="mt-12" aria-labelledby="slang-safety">
          <h2 id="slang-safety" className="text-lg font-bold">Random GC me slang use karne ke rules</h2>
          <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {SLANG_RULES.map((r) => (
              <div key={r.q} className="card">
                <h3 className="font-semibold text-sm">{r.q}</h3>
                <p className="text-sm text-muted leading-relaxed mt-1.5">{r.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Category quick links */}
        <section className="mt-12" aria-labelledby="slang-categories">
          <h2 id="slang-categories" className="text-lg font-bold">Slang seekh liya? Ab GCs explore karo</h2>
          <p className="text-sm text-muted mt-1">Slang categories: {SLANG_CATEGORIES.map((c) => c.label).join(" · ")}</p>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {CTA_PLATFORMS.map((p) => (
              <div key={p} className="card" data-platform={p}>
                <Link href={`/${p}`} className="inline-flex items-center gap-2 font-semibold hover:text-accent transition-colors">
                  <PlatformIcon platform={p} size={22} />
                  {p === "instagram" ? "Instagram" : "Telegram"} categories
                </Link>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {(catsByPlatform[p] ?? []).map((c) => (
                    <li key={c.id}>
                      <Link href={`/${p}/category/${c.slug}`} className="inline-block rounded-full border border-border px-3 py-1 text-xs text-muted hover:text-fg hover:border-accent/60 transition-colors">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* CTAs */}
        <section className="mt-12 card !p-6 sm:!p-8 text-center hero-glow" aria-labelledby="slang-cta">
          <h2 id="slang-cta" className="text-xl font-bold">Ab slang aa gaya — kisi GC me bolke dikhao 😎</h2>
          <p className="text-sm text-muted mt-1.5 max-w-xl mx-auto">
            AI-checked aur votes se ranked random group chats join karo. Join karne ke liye login ki zaroorat nahi.
          </p>
          <div className="mt-5 flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/instagram" className="btn-primary gap-2" data-platform="instagram">
              <PlatformIcon platform="instagram" size={18} /> Instagram GCs join karo
            </Link>
            <Link href="/telegram" className="btn-primary gap-2" data-platform="telegram">
              <PlatformIcon platform="telegram" size={18} /> Telegram GCs join karo
            </Link>
          </div>
          <p className="text-xs text-muted mt-4">
            Definitions alag-alag glossaries aur community usage par based hain; slang tezi se badalta hai.{" "}
            <Link href="/faq" className="underline hover:text-fg">FAQ</Link> ·{" "}
            <Link href="/editorial" className="underline hover:text-fg">Editorial policy</Link>
          </p>
        </section>
      </main>

      <JsonLd data={collectionLd} />
      <JsonLd data={faqLd} />
      <JsonLd data={breadcrumbLd} />
      <Footer />
    </>
  );
}
