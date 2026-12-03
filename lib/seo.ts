import { copy, DISCORD_ENABLED, type Platform } from "./platforms";

export interface Faq {
  q: string;
  a: string;
}

export interface RelatedSearch {
  label: string;
  href: string;
}

interface PlatformSeo {
  /** page H1 */
  h1: string;
  /** <title> */
  title: string;
  description: string;
  /** harmless for Google (ignored), still used by some smaller engines */
  keywords: string[];
  intro: string[];
  faqs: Faq[];
}

const HOME_SEO_RAW = {
  intro: [
    "Random GC (random group chats) is a free directory of random Instagram groups, random Telegram groups and random Discord servers with working invite links. Whether you want a random gc join link for Instagram to chat with new people, a Telegram group for study notes and tech, or a Discord server to game with friends, you can browse by category and join in one tap — no account needed to join.",
    "Every listing is checked by AI before it goes live, groups are ranked by real votes from real people, and a daily link checker removes expired Telegram and Discord invites. Found a dead or full group? Report it and we clean it up.",
  ],
  faqs: [
    {
      q: "What is Random GC?",
      a: "Random GC (randomgc.com) is a free directory where people share and discover Instagram, Telegram and Discord group invite links — casual hangouts, philosophy GCs, memes, study groups, gaming servers, Hindi/Hinglish chats and more.",
    },
    {
      q: "Do I need an account to join a group?",
      a: "No. Tap Join on any group and you land on the platform's own invite page. You only need to log in (with Google) to vote, save groups, report a group or add your own.",
    },
    {
      q: "Random GC kaise join karein? Random GC join link kahan milega?",
      a: "Platform chuno (Instagram, Telegram ya Discord), apni category select karo, aur kisi bhi group par Join dabao. Invite link khulega — wahan se group join kar lo. Join karne ke liye us app mein tumhara account hona chahiye.",
    },
    {
      q: "Random GC meaning — what is random gc in Instagram?",
      a: "GC means group chat. A random GC is a group chat where you chat with people you don't know yet — on Instagram, Telegram or Discord. Some are casual hangouts, some are about one topic (study, memes, gaming, philosophy). Random GC (randomgc.com) collects working random gc links in one place.",
    },
    {
      q: "What is GC in chat?",
      a: "GC is short for group chat. When someone says “join my GC” or “add me to a random gc”, they mean a group conversation with several people at once.",
    },
    {
      q: "Where can I find random gc links (Instagram, Telegram, Discord)?",
      a: "Right here. Use the Instagram, Telegram or Discord tab to see random gc links for that app, pick a category, and tap Join. You don't have to hunt for a random gc link in bio or in comments — every invite on this site is checked and ranked by votes.",
    },
    {
      q: "Random GC join problem — link not working, what to do?",
      a: "Open the link inside the app (Instagram, Telegram or Discord) and make sure you're logged in. Update the app if it still fails. Invite links expire or the group may be full, so try another group in the same category. If a link is dead, report it from the ⋮ menu and we remove it.",
    },
    {
      q: "Random GC names, stylish names, DP and PFP — what should I use?",
      a: "Every listing shows the group's own name and picture where the platform makes them public. If you're adding your own group, pick a short, memorable name (stylish fonts are fine) and a clear dp/pfp so people recognise it in the list.",
    },
    {
      q: "Instagram groups to join for friends — how do I find them?",
      a: "Open the Instagram tab, choose a category like casual, memes, study or Hindi/Hinglish, and tap Join on a group. Groups with more votes are usually the most active. Don't share personal details with strangers and leave any group that feels off.",
    },
    {
      q: "Are these groups official or run by you?",
      a: "No. Every group is created and managed by its own admin. We are an independent directory and are not affiliated with Instagram, Meta, Telegram or Discord.",
    },
    {
      q: "How do I add my group?",
      a: "Tap “Add group”, pick the platform, paste your invite link and write a short description. AI reviews it automatically and most groups go live within a minute.",
    },
  ] satisfies Faq[],
};

export const HOME_SEO = DISCORD_ENABLED
  ? HOME_SEO_RAW
  : {
      intro: HOME_SEO_RAW.intro.map(copy),
      faqs: HOME_SEO_RAW.faqs.map((f) => ({ q: copy(f.q), a: copy(f.a) })),
    };

