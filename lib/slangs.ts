/**
 * Data for the /slangs (GC Slang Dictionary) page.
 * Plain data only — no React — so it can be used by the server page (JSON-LD) and the client explorer.
 * Language: Hinglish for explanations (matches the site audience), English for the terms themselves.
 */

export type SlangTone = "Safe" | "Banter" | "Caution";

export type SlangCategoryId = "viral" | "reactions" | "acronyms" | "dating" | "ops" | "desi";

export interface SlangCategory {
  id: SlangCategoryId;
  label: string;
  emoji: string;
  blurb: string;
}

export interface Slang {
  term: string;
  meaning: string;
  /** kab aur kaise use karein (real GC context) */
  use: string;
  /** short GC-style example line */
  example: string;
  tone: SlangTone;
  category: SlangCategoryId;
  /** safety / etiquette note — always present for Caution terms */
  note?: string;
  /** extra words people search for (spellings, variants) */
  aka?: string[];
}

export const SLANG_CATEGORIES: SlangCategory[] = [
  { id: "viral", label: "Viral & Gen Z", emoji: "🔥", blurb: "2025–26 ke brainrot, meme aur viral words." },
  { id: "reactions", label: "Reactions & Praise", emoji: "💬", blurb: "Roz ki GC vocabulary: tareef, roast aur reactions." },
  { id: "acronyms", label: "Chat Acronyms", emoji: "⌨️", blurb: "Tez chat ke short forms — NGL, IKR, ICYMI…" },
  { id: "dating", label: "Dating & Drama", emoji: "💔", blurb: "Talking stage, ghosting aur GC drama ke words." },
  { id: "ops", label: "GC & Gaming Ops", emoji: "🛡️", blurb: "Mod commands, gaming lingo aur scam alerts." },
  { id: "desi", label: "Desi Hinglish", emoji: "🇮🇳", blurb: "Yaar, jugaad, mast — Indian GC ki asli language." },
];

export const TONE_INFO: Record<SlangTone, { label: string; hint: string }> = {
  Safe: { label: "Safe", hint: "Public GC me bina tension ke use kar sakte ho." },
  Banter: { label: "Banter", hint: "Dosti/teasing wala — close friends ke beech theek, strangers par soch kar." },
  Caution: { label: "Caution", hint: "Vulgar, insulting ya risky ho sakta hai — random GC me avoid karo." },
};

type Row = [term: string, meaning: string, use: string, example: string, tone: SlangTone, note?: string, aka?: string[]];

function make(category: SlangCategoryId, rows: Row[]): Slang[] {
  return rows.map(([term, meaning, use, example, tone, note, aka]) => ({ term, meaning, use, example, tone, category, note, aka }));
}

