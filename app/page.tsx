import type { Metadata } from "next";
import ListingPage from "@/components/ListingPage";
import { resolveEntryPlatform, type EntryParams } from "@/lib/platforms";
import { isFilteredView, NOINDEX_FOLLOW } from "@/lib/seo";

type SP = { search?: string; shuffle?: string; page?: string; sort?: string } & EntryParams;

export function generateMetadata({ searchParams }: { searchParams: SP }): Metadata {
  // /?platform=telegram duplicates /telegram -> canonical points there; plain "/" stays canonical to itself
  const canonical = searchParams.platform ? `/${resolveEntryPlatform(searchParams)}` : "/";
  return { alternates: { canonical }, ...(isFilteredView(searchParams) ? NOINDEX_FOLLOW : {}) };
}

export default function HomePage({ searchParams }: { searchParams: SP }) {
  // No mixed "All" listing: the homepage opens the Instagram or Telegram tab (Instagram by default).
  const platform = resolveEntryPlatform(searchParams);
  return <ListingPage platform={platform} homeView searchParams={searchParams} />;
}