export const PLATFORM_SEO: Record<Platform, PlatformSeo> = {
  instagram: {
    h1: "Random Instagram groups & random GC links",
    title: "Random Instagram Groups & Random GC Links — Join Insta Group Chats",
    description:
      "Random Instagram groups and random GC join links: casual, philosophy, memes, study, gaming, Hindi/Hinglish. Free insta group chat links, AI-checked, ranked by votes.",
    keywords: [
      "random insta groups", "random instagram groups", "instagram group chat links", "random insta gc",
      "random gc", "random igc", "insta gc join", "instagram groups link", "random insta rooms",
      "how to join random insta groups", "instagram group links india", "hindi insta gc",
      "random gc instagram", "random gc join instagram", "random gc links instagram", "random gc instagram join link",
      "random gc link in bio", "how to join random gc on instagram", "how to join gc in instagram",
      "how to join gcs on instagram", "how to join gc in instagram using link", "instagram groups to join",
      "instagram groups to join link", "instagram groups list", "instagram groups to join friends",
      "instagram groups names", "instagram group name stylish", "random group chat instagram",
      "random gc name", "random gc stylish name", "random gc dp", "random gc pfp",
    ],
    intro: [
      "Looking for a random Instagram group to chat in? Here you'll find active Instagram group chats (GC) by category — philosophy and deep talks, memes, study and board-exam prep, gaming, anime, music, college and Hindi/Hinglish chats.",
      "Tap Join to open the group's Instagram invite. Groups are ranked by votes, so the best, most active GCs rise to the top, and groups that fill up or break are marked or removed.",
    ],
    faqs: [
      {
        q: "How do I join random Instagram groups?",
        a: "Browse the list, pick a category you like and tap Join. Instagram opens the group's invite link — tap Join in the Instagram app. You need an Instagram account, and the group must still have free spots.",
      },
      {
        q: "Random insta GC kaise join karein?",
        a: "Is page par kisi bhi category ka group chuno aur Join dabao. Instagram ka invite khulega, wahan se join kar lo. Agar group full hai ya link kaam nahi kar raha, ⋮ menu se report kar do.",
      },
      {
        q: "How to join GC in Instagram using a link?",
        a: "Tap Join on a group here, or open any ig.me/j/… or instagram.com/direct/join/… link on your phone. The Instagram app opens the group invite — tap Join. If it says the group is full or the link is invalid, pick another group.",
      },
      {
        q: "What is random GC in Instagram, and where is the random gc link in bio?",
        a: "A random GC in Instagram is an Instagram group chat with people you don't know. Creators often put the invite in their bio or story; here you get them all in one list, grouped by category, so you can skip the bio hunting.",
      },
      {
        q: "Are random Instagram group chats safe?",
        a: "We AI-check listings, but you're still talking to strangers: don't share personal details, photos or money, and leave any group that makes you uncomfortable. You can report a group from the ⋮ menu.",
      },
      {
        q: "How do I add my Instagram group chat here?",
        a: "Create an invite link for your group in Instagram, then tap Add group, choose Instagram, paste the link and add a short description. It goes live after a quick AI review.",
      },
    ] satisfies Faq[],
  },
  telegram: {
    h1: "Random Telegram groups & Telegram group links",
    title: "Random Telegram Groups & Telegram Group Links — Join Group Chats",
    description:
      "Join random Telegram groups and find Telegram group links: chat, tech, study, movies, jobs, Hindi and more. Free random gc links, AI-checked, dead links removed daily.",
    keywords: [
      "telegram group links", "random telegram groups", "telegram group chats", "telegram groups to join",
      "join telegram groups", "telegram channel links", "telegram group link hindi", "study telegram groups",
      "tech telegram groups", "movies telegram groups",
      "random gc telegram", "random gc link telegram", "random gc join telegram", "random gc join telegram group",
      "random gc links telegram", "how to join gc in telegram", "random group chat telegram",
    ],
    intro: [
      "Browse Telegram groups and channels by topic — casual chat, tech and coding, study and exam prep, jobs, movies and series, memes, music, gaming and Hindi communities. Each listing has a working t.me invite link you can open with one tap.",
      "We check Telegram links every day and take down expired or invalid invites, and the member count is shown where Telegram makes it public, so you can pick active groups.",
    ],
    faqs: [
      {
        q: "How do I join a Telegram group from a link?",
        a: "Tap Join on any group — the t.me invite opens in Telegram. Tap “Join Group” (or “Join Channel”). You need the Telegram app or Telegram Web logged in.",
      },
      {
        q: "Telegram group link kahan milenge?",
        a: "Isi page par category ke hisaab se Telegram group links milte hain — study, tech, movies, jobs, Hindi aur bahut kuch. Join dabao aur seedha Telegram mein khul jayega.",
      },
      {
        q: "Random GC link Telegram — how to join a Telegram group?",
        a: "Pick a category on this page, tap Join, and the t.me link opens in Telegram. Tap “Join Group”. Random gc join Telegram works the same for groups and channels.",
      },
      {
        q: "Are Telegram groups safe? What about crypto and “signals” groups?",
        a: "Be careful with any group promising guaranteed profits, free money or investment tips — these are common scams. Never share OTPs, passwords or payment details, and report suspicious groups.",
      },
      {
        q: "How do I add my Telegram group?",
        a: "Copy your group's invite link (t.me/+… or t.me/yourname), tap Add group, choose Telegram and paste it. Links that Telegram reports as invalid are rejected.",
      },
    ] satisfies Faq[],
  },
  discord: {
    h1: "Random Discord servers & Discord invite links",
    title: "Random Discord Servers & Invite Links — Join Discord Group Chats",
    description:
      "Join random Discord servers with free invite links: gaming, anime, coding, study, art, roleplay and Hindi communities. AI-checked, expired invites removed daily.",
    keywords: [
      "discord server links", "random discord servers", "discord invite links", "discord servers to join",
      "join discord servers", "gaming discord servers", "anime discord servers", "hindi discord servers",
      "random gc discord", "random gc link discord", "random discord gc to join", "how to join gc on discord",
      "random group chat discord",
    ],
    intro: [
      "Find Discord servers for gaming, anime, coding and dev, art and design, study, music, roleplay and chill hangouts. Every listing has a discord.gg invite you can open with one tap.",
      "Expired invites are removed automatically — we verify Discord invites daily and show the server's member count, so you can jump into servers that are alive.",
    ],
    faqs: [
      {
        q: "How do I join a Discord server with an invite link?",
        a: "Tap Join on any server — the discord.gg invite opens in Discord. Tap “Accept Invite”. You need a free Discord account.",
      },
      {
        q: "Discord server link kaise milega?",
        a: "Is page par category ke hisaab se Discord servers ke invite links hain — gaming, anime, coding, Hindi aur aur bhi. Join dabao, Discord khulega, Accept Invite kar do.",
      },
      {
        q: "Random GC Discord — how to join a random discord gc?",
        a: "Open the Discord tab, choose a category (gaming, anime, coding, chill…), and tap Join. Discord opens the invite — press “Accept Invite”. You need a free Discord account.",
      },
      {
        q: "Are public Discord servers safe?",
        a: "Most are fine, but never click unknown links in DMs, never share your token or password, and be careful with “free Nitro” offers. Report a server if something looks wrong.",
      },
      {
        q: "How do I add my Discord server?",
        a: "Create a permanent invite link (set it to never expire) in your server, then tap Add group, choose Discord and paste it.",
      },
    ] satisfies Faq[],
  },
};