const VIRAL = make("viral", [
  ["6-7", "Bina fixed matlab wala absurd viral reaction/joke.", "Jab serious sawaal pe random funny deflection dena ho.", "“Exam kaisa gaya?” — “6-7.”", "Safe", undefined, ["six seven", "67"]],
  ["Aura / Aura Points", "Kisi ki perceived coolness, confidence ya charisma.", "Jab koi impressive kaam kare ya cool presence dikhaye.", "“Group me sabko bachaya, +100 aura.”", "Safe"],
  ["Aura Farming", "Jaan-boojh kar effortless/mysterious cool dikhna.", "Jab koi calculated aesthetic post ya dramatic silence drop kare.", "“Itni der baad ek photo daal ke aura farming?”", "Banter"],
  ["Cooked", "Musibat me phans gaya / bachne ke chance kam.", "Exam, deadline ya argument harne par (aksar self-joke).", "“Kal exam hai, kuch padha nahi — I’m cooked.”", "Safe"],
  ["Let Him Cook", "Kisi ko apna kaam/idea poora karne do.", "Jab koi GC me plan ya meme bana raha ho.", "“Wait, let him cook.”", "Safe"],
  ["Crash Out", "Achanak gussa ya impulsive emotional outburst.", "Chhoti frustration par dramatic humor ke liye.", "“Order cancel ho gaya, about to crash out.”", "Safe", undefined, ["crashout"]],
  ["Locked In", "Poori tarah focused aur determined.", "Padhai, gaming ya goal shuru karne se pehle.", "“Exams next week — locked in.”", "Safe", undefined, ["lock in"]],
  ["Unc", "“Uncle” ka short form — out-of-touch lagne wala.", "Jab koi naya trend na samjhe.", "“Usne 6-7 ka matlab pucha, sab bole unc.”", "Banter"],
  ["Mog / Mogging", "Looks ya presence me sabko outshine kar dena.", "Group photo/video me kisi ke standout dikhne par.", "“Usne poore group ko mog kar diya.”", "Banter", undefined, ["mogged"]],
  ["Chopped", "Unattractive ya rough dikhna.", "Sirf self-joke me. Kisi aur par bolna insulting hai.", "“Khud baal kaate, ab chopped lag raha.”", "Caution", "Anjaan logon par mat bolo — seedha insult maana jaata hai."],
  ["Choppelganger", "“Chopped” + “doppelganger” — unflattering lookalike.", "Blunt roast comparisons me.", "“Ye toh uska choppelganger hai.”", "Caution", "Roast hai; random GC me kisi ki shakl par comment karne se bacho."],
  ["Glazing", "Zaroorat se zyada tareef / chamchagiri.", "Jab koi ek hi player/actor/dost ko nonstop hype kare.", "“Stop glazing, bhai.”", "Banter", undefined, ["glaze"]],
  ["TS", "“This sh*t” — complaint ya irritation emphasize karne ke liye.", "Frustration me, aksar PMO ke saath.", "“TS so annoying.”", "Caution", "Profane acronym — public/mixed GC me avoid karo."],
  ["PMO", "Do matlab: (1) “p*sses me off”, (2) “put me on” (recommendation).", "Context dekh ke use karo: gussa vs gaana/show maangna.", "“TS PMO” (gussa) / “PMO to good music” (recommend karo).", "Caution", "Dual meaning hai — galat context me galat samjha ja sakta hai."],
  ["ICL", "“I can’t lie” — honest opinion se pehle.", "Seedhi baat bolne se pehle.", "“ICL ye movie mid thi.”", "Safe"],
  ["SYBAU", "Vulgar acronym (“shut your b*tch a** up”). Memes me kabhi mazaak se kuch aur bataya jaata hai.", "Sirf bohot close friends ki teasing me; random GC ya argument me bilkul nahi.", "—", "Caution", "High risk: strangers par bolne se warn/mute/ban mil sakta hai. Meme ke “cute meaning” wale prank pe bharosa mat karo."],
  ["SYFM", "Vulgar confrontational acronym (“shut your f*cking mouth”).", "Random GC me use mat karo.", "—", "Caution", "High risk: turant mute/ban trigger kar sakta hai."],
  ["Brainrot", "Low-effort internet slop ya usko lagatar dekhne ka asar.", "Jab GC me senseless memes aur stacked acronyms spam ho rahe hon.", "“Aaj ka GC pura brainrot hai.”", "Safe", undefined, ["brain rot"]],
  ["Skibidi", "Viral absurdist series se aaya mood-dependent word.", "Ironic memes aur playful reactions me.", "“Skibidi mood aaj.”", "Safe"],
  ["Mewing", "Jawline exercise meme; chup rehne ka funny bahana.", "Jab sawaal ka jawab nahi dena.", "“Main bas mewing kar raha hoon.”", "Safe"],
  ["Doommaxxing", "Pessimism ko apni identity/mood bana lena.", "Jab dost har baat pe negativity phailaye.", "“Tu toh doommaxxing kar raha hai.”", "Banter"],
  ["LARPing", "Fake/performative hona ya roleplay karna.", "Fake flex karne walon ko call out karne me.", "“Gym ki photo, par kabhi gaya nahi — larping.”", "Banter", undefined, ["larper", "larpers"]],
  ["Polyester", "Inauthentic, nakli ya cheap quality ka.", "Jab koi creator/member bilkul scripted lage.", "“Ye content polyester hai.”", "Banter"],
  ["Huzz / Chuzz", "Derogatory slang for girls (Chuzz = “chopped” version).", "Memes me dikhte hain par public GC me avoid karo.", "—", "Caution", "Offensive/derogatory — kisi ke liye use mat karo."],
  ["Fine Shyte", "“Fine as sh*t” — bahut attractive.", "Close dost ke crush/celebrity pe react karne ko.", "“She’s fine shyte fr.”", "Caution", "Informal aur flirt-adjacent — mixed GC me avoid karo."],
  ["404 Coded", "Bilkul confused / lost.", "Jab koi basic context ya joke na samjhe.", "“Mera toh dimaag 404 coded.”", "Safe"],
  ["Doomscrolling", "Negative/distressing content lagatar scroll karna.", "Der raat depressing reels dekhne ki baat par.", "“3 baje tak doomscrolling.”", "Safe"],
  ["Touch Grass", "Phone se bahar nikal ke real world dekho.", "Jab koi online argument ko had se zyada serious le.", "“Bro needs to touch grass.”", "Banter"],
]);

