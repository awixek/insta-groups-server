import { copy, DISCORD_ENABLED } from "./platforms";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://randomgc.com"
).replace(/\/$/, "");
export const SITE_NAME = "Random GC";
export const SITE_ALT_NAMES = ["Random Group Chats", "RandomGC", "randomgc.com"];
/** Homepage <title> — most-searched keywords first. */
export const HOME_TITLE = DISCORD_ENABLED
  ? "Random GC — Random Group Chats, Instagram GC Links, Telegram & Discord"
  : "Random GC — Random Group Chats, Instagram GC Links & Telegram Groups";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "contact.randomgc@gmail.com";
/** Shown on Terms / Privacy / Editorial pages (IT Rules 2021 grievance officer). Set your real name in Vercel env. */
export const GRIEVANCE_OFFICER_NAME = process.env.NEXT_PUBLIC_GRIEVANCE_OFFICER_NAME || "Site Administrator";
export const SITE_DESCRIPTION = copy(
  "Random GC: join random group chats, random Instagram groups, random Telegram groups and random Discord servers. Free random gc join links — casual, memes, study, gaming, Hindi/Hinglish. AI-checked, ranked by votes.");

export const KEYWORDS = [
  "random gc",
  "random group chats",
  "random instagram groups",
  "random gc link",
  "random gc join link",
  "random gc join",
  "random telegram groups",
  "random discord servers",
  "random insta gc",
  "random insta groups",
  "random igc",
  "random groups",
  "random rooms",
  "random insta rooms",
  "random group chat links",
  "random groups to join",
  "instagram groups",
  "instagram group chat links",
  "telegram groups",
  "telegram group links",
  "telegram group chats",
  "join telegram groups",
  "discord servers",
  "discord server invite links",
  "random insta gc link",
  "random gc kaise join kare",
  "casual random gc",
  "casual insta gc",
  "philosophical random gc",
  "how to join random gc",
  "how to join random gc on instagram",
  "how to join random insta groups",
  "how to join random groups on instagram",
  "i wanna join random gc",
  "insta groups join",
  "group chats instagram",
  "random gc meaning",
  "what is random gc",
  "what is random gc in instagram",
  "what is gc in chat",
  "random gc instagram",
  "random gc telegram",
  "random gc discord",
  "random gc link telegram",
  "random gc links instagram",
  "random gc links telegram",
  "random gc link discord",
  "random gc link in bio",
  "random gc join instagram",
  "random gc join telegram",
  "random gc join telegram group",
  "random gc join links",
  "random gc join problem",
  "random gc instagram join link",
  "random discord gc to join",
  "random gc name",
  "random gc names",
  "random gc stylish name",
  "random gc dp",
  "random gc pfp",
  "random group chat online",
  "random group chat instagram",
  "random group chat telegram",
  "random group chat discord",
  "random group chat names",
  "random group chat pfp",
  "instagram groups to join",
  "instagram groups to join link",
  "instagram groups list",
  "instagram groups link",
  "instagram groups to join friends",
  "instagram groups names",
  "instagram group name stylish",
  "how to join gc in instagram",
  "how to join gc in telegram",
  "how to join gc on discord",
  "how to join gcs on instagram",
  "how to join gc in instagram using link",
].filter((k) => DISCORD_ENABLED || !/discord/i.test(k));