export function categoryIntro(platformLabel: string, categoryName: string): string {
  return `Browse ${categoryName.toLowerCase()} ${platformLabel} groups. These ${categoryName.toLowerCase()} ${platformLabel} group chats are submitted by their admins, checked by AI and ranked by votes — tap Join to open the invite link. Can't find the right one? Add your own ${categoryName.toLowerCase()} group in a minute.`;
}

/**
 * Search results, shuffle, re-sorted lists and page 2+ are near-duplicates of the main list.
 * They stay crawlable (links on them are followed) but must not be indexed.
 */
export function isFilteredView(sp: { search?: string; shuffle?: string; page?: string; sort?: string }): boolean {
  return !!(sp.search || sp.shuffle || sp.sort || (sp.page && Number(sp.page) > 1));
}

export const NOINDEX_FOLLOW = { robots: { index: false, follow: true } } as const;

/** Visible "popular searches" links (real searches people type). Each points to the page that actually answers it. */
const RELATED_SEARCHES_ALL: Record<"home" | Platform, RelatedSearch[]> = {
  home: [
    { label: "random gc", href: "/" },
    { label: "random gc meaning", href: "/faq" },
    { label: "what is random gc in instagram", href: "/faq" },
    { label: "random gc instagram", href: "/instagram" },
    { label: "random gc telegram", href: "/telegram" },
    { label: "random gc discord", href: "/discord" },
    { label: "random gc links instagram", href: "/instagram" },
    { label: "random gc link telegram", href: "/telegram" },
    { label: "random gc link discord", href: "/discord" },
    { label: "random gc join links", href: "/" },
    { label: "random group chat online", href: "/" },
    { label: "instagram groups to join", href: "/instagram" },
    { label: "instagram groups list", href: "/instagram" },
    { label: "how to join gc in instagram", href: "/instagram" },
    { label: "how to join gc in telegram", href: "/telegram" },
    { label: "how to join gc on discord", href: "/discord" },
  ],
  instagram: [
    { label: "random gc instagram", href: "/instagram" },
    { label: "random gc join instagram", href: "/instagram" },
    { label: "random gc links instagram", href: "/instagram" },
    { label: "random gc instagram join link", href: "/instagram" },
    { label: "random gc link in bio", href: "/instagram" },
    { label: "how to join random gc on instagram", href: "/instagram" },
    { label: "how to join gc in instagram using link", href: "/instagram" },
    { label: "instagram groups to join", href: "/instagram" },
    { label: "instagram groups to join link", href: "/instagram" },
    { label: "instagram groups to join friends", href: "/instagram" },
    { label: "instagram groups list", href: "/instagram" },
    { label: "instagram groups names", href: "/instagram" },
    { label: "instagram group name stylish", href: "/instagram" },
    { label: "random group chat instagram", href: "/instagram" },
  ],
  telegram: [
    { label: "random gc telegram", href: "/telegram" },
    { label: "random gc link telegram", href: "/telegram" },
    { label: "random gc join telegram", href: "/telegram" },
    { label: "random gc join telegram group", href: "/telegram" },
    { label: "random gc links telegram", href: "/telegram" },
    { label: "how to join gc in telegram", href: "/telegram" },
    { label: "random group chat telegram", href: "/telegram" },
  ],
  discord: [
    { label: "random gc discord", href: "/discord" },
    { label: "random gc link discord", href: "/discord" },
    { label: "random discord gc to join", href: "/discord" },
    { label: "how to join gc on discord", href: "/discord" },
    { label: "random group chat discord", href: "/discord" },
  ],
};

/** While Discord is hidden, no "popular searches" link may point at the (404) /discord page. */
export const RELATED_SEARCHES: Record<"home" | Platform, RelatedSearch[]> = DISCORD_ENABLED
  ? RELATED_SEARCHES_ALL
  : { ...RELATED_SEARCHES_ALL, home: RELATED_SEARCHES_ALL.home.filter((r) => r.href !== "/discord") };

/** Metadata + copy for the /slangs page. */
export const SLANGS_SEO = {
  title: "GC Slang Dictionary — Gen Z, Hinglish & Group Chat Slangs Meaning",
  description:
    "Random GC aur Gen Z slangs ka meaning: cooked, aura, rizz, SYBAU, NGL, kat gaya, jugaad aur 180+ terms — kab use karein aur kaunse words risky hain, Instagram/Telegram/Discord GC ke liye.",
  keywords: [
    "gc slangs", "random gc slangs", "gen z slang meaning", "gc slang dictionary", "hinglish slang meaning",
    "sybau meaning", "pmo meaning", "cooked meaning", "aura farming meaning", "6-7 meaning", "ngl meaning",
    "instagram gc slang", "telegram gc slang", "group chat slang", "desi slang meaning",
  ],
} as const;