const REACTIONS = make("reactions", [
  ["No Cap / Cap", "Cap = jhooth; No cap = bilkul sach.", "Sach bolne ya jhooth pakadne ke liye.", "“Biryani amazing thi, no cap.”", "Safe"],
  ["Rizz", "Charm ya flirting game.", "Jab koi smooth baat karke impress kare.", "“Iska rizz alag level hai.”", "Safe"],
  ["Delulu", "Delusional — apni pasand ki unrealistic story maanna.", "Mazaak me jab dost bina effort ke top karne ki umeed kare.", "“Crush reply karega? Delulu.”", "Safe"],
  ["Ate", "Kaam/outfit/performance flawless nikaalna (“ate and left no crumbs”).", "Selfie, dance reel ya savage comeback par tareef.", "“Tune toh ate kar diya.”", "Safe"],
  ["Slay", "Kuch confidence ke saath bahut accha karna.", "Outfit, presentation ya achievement hype karne ko.", "“Presentation slay!”", "Safe"],
  ["Based", "Logon ki parwah kiye bina apni baat pe tika rehna.", "Bold, unapologetic stand par.", "“Wo bohot based hai.”", "Safe"],
  ["Mid", "Average, kuch khaas nahi.", "Movie/gaana/hype ko average batane ko.", "“Movie mid thi.”", "Safe"],
  ["Bet", "“Okay”, “done”, “watch me”.", "Plan confirm karne ke liye.", "“Chai?” — “Bet.”", "Safe"],
  ["Sus", "Suspicious / shady.", "Jab koi ajeeb excuse de.", "“Ye toh sus hai.”", "Safe"],
  ["GOAT", "Greatest Of All Time.", "Favorite player/dost ki tareef me.", "“Messi GOAT.”", "Safe", undefined, ["goated"]],
  ["W / L", "W = win, L = loss.", "Quick reaction dene ke liye.", "“Big W.” / “Huge L.”", "Safe", undefined, ["dubs"]],
  ["Deadass", "Bilkul seriously, bina mazaak.", "Baat par 100% seriousness dikhane ko.", "“Deadass thak gaya.”", "Banter"],
  ["Dead / 💀", "Itni hasi ki handle na ho.", "Top-tier meme par react karte waqt.", "“💀💀 ye kya tha”", "Safe", undefined, ["i'm dead"]],
  ["Simp", "Crush ke liye had se zyada effort/kharcha.", "Dost ko teasing me.", "“Itna simp mat ban.”", "Banter"],
  ["NPC", "Robotic, bina apni soch ke behave karne wala.", "Generic replies ya trend follow karne wale par.", "“Sabki ek jaisi reply — NPC energy.”", "Banter"],
  ["Ratio", "Reply ko original se zyada likes/reactions mil jaana.", "Counter-roast popular ho jaye tab.", "“Ratio!”", "Banter", undefined, ["ratioed"]],
  ["Ick", "Kisi ki harkat se achanak attraction khatam.", "Dating stories share karte waqt.", "“Muh khol ke chabana — instant ick.”", "Safe"],
  ["Bussin'", "Bahut tasty/amazing (khana).", "Food pics par react karne ko.", "“Ye biryani bussin’.”", "Safe", undefined, ["bussin"]],
  ["Drip", "Cool outfit/swag.", "Kapde ya sneakers ki tareef me.", "“Aaj ka drip 🔥”", "Safe", undefined, ["dripped out"]],
  ["Boujee", "Fancy / high-class (thoda pretentious).", "Mehenge rooftop dinner type baat par.", "“Kitna boujee plan hai.”", "Safe", undefined, ["bougie"]],
  ["Cheugy", "Purana ya out-of-trend.", "Try-hard ya outdated trends call out karne ko.", "“Ye aesthetic ab cheugy hai.”", "Banter"],
  ["Demure", "Modest/polite, jo ironic trend ban gaya.", "Neat outfit ya polite behaviour par playfully.", "“Very demure, very mindful.”", "Safe"],
  ["Zesty", "Bold, dramatic, flamboyant.", "Flashy outfit ya dramatic reaction par.", "“Aaj bohot zesty ho.”", "Banter"],
  ["Salty", "Bitter, chidha hua.", "Haar ya roast ke baad bura maan jaane par.", "“Why you so salty?”", "Safe"],
  ["Yeet", "Zor se phenkna / excitement ka sound.", "Mazaak me kuch phenkne ya excitement me.", "“Bag yeet kar diya.”", "Safe"],
  ["Sheesh", "Impressive cheez par amazed hype.", "Koi skill/entry dikhaye tab.", "“Sheeeesh!”", "Safe"],
  ["Period / Periodt", "Baat ke end me final emphasis.", "Apni baat lock karne ya hype karne ko.", "“Tu best hai. Periodt.”", "Safe"],
  ["Vibe / Vibe Check", "Mahol/energy; kisi ka mood check karna.", "Jab GC thanda ho ya mood poochna ho.", "“Vibe check — sab theek?”", "Safe"],
  ["It's Giving…", "Kisi cheez se khaas vibe aana.", "Outfit/mood compare karne ko.", "“Ye outfit giving boss energy.”", "Safe"],
  ["Understood the Assignment", "Jo chahiye tha bilkul wahi top quality me diya.", "Presentation/look/task poora karne par.", "“Tumne assignment samajh li!”", "Safe"],
  ["Main Character Energy", "Aise chalna jaise life ke hero ho.", "Confident mood me ghoomne par.", "“Headphones lagake — main character energy.”", "Safe"],
  ["Living Rent-Free", "Koi baat dimaag se nikalti hi nahi.", "Meme/dialogue baar-baar yaad aaye.", "“Wo joke rent-free chal raha hai.”", "Safe"],
  ["Hits Different", "Normal se zyada behtar feel.", "Khaas mood/mausam me.", "“Garmi me cold coffee hits different.”", "Safe"],
  ["Caught in 4K", "Pakke saboot ke saath pakda jaana.", "Jhooth bolne par screenshot bhej do.", "“Caught in 4K 📸”", "Safe"],
  ["Standing on Business", "Apni baat/conviction par mazbooti se khade rehna.", "Koi apna stand poora nibhaye.", "“Standing on business, respect.”", "Safe"],
  ["Clock It / Clocked", "Kisi ko call out karna aur uspar agree karna.", "Hidden/rude harkat pakadne par.", "“Right, clock it.”", "Banter"],
  ["Shook", "Bahut surprised/shocked.", "Plot twist ya unexpected news par.", "“I’m shook.”", "Safe"],
  ["Yikes / Big Yikes", "Awkward ya cringe par reaction.", "Bahut awkward flirt/joke par.", "“Big yikes.”", "Banter"],
  ["Flex", "Paisa, style ya achievement show-off.", "Naya phone/sneakers dikhane par.", "“Stop flexing 😭”", "Safe"],
  ["Fire / Gas / Dank", "Bahut excellent.", "Music, food, meme ki tareef me.", "“Ye gaana fire hai.”", "Safe"],
  ["Lit", "Mazedaar/high-energy party ya event.", "Party ya raat ke GC session par.", "“Raat lit thi.”", "Safe", undefined, ["turnt"]],
  ["Lowkey / Highkey", "Lowkey = thoda/chupke; Highkey = khullam-khulla.", "Apni pasand ya confession batane me.", "“Lowkey ye gaana pasand hai.”", "Safe"],
  ["Serving", "Style/looks deliver karna.", "Selfie ya outfit pic par praise.", "“Serving looks!”", "Safe"],
  ["Mood", "Aisi feeling jisse turant relate karo.", "Relatable meme par react karne ko.", "“Big mood.”", "Safe"],
  ["Era", "Life ka current phase.", "Apna current mindset batane ko.", "“I’m in my healing era.”", "Safe"],
  ["Glow Up", "Look/lifestyle me bada positive badlav.", "Purani vs nayi photo dekh ke.", "“Kya glow up hai!”", "Safe"],
  ["Sending Me", "Itna hasana ki control chala jaye.", "Behad funny clip par.", "“Ye reel sending me.”", "Safe"],
  ["Pick-Me", "Attention ke liye doosron ko neeche dikhana.", "Fake validation-seeking behavior call out karne ko.", "“Pick-me energy.”", "Banter"],
  ["Karen", "Chhoti baat par entitled/demanding behave karna.", "Minor issue par faltu scene par.", "“Karen mat ban.”", "Banter"],
  ["X to Doubt", "Kisi claim par gentle skepticism.", "Jab baat par yakeen na ho.", "“Pehle pahunchunga? X to doubt.”", "Safe"],
  ["Stan", "Kisi artist/celebrity ka deeply devoted fan.", "Favorite singer/show ko support karte waqt.", "“Main toh us singer ko stan karta hoon.”", "Safe"],
  ["Doing the Most", "Zaroorat se zyada over-the-top.", "Chhoti baat ko dramatic bana dene par.", "“Tu bohot doing the most hai.”", "Banter"],
  ["Take Several Seats", "Irritating insaan ko chup hone/peeche hatne ko bolna.", "Bina wajah bakwas kare tab (sass).", "“Take several seats.”", "Banter"],
  ["Shade", "Subtle, indirect disrespect.", "Meethe shabdon me taana maarne par.", "“She threw shade.”", "Safe"],
  ["Tea / Spill the Tea", "Gossip; spill the tea = gossip batana.", "GC me naya kissa shuru hone se pehle.", "“Spill the tea!”", "Safe"],
  ["Basic", "Bilkul unoriginal/common.", "Predictable pasand ko tease karne ko.", "“Ye choice kaafi basic hai.”", "Banter"],
  ["Janky", "Low-quality, toota-phoota, unreliable.", "Slow Wi-Fi ya buggy app ke liye.", "“App janky ho gaya.”", "Safe"],
  ["Opp", "“Opponent” — rival.", "Competitive games ya mazaak me.", "“Opp ne jeet liya.”", "Banter"],
  ["Gucci", "Good, cool, sab badhiya.", "“Haal-chaal?” ka casual jawab.", "“All gucci, bro.”", "Safe"],
  ["Chronically Online", "Internet pe zaroorat se zyada waqt bitane wala.", "Obscure meme turant pehchan le tab.", "“Tu chronically online hai.”", "Banter"],
  ["Bop", "Behad accha gaana.", "GC me naya track share karte waqt.", "“Ye ek bop hai.”", "Safe"],
  ["Hypebeast", "Status ke liye mehenge trendy items kharidne wala.", "Sneaker/streetwear flex karne wale dost ko.", "“Hypebeast ban gaya.”", "Banter"],
  ["In My Feelings", "Emotional — love, sadness ya nostalgia se.", "Emotional movie/purana gaana sunke.", "“Purana gaana sun ke in my feelings.”", "Safe"],
  ["Let's Get This Bread", "Mehnat karke kamai/success hasil karna.", "Subah hustle shuru karne se pehle.", "“Chalo, let’s get this bread.”", "Safe"],
  ["Boomer", "Purani soch ya purane memes wala.", "Out-of-date meme ya criticism par.", "“Ye toh boomer meme hai.”", "Banter", undefined, ["neoboomer"]],
  ["Gyatt", "“Goddamn” ka short form — figure par reaction.", "Twitch/meme slang me.", "—", "Caution", "Objectifying lag sakta hai — mixed GC me use mat karo."],
  ["Snack", "Dekhne me attractive person.", "Close dost ki selfie par informal compliment.", "“Aaj toh snack lag raha hai.”", "Caution", "Flirt-adjacent — public GC me soch ke."],
  ["Baddie", "Confident aur attractive dikhne wala/wali.", "Kisi ki confidence aur looks hype karne ko.", "“Baddie energy!”", "Safe"],
  ["E-girl / E-boy", "Internet-based emo/goth/punk fashion style.", "Alternative dark aesthetic describe karne ko.", "“E-boy fit.”", "Safe"],
]);

const ACRONYMS = make("acronyms", [
  ["FR", "For real — sach me.", "Agreement ya sachai confirm karne ko.", "“Fr bro.”", "Safe"],
  ["NGL", "Not gonna lie — sach kahoon toh.", "Candid opinion se pehle.", "“NGL, I’m impressed.”", "Safe"],
  ["ISTG", "I swear to god.", "Strong emphasis ya frustration.", "“ISTG ye wifi.”", "Safe"],
  ["BFFR / BSFR", "Be (so) f*ing for real — kya bakwas?", "Unbelievable baat par.", "“BFFR 😭”", "Caution", "Mild profanity — formal chat me nahi."],
  ["IJBOL", "I just burst out laughing.", "LMAO ka modern version.", "“IJBOL ye dekh.”", "Safe"],
  ["IYKYK", "If you know, you know.", "Inside joke ya community reference par.", "“Wo wala meme — IYKYK.”", "Safe"],
  ["ATP", "At this point.", "Thakan ya situation summarize karne ko.", "“ATP chhod do.”", "Safe"],
  ["AF", "“As f*” — intensifier.", "Casual chat me.", "“Tired AF.”", "Caution", "Crude — formal ya office chat me nahi."],
  ["SMH / SMDH", "Shaking my (damn) head.", "Disbelief/disappointment ke liye.", "“Don’t be rude, SMH.”", "Safe"],
  ["TBH", "To be honest.", "Seedha opinion rakhne ko.", "“TBH skip kar do.”", "Safe"],
  ["IMO / IMHO", "In my (humble) opinion.", "Politely apni preference batane ko.", "“IMO pehla option better.”", "Safe"],
  ["RN", "Right now.", "Availability batane ko.", "“Can’t talk RN.”", "Safe"],
  ["WYD / WBU / HBU", "What you doing? / What about you? / How about you?", "Casual baat shuru karne ya wapas poochne ko.", "“WYD? WBU?”", "Safe"],
  ["HMU", "Hit me up.", "“Mujhe message karna.”", "“HMU jab free ho.”", "Safe"],
  ["LMK", "Let me know.", "Confirmation/update maangne ko.", "“LMK kal ka plan.”", "Safe"],
  ["NVM", "Never mind.", "Topic drop karne ya problem solve hone par.", "“NVM mil gaya.”", "Safe"],
  ["IKR", "I know, right?", "Turant agree karne ko.", "“IKR!”", "Safe"],
  ["IDK / IDC / IDGAF", "I don’t know / I don’t care / (strong) don’t care.", "IDK normal; IDC blunt; IDGAF rude.", "“IDK, tu bata.”", "Caution", "IDC blunt lagta hai, IDGAF rude — in dono se bacho."],
  ["BRB / AFK / GTG / TTYL", "Be right back / Away from keyboard / Got to go / Talk to you later.", "Chat ya game se thodi der ke liye jaate waqt.", "“BRB 5 min.”", "Safe"],
  ["TL;DR", "Too long; didn’t read — short summary.", "Lamba text summarize karne ko.", "“TL;DR: kal 5 baje.”", "Safe"],
  ["POV", "Point of View.", "Relatable scenario/meme caption setup karne ko.", "“POV: exam se ek raat pehle.”", "Safe"],
  ["TFW / MFW", "That feeling when / My face when.", "Relatable situation describe karne ko.", "“TFW wifi chala jaye.”", "Safe"],
  ["FOMO / JOMO", "Fear / Joy of missing out.", "Party miss hone ki tension (FOMO) ya ghar pe sukoon (JOMO).", "“Aaj JOMO mode.”", "Safe"],
  ["K", "Cold ya uninterested “okay”.", "Jab naraz ho ya interest na ho — par rude lag sakta hai.", "“Maine dil se likha, usne bas ‘K’ bola.”", "Banter", "Chat me ‘K’ bhejna cold lagta hai."],
  ["Finna / Boutta", "“Fixing to” / “about to”.", "Agla kaam batane ko.", "“Boutta sleep.”", "Safe"],
  ["Say Less", "Samajh gaya, aur explain mat karo.", "Plan turant pasand aaye tab.", "“5 baje?” — “Say less.”", "Safe"],
  ["OOMF", "One of my followers/friends.", "Bina naam liye kisi mutual ka zikr.", "“Oomf ne aaj meme bheja.”", "Safe"],
  ["WYLL", "“What you look like” — photo maangna.", "Strangers ye puchke photo maangte hain.", "—", "Caution", "Privacy risk: random GC me kabhi apni photo mat bhejo."],
  ["IIRC / AFAIK / FWIW", "If I recall correctly / As far as I know / For what it’s worth.", "Debate me claim hedge karne ko.", "“IIRC kal holiday hai.”", "Safe"],
  ["ICYMI / WDYT / OTW", "In case you missed it / What do you think? / On the way.", "Link dobara share, rai maangne ya status dene ko.", "“ICYMI, naya link.”", "Safe"],
]);

const DATING = make("dating", [
  ["Ghosting", "Bina warning achanak contact band kar dena.", "Talking stage ya jobs me gayab ho jaane par.", "“Usne mujhe ghost kar diya.”", "Safe"],
  ["Left on Read", "Message padh ke bhi jawab na dena.", "Seen karke ignore karne ki baat par.", "“Left on read 😭”", "Safe"],
  ["Breadcrumbing", "Bina commitment thodi attention dekar interested rakhna.", "Mixed signals samjhane ko.", "“Ye toh breadcrumbing hai.”", "Safe"],
  ["Situationship", "Romantic connection jiska koi clear label na ho.", "Jab bina official label ke date jaisa ho.", "“Hum situationship me hain.”", "Safe"],
  ["Red Flag / Green Flag", "Warning sign vs positive sign.", "Kisi ki aadat judge karte waqt.", "“Plans cancel karna = red flag.”", "Safe"],
  ["Catfish", "Fake identity banake dhokha dena.", "GC me fake accounts ke baare me alert karne ko.", "“Careful, ye catfish lagta hai.”", "Safe", "Strangers ko photos/personal info mat do."],
  ["Ship", "Do logon ki jodi support karna.", "GC members ya characters ki jodi pasand aane par.", "“I totally ship them.”", "Safe"],
  ["Boo / Boo'd Up", "Partner / relationship me hona.", "Dost relationship me aake GC me kam dikhe tab.", "“Boo’d up hai ab.”", "Safe"],
  ["Soft-Blocking IRL", "Real life me bina confrontation ke avoid karna.", "Awkward ex/acquaintance se door rehne ko.", "“Soft-block kar diya.”", "Safe"],
  ["Gaslight", "Kisi ko apni hi yaaddasht/reality pe shaq karwana.", "Galti chhupane ke liye ulta aapko galat sabit karne par.", "“Mujhe gaslight mat karo.”", "Caution", "Serious word hai — halke me mat use karo."],
  ["Dragged / Cancelled", "Publicly roast ya boycott hona.", "Controversial statement ke baad backlash par.", "“Wo cancel ho gaya.”", "Banter"],
  ["Subtweet", "Bina tag kiye passive-aggressive call out.", "Indirect taane ko point out karne ko.", "“Ye pakka subtweet tha.”", "Banter"],
]);

const OPS = make("ops", [
  ["GC", "Group Chat.", "Instagram/Telegram/Discord ke group chat ke liye.", "“GC join kar le.”", "Safe"],
  ["DM", "Direct Message — 1-to-1 private.", "GC se hatke personal baat ke liye.", "“DM kar de.”", "Safe", "Strangers ke DM me personal details mat do."],
  ["Chat", "Poore group ko address karne ka playful word.", "Poore GC se opinion maangne ko.", "“Chat I’m confused.”", "Safe"],
  ["Finsta", "Fake Instagram — close friends ka alag account.", "Unfiltered stories/memes ke liye.", "“Finsta pe daala hai.”", "Safe"],
  ["Ping / @everyone / @here", "@ mention se notification bhejna.", "Urgent update ke liye.", "“@here 5 baje call.”", "Banter", "Bina wajah ping spam karne par warn mil sakta hai."],
  ["Lurker", "Chat roz padhta hai par khud message nahi karta.", "Silent members ko mazak me bulane ko.", "“Lurkers, kuch bolo!”", "Safe"],
  ["Slowmode", "Messages ke beech wait timer wali channel setting.", "Chat bahut fast ho ya spam rokna ho.", "“Slowmode on kar do.”", "Safe"],
  ["Raid", "Kai accounts ka milke spam flood karna.", "Coordinated spam attack report karne ko.", "“Raid ho gaya, mods ko bolo.”", "Caution", "Raid dikhe toh mods/admin ko turant report karo."],
  ["Timeout / Kick / Ban / Warn", "Escalation: warn → temporary mute (timeout) → remove (kick) → permanent removal (ban).", "Server rules todne par mods isi order me action lete hain.", "“Rules todne pe timeout mila.”", "Safe"],
  ["Thread / Forum", "Side conversation / topic-wise posts.", "Lambi discussion alag rakhne ko.", "“Thread me discuss karte hain.”", "Safe"],
  ["Mod / Mod Abuse", "Moderator; power ka galat use = mod abuse.", "Bina rule-violation ke mute/kick par complaint.", "“Ye mod abuse hai.”", "Banter"],
  ["Bump", "Post/listing ko wapas upar laana.", "Purane message ko visibility dene ko.", "“Bump!”", "Safe"],
  ["Spoiler", "Chhupa hua text/image jo click karne par khulta hai.", "Plot reveal chhupane ke liye.", "“Spoiler tag laga do.”", "Safe"],
  ["Role / Verification", "Permissions dene wala label / chat unlock karne ka step.", "Naye server me entry ke baad.", "“Verify karke role le lo.”", "Safe"],
  ["GG / EZ", "GG = good game; EZ = easy (taunt).", "Match ke baad respect (GG) ya chidane (EZ).", "“GG wp!”", "Banter", "EZ taunt maana jaata hai — dhyan se."],
  ["OP / Nerf / Buff", "Overpowered / kamzor banana / strong banana.", "Gaming stats ya real-life mazak me.", "“Coffee OP hai.”", "Safe"],
  ["Clutch / Grind", "Last-minute win / lagatar mehnat.", "Game ya exam prep ke liye.", "“Clutch jeet gaya.”", "Safe"],
  ["Noob / Respawn", "Naya/unskilled player / comeback.", "Beginners ko tease karne ya wapas active hone par.", "“Respawn ho gaya.”", "Banter"],
  ["Camping / Strat / 1v1 / Lag", "Chhupke jeetna / strategy / one-vs-one / slow network.", "Gaming GC calls ya voice chat me.", "“Lag ki wajah se haara.”", "Safe"],
  ["NSFW / SFW / NSFL", "Work/public ke liye unsafe / safe / mentally disturbing.", "Link ya meme bhejne se pehle warning dene ko.", "“NSFW hai, tag laga do.”", "Safe", "Minors wale GC me NSFW content mat bhejo."],
  ["Token Grabber / Phishing QR / Free Nitro", "Account hijack karne wali files, fake QR ya fake Nitro links (scams).", "Stranger ki file/code/QR/link se hamesha door raho.", "—", "Caution", "Scam alert: unknown file, QR ya ‘free Nitro’ link kabhi open mat karo. OTP/password kabhi share mat karo."],
]);

const DESI = make("desi", [
  ["Kya Scene Hai", "Kya plan hai / kya chal raha hai?", "GC me aate hi plan puchne ko.", "“Kya scene hai aaj raat ka?”", "Safe"],
  ["Yaar / Bhai / Boss", "Dost/filler word — pyaar, chidh ya respect dikhane ko.", "Roz ke Hinglish chat me.", "“Yaar, sun toh.”", "Safe"],
  ["Kat Gaya", "Dhokha mila ya bura nuksan hua.", "Plan fail ya jhooth pakde jaane par.", "“Mera toh kat gaya.”", "Banter"],
  ["Waat Lag Gayi", "Badi musibat me phans gaya.", "Jab halat kharab ho.", "“Waat lag gayi yaar.”", "Safe"],
  ["Dimaag Ki Dahi", "Lagatar chidh se dimaag kharab hona.", "Jab koi ek hi baat se pareshan kare.", "“Dimaag ki dahi mat kar.”", "Banter"],
  ["Khaali Peeli", "Bina kaaran, befaltu.", "Bina wajah behes karne par.", "“Khaali peeli time waste mat kar.”", "Safe"],
  ["Pakaau", "Bahut zyada boring.", "Boring movie/class/chat topic ke liye.", "“Bohot pakaau thi.”", "Safe"],
  ["Chep", "Clingy — peeche pad jaye, space na de.", "Baar-baar chipke ya unsolicited DMs bheje tab.", "“Chep ho raha hai.”", "Banter", "Blunt lagta hai — kisi ko seedha mat bolo."],
  ["Nalla", "Bina kuch kiye khali baitha rehne wala.", "Der raat online rehne wale dost ko tease karne ko.", "“Nalla kahin ka.”", "Banter"],
  ["Fattu", "Darpok.", "Close dost ko dare lene par chidhane ko.", "“Arre fattu!”", "Banter"],
  ["Faadu / Faad Diya", "Mind-blowing / kamaal kar diya.", "Song, dance, movie ya performance ki tareef me.", "“Last gaana faadu tha.”", "Safe"],
  ["Ghanta", "Kuch nahi / bakwas / bilkul disbelief.", "Kisi ke daave par yakeen na ho tab.", "“Main pehle pahunchunga” — “Ghanta!”", "Caution", "Rude maana jaata hai — elders aur strangers ke saamne bilkul nahi."],
  ["Faaltu", "Bekaar, nonsense.", "Time-waste kaam/baaton ke liye.", "“Faaltu baat mat kar.”", "Safe"],
  ["Mast / Jhakaas / Dhaasu", "Mast = great fun; Jhakaas = superb; Dhaasu = powerful hit.", "Party, chai, movie ya grand entry ki tareef me.", "“Kya jhakaas entry thi!”", "Safe"],
  ["Bindaas / Kadak", "Carefree-fearless / strong-sharp.", "Confident insaan ya strong chai ke liye.", "“Ekdum bindaas banda.”", "Safe"],
  ["Jugaad", "Kam resources me smart fix.", "Last-minute ticket/hack/assignment fix batate waqt.", "“Jugaad se ho gaya.”", "Safe"],
  ["Koi Na", "Baat nahi, chalta hai.", "Late aane ya chhoti galti par chill response.", "“Koi na, aaja.”", "Safe"],
  ["Kat Le", "Chupchap nikal lena.", "Boring jagah se nikalne ko.", "“Lecture lamba hai, chal kat lete hain.”", "Banter"],
  ["Aur Bata", "“Aur sunao” — baat start karne ka tarika.", "Shaant GC ko wapas start karne ko.", "“Aur bata, kya chal raha?”", "Safe"],
  ["Oye", "“Hey, suno!” — dhyan khinchne ko.", "GC me kisi dost ko achanak bulane ko.", "“Oye, idhar dekh.”", "Banter"],
  ["Pataka", "Ladki ki beauty ki tareef wala popular slang.", "Close friends ki informal baat me.", "—", "Caution", "Strangers par creepy/objectifying lagta hai — random GC me mat bolo."],
  ["Peti / Khoka", "Peti = 1 lakh; Khoka = 1 crore.", "Paiso/mehengi cheezon par casual-filmy baaton me.", "“Ek peti ka phone hai.”", "Banter"],
  ["Saala", "Frustration/annoyance ka casual filler (literal: brother-in-law).", "Sirf close friends ke beech daily banter me.", "—", "Caution", "Strangers aur elders ke saath avoid karo — gaali jaisa lag sakta hai."],
]);

export const SLANGS: Slang[] = [...VIRAL, ...REACTIONS, ...ACRONYMS, ...DATING, ...OPS, ...DESI];

/** Extra safety / etiquette rules shown on the page and in FAQ schema. */
export const SLANG_RULES: { q: string; a: string }[] = [
  {
    q: "Random GC me slang use karne se pehle kya dhyan rakhein?",
    a: "Context sab kuch hai. Jo word close friends ke beech teasing hota hai, wahi anjaan member par ya argument me seedha insult ban jaata hai. Pehle GC ka mahol dekho, phir bolo. Shak ho toh word mat use karo.",
  },
  {
    q: "SYBAU, TS, PMO, Chuzz jaise words random GC me kyun risky hain?",
    a: "Ye profane ya derogatory acronyms hain. Kuch memes inhe mazaak me ‘cute’ meaning bhi dete hain, par GC me log inka asli (vulgar) matlab samajhte hain. Bina context bolne par warn, timeout ya ban mil sakta hai.",
  },
  {
    q: "WYLL, free Nitro, token grabber ya QR scan ka scam kya hai?",
    a: "WYLL (“what you look like”) puchke strangers photo maangte hain — apni photo ya personal details random GC me mat do. Discord par free Nitro link, unknown file/code ya QR scan se account hijack ho sakta hai. Aise links kabhi open mat karo aur report karo.",
  },
  {
    q: "Kya formal chat ya interview me Gen Z slang use karna chahiye?",
    a: "Nahi. Job interview, academic writing, presentations aur senior ke emails me slang unprofessional maana jaata hai. Slang GC aur dosti ke liye rakho.",
  },
  {
    q: "Slang ka matlab alag-alag kyun milta hai?",
    a: "Digital slang tezi se badalta hai aur ek hi term ke alag communities me alag matlab ho sakte hain (jaise PMO). Is page ke meanings common usage par based hain; zaroori ho toh GC ke context se confirm karo.",
  },
];

export function slangAnchor(term: string): string {
  return term
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
