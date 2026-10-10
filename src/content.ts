/* ─────────────────────────────────────────────────────────
   ALVAREZ WEBWORKS — all site copy lives here.
   Voice: first person, plain language, warm, zero jargon.
   Written by design; edit freely — this file IS the site's words.
   ───────────────────────────────────────────────────────── */

export const SITE = {
  name: "Alvarez Webworks",
  owner: "Andrew",
  email: "andrew@alvarezwebworks.com",
  phone: "(989) 501-1800",
  phoneHref: "tel:+19895011800",
  city: "Frankenmuth",
  region: "Great Lakes Bay Region, Michigan",
  areaServed: [
    "Frankenmuth",
    "Saginaw",
    "Bay City",
    "Midland",
    "Birch Run",
    "Vassar",
  ],
  url: "https://alvarezwebworks.com",
  tagline: "Websites for small businesses, built by a real person.",
} as const;

export const HERO = {
  kicker: "Frankenmuth, Michigan",
  headline: "We make the web work for you.",
  sub: "Websites for small businesses — built, explained, and looked after by one person who answers the phone. (Hi. I'm Andrew.)",
  /* Rotating lines — continue the headline's sentence. Keep them short. */
  rotating: [
    "so you can get back to running the shop.",
    "so new customers can actually find you.",
    "so you never have to learn what “DNS” means.",
    "one honest website at a time.",
    "rain or shine. Mostly rain — it's Michigan.",
  ],
  ctaPrimary: "See honest pricing",
  ctaSecondary: "Call or text me",
} as const;

export const TRUST_ROW = [
  { label: "You talk to", value: "the builder, always" },
  { label: "Pricing", value: "published ranges — your written quote is final" },
  { label: "Reply time", value: "by the next business day" },
] as const;

/* ── Home page intro moment — one line, right under the hero ──
   Sets the register for everything that follows: plain, first
   person, no hype. */
export const HOME_INTRO =
  "I build one website at a time, by hand, for people I actually talk to — here's how that works." as const;

/* ── Home page work teaser — heading + blurb above the featured
   case study and concept build, plus the link to the full /work
   page. Copy only; the components live in sections.tsx. */
export const WORK_HOME = {
  title: "What have you actually built?",
  blurb:
    "One real client project, underway right now, plus a look at a concept build to show the range.",
  cta: "See the work",
} as const;

/* ── Home page — the rebuilt section copy ─────────────────────
   All the new homepage strings live here so the components stay
   free of hardcoded words. Voice is the same throughout: first
   person, plain, warm, no hype. These are ADDITIVE — the older
   HOME_INTRO / WORK_HOME above are still consumed elsewhere and
   left untouched. */
export const HOME = {
  /* Intro card — two short paragraphs, small body text, with the
     spot illustration of Andrew perched on the top-right corner. */
  intro: {
    paragraphs: [
      "I'm Andrew. Alvarez Webworks is just me — I design your website, I build it by hand, and I'm the person who answers when you call. No account managers, no ticket numbers, no handoffs.",
      "I work with small businesses around Frankenmuth and the Great Lakes Bay Region. One project at a time, explained in plain English, priced out loud. Here's how that looks.",
    ],
  },
  /* Statement band — big bare heading + the trust facts rendered
     as an evenly-spaced row, logo-wall rhythm (big value, tiny
     mono label). Values are short on purpose so the row reads
     clean; the fuller TRUST_ROW strings stay for other surfaces. */
  statement: {
    heading: "Built for the businesses next door.",
    facts: [
      { value: "One person", label: "Start to finish" },
      { value: "Published", label: "Prices, up front" },
      /* "1 business day", not "< 1 day" — the short version has to stay
         true on a Friday night. Kept to one line at mobile widths. */
      { value: "1 business day", label: "Reply time" },
      { value: "You own it", label: "Site, domain, all of it" },
    ],
  },
  /* Work grid — heading + SEE ALL link, then six image cards.
     Tags are derived per item in the component; these are just the
     section-level strings. */
  work: {
    heading: "The latest from the desk.",
    cta: "See all projects",
  },
  /* Services columns — two-line bold heading + CONTACT pill, then
     the four SERVICES rendered as outlined columns with line icons. */
  services: {
    heading: ["From first call to launch,", "built by hand with care."],
    cta: "Contact me",
  },
  /* Pricing moment — one slim outlined row-card. Prices are pulled
     from PRICING in the component; this is the framing copy. */
  pricing: {
    heading: "Honest ranges, published on purpose.",
    blurb:
      "Most designers make you book a call to hear a number. I'd rather you know before we ever talk — the written quote you get is flat and final.",
    cta: "See all pricing",
  },
  /* Final CTA — big friendly display heading + solid pill. */
  cta: {
    heading: "Let's build something you'll own.",
    blurb:
      "Tell me about your business and I'll tell you plainly what I'd build, what it costs, and how long it takes.",
    cta: "Start the conversation",
  },
} as const;

/* ── Home work-grid items ─────────────────────────────────────
   Six cards for the work grid, in display order — all real client
   work, connected through the Center for Generative Justice. Each
   carries its own gradient art (two CSS colors) and 1–2 tags. Tags
   use the site's plain names. */
export const HOME_WORK = [
  {
    id: "happy-bamboo",
    title: "Happy Bamboo",
    tags: ["CLIENT", "DETROIT-AREA"],
    href: "/work/happy-bamboo",
    art: ["#1f3d2e", "#4a7d5c"],
    placeholder: false,
  },
  {
    id: "artisanal-futures",
    title: "Artisanal Futures",
    tags: ["PLATFORM", "DETROIT-AREA"],
    href: "/work/artisanal-futures",
    art: ["#3a2a1a", "#c96f2a"],
    placeholder: false,
  },
  {
    id: "ubuntu-ai",
    title: "Ubuntu AI",
    tags: ["PLATFORM", "TEAM PROJECT"],
    href: "/work/ubuntu-ai",
    art: ["#3d2f1a", "#a67c3d"],
    placeholder: false,
  },
  {
    id: "csdt",
    title: "CSDTs",
    tags: ["LEGACY", "EDUCATION"],
    href: "/work/csdt",
    art: ["#2a1f3a", "#7d4a6e"],
    placeholder: false,
  },
  {
    id: "visual-noise",
    title: "Visual Noise Detroit",
    tags: ["CLIENT", "DETROIT-AREA"],
    href: "/work/visual-noise",
    art: ["#4a2f1f", "#c9824a"],
    placeholder: false,
  },
  {
    id: "skinbar-vii",
    title: "Skinbar VII",
    tags: ["CLIENT", "DETROIT-AREA"],
    href: "/work/skinbar-vii",
    art: ["#3a2430", "#c97a94"],
    placeholder: false,
  },
] as const;

/* ── Why "Alvarez"? — the name story ─────────────────────── */
export const WHY = {
  eyebrow: "Why “Alvarez”?",
  headline: "Why “Alvarez”?",
  paragraphs: [
    "Alvarez is my grandparents' name — Elvira and Bernard. I never got to meet my grandfather. But my grandmother raised me, and everything I hold close came from her: how you treat people, how you show up, how you finish what you start.",
    "They're the hardest-working people I've ever known. When it came time to name this business, I didn't want a made-up word or my own name on the door. I took theirs — because I want their work ethic in everything I build, and in every person I build it for.",
    "That's the whole promise, really. Your business gets the kind of care Elvira and Bernard would recognize as work done right.",
  ],
  pullQuote:
    "I took their name because I want their work ethic in everything I build.",
  teaser: {
    line: "This business is named after my grandparents, Elvira and Bernard — the hardest-working people I've ever known.",
    cta: "Read the story",
  },
} as const;

/* ── Per-page stage art ───────────────────────────────────────
   PAGE_ART feeds <PageStage> (src/app/_components/page-stage.tsx),
   the shared fixed backdrop for every subpage that isn't a hero or
   a /work/[slug] project page. Each page gets its own [c1, c2]
   gradient duo (same shape as HOME_WORK/PROJECTS `art`) plus a motif
   variant, so the six subpages read as distinct rooms in the same
   dusk world rather than repeats of one backdrop. Colors are drawn
   from the site's existing dusk families (ember, dusk-violet/plum,
   sky-glow/navy, rose-dust) and kept dark/dusky on purpose — this is
   atmosphere behind scrolling content, not a bright poster.
   services/[slug] has no separate entry: it shares SERVICES's art
   (same family of offer, same room). */
export const PAGE_ART = {
  services: { art: ["#3a2a22", "#e8955f"], motif: "rays" },
  pricing: { art: ["#16151f", "#2e4a63"], motif: "grid" },
  work: { art: ["#2b2140", "#8a4a3e"], motif: "dots" },
  about: { art: ["#3a2432", "#e2a1ad"], motif: "grid" },
  contact: { art: ["#3a2240", "#e8955f"], motif: "rays" },
} as const;

export const SERVICES = [
  {
    slug: "new-website",
    code: "SVC-01",
    nav: "A new website",
    title: "A brand-new website",
    short:
      "A clean, fast site that works on every phone and makes it easy for customers to call, book, or stop by.",
    hero: "Your website should do one job: turn a curious stranger into a customer.",
    body: [
      "Most small-business sites fail quietly. They're slow, they look broken on a phone, or the phone number is three clicks deep. Customers don't complain — they just call the next place on Google.",
      "I design and build your site by hand, around the one or two things your customers actually come to do: find your hours, see your menu or services, call you, book a time. Everything else stays out of the way.",
      "You see the design before I build it, you get plain-English updates as we go, and when we launch, you own everything — the site, the domain, all of it.",
    ],
    includes: [
      "Custom design built around your business — not a template with your logo pasted on",
      "Works beautifully on phones, where most of your customers are",
      "Contact forms that land in your inbox, click-to-call everywhere",
      "Set up to show up in Google searches for your kind of business",
      "A walkthrough and a handoff booklet — you own the keys",
    ],
    faq: [
      {
        q: "How long does it take?",
        a: "Most sites launch in 3–5 weeks. The biggest factor is how quickly we gather your words and photos — and I help with that.",
      },
      {
        q: "What do you need from me?",
        a: "About two hours total: one conversation about your business, then feedback at two checkpoints. I handle the rest.",
      },
      {
        q: "Do I own the website?",
        a: "Completely. The design, the domain, the accounts — all in your name, documented in a handoff booklet. If we ever part ways, you keep everything.",
      },
    ],
  },
  {
    slug: "get-online",
    code: "SVC-02",
    nav: "Get online, from zero",
    title: "Get online for the first time",
    short:
      "Never had a website? I set up everything — domain, site, Google, email — and explain it all in plain English.",
    hero: "No website yet? You're exactly who I built this for.",
    body: [
      "Plenty of great businesses run on word of mouth and a Facebook page. That works — until someone new to town searches for what you do and finds your competitor instead, because you're invisible on Google.",
      "Getting online involves a pile of fiddly pieces: a domain name, hosting, a website, a Google Business Profile, a professional email address. None of it is hard — but nobody ever explains it without jargon.",
      "I set up the whole pile for you, in your name, and then walk you through it at your kitchen-table pace. When we're done you're not just online — you understand what you own.",
    ],
    includes: [
      "Your own domain name (yourbusiness.com), registered to you",
      "A simple, handsome website — your hours, your story, your phone number",
      "Google Business Profile set up so you appear on Google Maps",
      "Professional email (you@yourbusiness.com)",
      "One plain-English walkthrough of everything, plus a booklet to keep",
    ],
    faq: [
      {
        q: "I'm not good with computers. Is that a problem?",
        a: "Not even slightly. My favorite clients are the ones who tell me this up front. Everything gets explained in person, in plain words, as many times as it takes.",
      },
      {
        q: "What does it cost to keep a website running?",
        a: "Typically $10–20/month for hosting and about $15/year for the domain — paid straight to those companies, in your name, no markup from me. I'll show you exactly where every dollar goes.",
      },
      {
        q: "Can't my nephew just do this?",
        a: "Maybe! If he does, I'll happily be the backup plan. But sites built as favors tend to stall when the favor runs out — and then nobody knows the passwords.",
      },
    ],
  },
  {
    slug: "get-found",
    code: "SVC-03",
    nav: "Get found on Google",
    title: "Get found on Google",
    short:
      "Show up when people nearby search for what you do — and know which efforts are actually bringing customers in.",
    hero: "When someone nearby searches for what you do, you should be the answer.",
    body: [
      "Most of your future customers will meet you the same way: they search “bakery near me” or “brake repair in your town,” look at the top three results, and call one. If you're not in that list, you don't exist for them.",
      "Getting there isn't magic and it isn't a scam — it's unglamorous, honest work: a properly set-up Google Business Profile, pages that say what you do in the words customers use, steady reviews, and a site that loads fast.",
      "I do that work, and I show you the numbers in a monthly note you can read in two minutes: how many people found you, what they searched, how many called. No dashboards, no jargon, no vanity metrics.",
    ],
    includes: [
      "Google Business Profile tuned and maintained — photos, hours, posts",
      "Your site's pages written to match the searches your customers make",
      "A simple system for asking happy customers for reviews",
      "A two-minute monthly report in plain English: found, clicked, called",
      "Honest advice — if something isn't worth your money, I'll say so",
    ],
    faq: [
      {
        q: "How fast will I rank #1?",
        a: "Anyone who promises you #1 by a certain date is lying to you. What I promise: honest work, visible progress in the monthly numbers, and I'll tell you plainly if I don't think it's working.",
      },
      {
        q: "Do I need to pay for ads?",
        a: "Usually not at first. For most local businesses, the free stuff — Google profile, reviews, good pages — moves the needle most. If ads ever make sense, we'll talk about it in real dollars-in, customers-out terms.",
      },
    ],
  },
  {
    slug: "care-plan",
    code: "SVC-04",
    nav: "Care plans",
    title: "Keep it running",
    short:
      "Updates, backups, security, and small changes handled for a flat monthly rate — with a real person on the other end.",
    hero: "Your website, looked after — so you never think about it.",
    body: [
      "A website is a bit like a storefront: mostly it just needs someone keeping an eye on it — locks checked, glass cleaned, sign straight. Skip that long enough and small problems become expensive ones.",
      "The care plan is simple: a flat monthly rate, no contract, cancel whenever. I keep your site updated, backed up, and secure, and I make your small changes — new hours, new photos, a new employee on the team page — usually within a couple of days.",
      "Mostly, though, you're paying for this: when something's odd with your website, you don't google it at 11pm. You text me.",
    ],
    includes: [
      "Software updates, security monitoring, and daily backups",
      "Small content changes each month — hours, photos, prices, pages",
      "Your site watched — if it goes down, I usually know before you do",
      "Priority answers: I reply to care-plan clients first",
      "No contract. Cancel any month, keep everything, no hard feelings",
    ],
    faq: [
      {
        q: "What counts as a “small change”?",
        a: "Anything that takes me under an hour: updated hours, new photos, price changes, a new testimonial, a new page in the existing design. Bigger things get a friendly flat quote first.",
      },
      {
        q: "What if I cancel?",
        a: "You keep your website, your domain, your everything — it was always in your name. I hand over a fresh copy of the handoff booklet and part as friends.",
      },
    ],
  },
] as const;

export const PROCESS = [
  {
    num: "01",
    title: "We talk",
    body: "A real conversation — coffee, phone, or your shop counter. What you do, who your customers are, what the site needs to accomplish. You get a flat quote in writing.",
  },
  {
    num: "02",
    title: "You see it first",
    body: "I design your site and show you before anything gets built. We adjust it together until it feels like your business.",
  },
  {
    num: "03",
    title: "I build it",
    body: "Hand-built, fast, and tested on real phones. You get plain-English progress notes — never silence, never jargon.",
  },
  {
    num: "04",
    title: "You own it",
    body: "We launch, I hand you the keys and a booklet that explains everything you own. Then I stick around — launch is the start, not the end.",
  },
] as const;

export const PRICING = {
  intro:
    "Real ranges, published on purpose. Half the web designers in Michigan make you book a sales call to hear a price. I'd rather you know before we ever talk — ranges published on purpose, and the written quote you get is flat and final.",
  deposit:
    "Every project: half up front, half at launch. Ranges are published on purpose so you know roughly where you'll land before we talk — but the written quote you get is flat and final. If I misjudge how long something takes, that's my problem, not yours.",
  tiers: [
    {
      name: "The Starter",
      price: "$900",
      priceFrom: "$900",
      range: "$900–$1,400",
      per: "one-time",
      blurb:
        "For getting online, simply. A handsome one-page site with everything a customer needs to choose you.",
      includes: [
        "One-page website — your story, services, hours, phone",
        "Domain, hosting, and professional email set up in your name",
        "Google Business Profile — show up on Google Maps",
        "Plain-English walkthrough + handoff booklet",
      ],
      cta: "Start here",
      featured: false,
    },
    {
      name: "The Full Site",
      price: "$1,900",
      priceFrom: "$1,900",
      range: "$1,900–$3,500",
      per: "one-time",
      blurb:
        "The whole storefront: a multi-page site built to get found on Google and turn searches into calls.",
      includes: [
        "Up to six pages, custom-designed around your business",
        "Written to match what your customers actually search",
        "Contact forms, click-to-call, review links — everything wired",
        "Everything in The Starter, included",
      ],
      cta: "Start the full site",
      featured: true,
    },
    {
      name: "Something Bigger",
      price: "Let's talk",
      priceFrom: "Let's talk",
      range: "Let's talk",
      per: "flat quote",
      blurb:
        "Online booking, ordering, e-commerce, member areas — bigger builds get a friendly conversation and a flat quote in writing.",
      includes: [
        "A real conversation before any numbers",
        "Flat quote — never hourly billing you can't predict",
        "Same rule as always: the quote is the price",
      ],
      cta: "Tell me your idea",
      featured: false,
    },
  ],
  care: {
    name: "The Care Plan",
    price: "$95",
    per: "per month · no contract",
    blurb:
      "Updates, backups, security, and your small changes handled — with a person, not a ticket queue. Cancel any month, keep everything.",
  },
  whatMovesThePrice: [
    "How many pages you need",
    "Whether you need help writing the words, or you're bringing your own",
    "Photography — using what you have, or shooting new photos together",
    "Booking, ordering, or other custom features",
    "Your timeline — rush jobs take more of my attention, not less craft",
  ],
  community: {
    eyebrow: "If money's tight",
    headline: "Every business gets a door.",
    doors: [
      {
        title: "Payment plans",
        body: "Any project can be split over 3–6 months. No interest, no credit check, no awkwardness. We agree on it in writing like everything else.",
      },
      {
        title: "The community rate",
        body: "First year in business? Nonprofit? Revenue under ~$50k? Tell me. There's a discounted rate for you, and you don't have to prove anything with paperwork — this is a handshake town.",
      },
      {
        title: "Start small, grow later",
        body: "Begin with a simple one-page site. If you upgrade to a full site within two years, what you paid counts toward it. Every dollar.",
      },
      {
        title: "Or just talk to me",
        body: "If none of these fit, call anyway. I'd rather find something that works than watch you sign up for a $65-a-month template you'll be renting forever.",
      },
    ],
    note: "None of this requires proving hardship. A phone call is enough.",
  },
  vsDiy: {
    intro:
      "This isn't a knock on Wix or Squarespace — if you have the time and enjoy it, a DIY builder is genuinely fine, and I'll say so. Here's the honest comparison, for when you'd rather it just be handled.",
    rows: [
      {
        aspect: "Monthly cost",
        diy: "$16–$65/mo, forever, to the platform",
        mine: "$0–$20/mo hosting (your name), optional $95/mo care plan",
      },
      {
        aspect: "Who builds it",
        diy: "You, with a template and a weekend (or several)",
        mine: "Me, by hand, around your actual customers",
      },
      {
        aspect: "Who fixes it at 11pm",
        diy: "A help-center article and a support queue",
        mine: "Me — you text, I answer",
      },
      {
        aspect: "Ownership",
        diy: "Locked to their platform; leaving often means starting over",
        mine: "You own the domain, the accounts, everything — in your name",
      },
      {
        aspect: "Google visibility",
        diy: "Depends on you learning their SEO tools",
        mine: "Built in from day one, plain-English report if you want it",
      },
    ],
  },
} as const;

export const ABOUT = {
  headline: "Small by design.",
  paragraphs: [
    "I'm Andrew — Alvarez Webworks is me, a Michigan LLC based in Frankenmuth, and an unreasonable amount of coffee. That's not a limitation I'm hiding; it's the whole point. When you hire me, the person who answers your email, designs your site, and builds it are all the same person.",
    "I started this business because I kept watching good small businesses get one of two bad deals: agency websites priced for corporations, or template sites from faraway companies that stop answering the phone after launch. There's a better deal in the middle — honest craft, at a price a small shop can justify, from someone who'll still answer in a year.",
    "I build with the same modern tools the big agencies use. The difference is who you're talking to. No account managers, no handoffs, no ticket numbers. You get my phone number, and I answer it.",
    "If the site feels calm, that's on purpose; it was probably built at dusk with rain on the window and lo-fi in the headphones. When I'm not building websites, that's usually where you'll find me — coffee going cold, one more small thing to get right before I call it a night.",
  ],
  photoNote: "PHOTO: Andrew — replace placeholder in /public/andrew.jpg",
  facts: [
    { k: "Based in", v: "Frankenmuth, MI" },
    { k: "Founded", v: "2026" },
    { k: "Team size", v: "One (that's the feature)" },
    { k: "Coffee", v: "Yes" },
  ],
} as const;

export const WORK = {
  headline: "The work speaks plainly.",
  intro:
    "Real client work, connected through the Center for Generative Justice — small businesses and platforms I've worked with. Below that, here's exactly what a project looks like from the inside.", // TODO(owner): rewrite with your own words once details are ready

  walkthrough: [
    {
      step: "Week 1",
      title: "The conversation",
      body: "We talk about your business over coffee or a phone call. I ask about your customers, your busy season, what makes people choose you. You get a written flat quote within two days.",
    },
    {
      step: "Week 2",
      title: "The design",
      body: "You see your homepage designed — your colors, your words, your photos — before anything is built. We adjust until it feels right. Nothing moves forward without your say-so.",
    },
    {
      step: "Weeks 3–4",
      title: "The build",
      body: "I build the real thing, by hand. You get short progress notes in plain English. I test it on actual phones, including the old ones.",
    },
    {
      step: "Week 5",
      title: "The launch",
      body: "We go live. You get a walkthrough, a handoff booklet listing everything you own, and my phone number. The 30-day fix-anything window starts now.",
    },
  ],
  honesty:
    "Case studies will appear here as projects launch — real businesses, real numbers, never invented ones.",
} as const;

/* ── Proof, not promises ──────────────────────────────────
   scores are filled in at the verification phase (real Lighthouse/
   axe audit after launch). Components must handle null gracefully. */
export const PROOF = {
  eyebrow: "Proof, not promises",
  headline: "Every claim on this page is checkable.",
  guarantees: [
    "You own everything — domain, site, accounts, all in your name",
    "No contracts, no lock-in — leave anytime, keep everything",
    "Hand-built, no page-builder bloat",
    "Accessible to every customer — built to WCAG, tested with keyboard and screen reader",
  ],
  scores: {
    performance: null as number | null,
    accessibility: null as number | null,
    seo: null as number | null,
    verifiedDate: null as string | null,
  },
  note: "Real numbers land here after the launch audit — not before.",
} as const;

/* ── Audio — rain ambience + lofi tracks for the player ─────
   Music tracks are real, royalty-free (Pixabay) — see
   /public/audio/CREDITS.md for per-file attribution. Track 0
   (rain ambience) is still a silent placeholder.
   TODO(Andrew): replace rain-loop.mp3 with a real rain loop. */
export const AUDIO = [
  {
    id: "rain",
    title: "Rain on the window",
    artist: "ambience",
    src: "/audio/rain-loop.mp3",
    license: "PLACEHOLDER — silent file, see /public/audio/CREDITS.md",
  },
  {
    id: "coffee-shop",
    title: "Chillhop Jazz Coffee Shop",
    artist: "Alex Morgan",
    src: "/audio/coffee-shop.mp3",
    license: "Royalty-free (Pixabay) — see /public/audio/CREDITS.md",
  },
  {
    id: "lofi-beats",
    title: "Lofi Beats",
    artist: "MiroStar",
    src: "/audio/lofi-beats.mp3",
    license: "Royalty-free (Pixabay) — see /public/audio/CREDITS.md",
  },
  {
    id: "lofi-smooth",
    title: "Lofi Smooth",
    artist: "PulseBox",
    src: "/audio/lofi-smooth.mp3",
    license: "Royalty-free (Pixabay) — see /public/audio/CREDITS.md",
  },
  {
    id: "lofi-rain",
    title: "Lofi Rain",
    artist: "Lofi Music Library",
    src: "/audio/lofi-rain.mp3",
    license: "Royalty-free (Pixabay) — see /public/audio/CREDITS.md",
  },
] as const;

/* ── General FAQ — question-shaped for AEO ──────────────── */
export const FAQ_GENERAL = [
  {
    q: "How much does a small business website cost in Michigan?",
    a: "For a small business site built by an independent designer, expect roughly $900–$1,400 for a simple one-page site, or $1,900–$3,500 for a full multi-page site. Bigger builds with booking or ordering get a custom flat quote. Those ranges are published on purpose — the written quote you get is flat and final.",
  },
  {
    q: "What if I can't afford that?",
    a: "There's a door for you: payment plans over 3–6 months, a discounted community rate for new or low-revenue businesses and nonprofits, a start-small option that credits toward a bigger site later, or just a phone call to figure something out together.",
  },
  {
    q: "Why not just use Wix or Squarespace?",
    a: "If you have the time and enjoy building it yourself, a DIY builder is genuinely fine — I'll say so plainly. The trade-off is your time, an ongoing monthly rent to that platform, and being the one who fixes it when something breaks. I build it by hand, you own it outright, and I'm the one who answers at 11pm.",
  },
  {
    q: "Do I own my website?",
    a: "Completely. The domain, the site, the hosting accounts — everything is registered in your name from day one, documented in a handoff booklet. If we ever part ways, you keep all of it.",
  },
  {
    q: "How long does a website take?",
    a: "Most sites launch in 3–5 weeks. The biggest factor is how quickly we gather your words and photos together — and I help with that part.",
  },
  {
    q: "Do you work outside Frankenmuth?",
    a: "Yes. I'm based in Frankenmuth and work throughout the Great Lakes Bay Region — Saginaw, Bay City, Midland, and nearby towns — and I'm remote-friendly for clients further out. Most of the work happens over phone, video, and email either way.",
  },
] as const;

export const CONTACT = {
  headline: "Let's talk about your business.",
  sub: "Tell me what you're working on — or just call. You'll hear back from me, personally, by the next business day.",
  phoneLabel: "Prefer to talk? Call or text",
  /* Say the weekend part out loud. "One business day" is technically
     true but nobody reads it that carefully at 9pm on a Friday, and a
     promise people misread is a promise you break. */
  hours:
    "Call, text, or email — whatever's easiest. Either way you'll hear back by the next business day, so a Friday night message gets a Monday reply.",
  formNote:
    "This form comes straight to my inbox. No newsletter, no follow-up sequence — just me, replying.",
} as const;

/* ── Photo shot list ──────────────────────────────────────
   Every PhotoSlot on the site pulls from here. One afternoon
   with a phone camera covers the whole list. Swap `src` in
   when a real photo exists (put files in /public/photos/). */
export const SHOTS = {
  heroPortrait: {
    src: null,
    alt: "Andrew, owner of Alvarez Webworks, at his desk",
    direction:
      "You, relaxed, at your actual desk or a coffee shop — warm light, looking at camera. Not a suit. This is the handshake.",
  },
  homeBanner: {
    src: null,
    alt: "A Michigan small-business storefront on a sunny morning",
    direction:
      "Wide shot: a real Michigan main-street storefront (with permission) or downtown block, golden hour. Sets the 'this is who it's for' tone.",
  },
  aboutPortrait: {
    /* Illustrated portrait (transparent-cutout webp), matching the
       hero video's character — swap for a real photo anytime by
       changing src. */
    src: "/illustrations/andrew.webp",
    alt: "Illustrated portrait of Andrew holding his dog",
    direction:
      "Candid over-the-shoulder: you working, screen glowing, coffee in frame. The green terminal can sneak onto the screen.",
  },
  serviceNewWebsite: {
    src: null,
    alt: "Sketching a website layout on paper",
    direction:
      "Close-up: pencil sketching page layouts in a notebook. Hands, paper, texture. Shows craft before code.",
  },
  serviceGetOnline: {
    src: null,
    alt: "A handwritten open sign in a shop window",
    direction:
      "A hand-lettered OPEN sign or till-side counter detail. The analog world we're bringing online.",
  },
  serviceGetFound: {
    src: null,
    alt: "Looking up a local business on a phone",
    direction:
      "Someone's hand holding a phone with a maps search visible, shop counter blurred behind. The moment of being found.",
  },
  serviceCarePlan: {
    src: null,
    alt: "A well-kept storefront being tended in the morning",
    direction:
      "A shopkeeper flipping a sign, sweeping a stoop, or polishing glass — morning ritual. Maintenance as care.",
  },
  contactSide: {
    src: null,
    alt: "A phone and a coffee on a wooden table",
    direction:
      "A phone, a coffee, and a notepad on a wood table. 'Call me' rendered as a photograph.",
  },
} as const;

export type Shot = (typeof SHOTS)[keyof typeof SHOTS];

export type StageImage = { src: string; alt: string };

/* ── Per-page stage image (2026-07 seasonal illustrations) ──────
   Six lofi illustrations at /public/illustrations/, same
   character/room as the homepage hero video (hero-scene.tsx),
   different seasons/times of day — generated to be dropped into
   PageStage's image mode (page-stage.tsx). Each entry pairs with
   the matching PAGE_ART key above, which stays wired as the
   no-image/gradient fallback (PageStage falls back to the gradient
   automatically whenever `image` isn't passed).
     services         -> summer-dusk    (string lights, warm dusk)
     pricing          -> autumn-day     (bright daytime sky — the
                          contrast-critical case; see PageStage's
                          ImageTopBand comment)
     work             -> autumn-flannel (autumn, warmer/cozier variant)
     about            -> firefly-night  (fireflies, night garden)
     contact          -> winter-snow    (snow, string lights)
     services/[slug]  -> rainy-night    (distinct from services' own
                          summer-dusk so the detail pages read as a
                          related-but-different room, same rationale
                          PAGE_ART used for reusing SERVICES' gradient) */
export const PAGE_STAGE_IMAGE: Record<
  keyof typeof PAGE_ART | "servicesDetail",
  StageImage
> = {
  services: {
    src: "/illustrations/summer-dusk.jpg",
    alt: "",
  },
  pricing: {
    src: "/illustrations/autumn-day.jpg",
    alt: "",
  },
  work: {
    src: "/illustrations/autumn-flannel.jpg",
    alt: "",
  },
  about: {
    src: "/illustrations/firefly-night.jpg",
    alt: "",
  },
  contact: {
    src: "/illustrations/winter-snow.jpg",
    alt: "",
  },
  servicesDetail: {
    src: "/illustrations/rainy-night.jpg",
    alt: "",
  },
} as const;

/* ── Per-project detail pages (/work/[slug]) ─────────────────
   Real client work, connected through the Center for Generative
   Justice (generativejustice.org, Ron Eglash's group at U-M).

   IMPORTANT — scope discipline: everything below states only what
   the owner (Andrew) has actually confirmed:
     - He has worked with these businesses through the Center for
       Generative Justice.
     - Artisanal Futures and Ubuntu AI are platforms (kind: "platform").
     - CSDTs is a long-lived, content-rich site he personally
       maintains and adds to (kind: "legacy").
     - Everything else — his exact role, business specifics, stack,
       location detail beyond "Detroit-area"/Michigan, live URLs,
       screenshots, and any stats — is intentionally left as a
       TODO(owner) placeholder for him to fill in himself. Do NOT
       add researched facts, names, or numbers here — short, honest
       placeholder copy is correct and intentional, not a gap to
       fill from outside research.
     - Exceptions: Happy Bamboo, Artisanal Futures, Cre8 Salon, Ubuntu
       AI, and CSDTs are filled in from Andrew's own answers (Oct 2026),
       plus what their live sites (and Happy Bamboo's archived old
       domain) publicly show.

   kind: "client" | "platform" | "legacy" — feeds the disclaimer
   logic in work/[slug]/page.tsx (unconfirmed-scope note vs. none). */
export const PROJECTS = [
  {
    slug: "happy-bamboo",
    title: "Happy Bamboo",
    tags: ["CLIENT", "DETROIT-AREA"],
    kind: "client",
    summary:
      "Happy Bamboo sells bamboo toilet tissue out of Detroit. I moved her shop from WordPress to SimplePress, the storefront platform I built, and I still help her run it.",
    facts: [
      { k: "Client", v: "Happy Bamboo" },
      { k: "Location", v: "Detroit, Michigan" },
      { k: "Kind of work", v: "Store build + ongoing support" },
      { k: "Through", v: "Artisanal Futures · Center for Generative Justice" },
      { k: "Stack", v: "SimplePress, my storefront platform · Stripe payments" },
    ],
    brief: [
      "Happy Bamboo is a Detroit business selling 100% bamboo, tree-free toilet tissue, with plans to grow into other bamboo household products. Online, it started as Zaire's Visions — first a one-page GoDaddy site with a contact form, then a WordPress site that never seemed to get finished. She was always still building it, and neither one could take an order.",
      "She's a participant in Artisanal Futures, which is how we met in March 2026. She needed a shop that was simply done — products, checkout, policies — and something she could keep up herself without calling me for every change.",
    ],
    built: [
      "Set up her shop on SimplePress, the storefront platform I built for Artisanal Futures and Center for Generative Justice participants",
      "Designed the storefront — homepage, about, blog, and contact pages",
      "Listed her product line and pricing, from 12-roll packs to the 144-roll value pack",
      "Connected Stripe so customers can check out and pay online",
      "Set up her shipping, refund, privacy, and terms pages",
      "Ran hands-on sessions to refine the shop together, and taught her to make changes on her own",
    ],
    /* Years live in the labels on purpose: a value like "Apr 2026"
       would be parsed as a count-up number and render as "2,026". */
    results: [
      { value: "Zero → live", suffix: "", label: "Online orders" },
      { value: "March", suffix: "", label: "First meeting, 2026" },
      { value: "April", suffix: "", label: "Store launched, 2026" },
      { value: "May", suffix: "", label: "First online sale, 2026" },
    ],
    screens: [
      {
        id: "home",
        label: "Homepage",
        art: ["#1f3d2e", "#4a7d5c"],
        path: "",
        src: "/work/happy-bamboo/home.jpg",
        phoneSrc: "/work/happy-bamboo/home-phone.jpg",
        alt: "Happy Bamboo storefront homepage",
      },
      {
        id: "shop",
        label: "Shop",
        art: ["#1a3428", "#3d6b4d"],
        path: "shop",
        src: "/work/happy-bamboo/shop.jpg",
        phoneSrc: "/work/happy-bamboo/shop-phone.jpg",
        alt: "Happy Bamboo shop page listing toilet tissue packs",
      },
      {
        id: "product",
        label: "Product page",
        art: ["#234433", "#568e68"],
        path: "shop/happy-bamboo-toilet-tissue-24-rolls",
        src: "/work/happy-bamboo/product.jpg",
        phoneSrc: "/work/happy-bamboo/product-phone.jpg",
        alt: "Happy Bamboo product page for the 24-roll toilet tissue pack",
      },
    ],
    /* The "before" is the only archived version of the old domain
       (GoDaddy one-pager, Wayback Machine, April 2025) — the WordPress
       site that followed was never archived, and the caption says so. */
    beforeAfter: {
      before: ["#3a3a3a", "#8a8a8a"],
      after: ["#1f3d2e", "#4a7d5c"],
      beforeSrc: "/work/happy-bamboo/before.jpg",
      afterSrc: "/work/happy-bamboo/after.jpg",
      alts: [
        "Zaire's Visions one-page GoDaddy site, April 2025",
        "Happy Bamboo storefront homepage today",
      ],
      labels: ["Before · Apr 2025", "After · today"],
      caption:
        "Before: zairesvisions.org as archived by the Wayback Machine, April 2025. The WordPress version that followed wasn't archived.",
    },
    liveUrl: "https://happy-bamboo.org",
    art: ["#1f3d2e", "#4a7d5c"],
  },
  {
    slug: "visual-noise",
    title: "Visual Noise Detroit",
    tags: ["CLIENT", "DETROIT-AREA"],
    kind: "client",
    summary:
      "A Detroit-area business I've worked with through the Center for Generative Justice.", // TODO(owner): rewrite with your own words
    facts: [
      { k: "Client", v: "Visual Noise Detroit" },
      { k: "Location", v: "Detroit-area" },
      { k: "Kind of work", v: "Client project" }, // TODO(owner): confirm
      { k: "Through", v: "Center for Generative Justice" },
      { k: "Stack", v: "TODO(owner)" },
    ],
    brief: [
      "Full write-up coming soon.", // TODO(owner): fill in
    ],
    built: ["TODO(owner): fill in — what you actually worked on"],
    results: [{ value: "—", suffix: "", label: "TODO(owner): fill in" }],
    screens: [
      { id: "home", label: "Homepage", art: ["#4a2f1f", "#c9824a"] },
      { id: "screen-2", label: "Coming soon", art: ["#3d2618", "#a8693a"] },
      { id: "screen-3", label: "Coming soon", art: ["#573822", "#d99257"] },
    ],
    beforeAfter: null, // TODO(confirm): before/after candidate if a rebuild is Andrew's work — leave unset until confirmed
    liveUrl: null, // TODO(owner): add live URL
    art: ["#4a2f1f", "#c9824a"],
  },
  {
    slug: "skinbar-vii",
    title: "Skinbar VII",
    tags: ["CLIENT", "DETROIT-AREA"],
    kind: "client",
    summary:
      "A Detroit-area business I've worked with through the Center for Generative Justice.", // TODO(owner): rewrite with your own words
    facts: [
      { k: "Client", v: "Skinbar VII" },
      { k: "Location", v: "Detroit-area" },
      { k: "Kind of work", v: "Client project" }, // TODO(owner): confirm
      { k: "Through", v: "Center for Generative Justice" },
      { k: "Stack", v: "TODO(owner)" },
    ],
    brief: [
      "Full write-up coming soon.", // TODO(owner): fill in
    ],
    built: ["TODO(owner): fill in — what you actually worked on"],
    results: [{ value: "—", suffix: "", label: "TODO(owner): fill in" }],
    screens: [
      { id: "home", label: "Homepage", art: ["#3a2430", "#c97a94"] },
      { id: "screen-2", label: "Coming soon", art: ["#2f1d27", "#a8607a"] },
      { id: "screen-3", label: "Coming soon", art: ["#44293a", "#d992a8"] },
    ],
    beforeAfter: null,
    liveUrl: null, // TODO(owner): add live URL — site's SSL cert has also been reported expired, re-check before publishing
    art: ["#3a2430", "#c97a94"],
  },
  {
    slug: "cre8-salon",
    title: "Cre8 Salon",
    tags: ["CLIENT", "SOUTH LYON"],
    kind: "client",
    summary:
      "Cre8 Salon is a hair salon in South Lyon, Michigan. I built their website from scratch in 2018, it carried over when the salon changed owners, and I still maintain it.",
    facts: [
      { k: "Client", v: "Cre8 Salon" },
      { k: "Location", v: "South Lyon, Michigan" },
      { k: "Kind of work", v: "Custom site + ongoing care" },
      { k: "Since", v: "2018, across two owners" },
      { k: "Stack", v: "Custom-built site (Gatsby)" },
    ],
    brief: [
      "Cre8 Salon is a hair salon on Pontiac Trail in South Lyon. Back in 2018, the original owner was running the whole business through Facebook — that's where clients found the salon, checked what it offered, and got in touch.",
      "She needed a home of her own online: somewhere to show the salon, list every service with its price, and introduce the stylists. I built it from scratch.",
      "Since then the salon has changed hands. The new owner kept the site, and I've kept it current for them — the service menu, the prices, and the staff, as the salon changes.",
    ],
    built: [
      "Designed and built the site from scratch in 2018",
      "Built a full service menu with prices, grouped into the salon's own categories — CRE8, OXID8, ILLUMIN8, and the rest",
      "Built a staff section introducing each stylist with a photo and bio",
      "Added the salon's contact details, hours, and location",
      "Carried the site over to the new owner when the salon changed hands, updating it for them",
      "Keep the service menu, prices, and staff up to date, years later",
    ],
    results: [
      { value: "2018", suffix: "", label: "Live since" },
      { value: "2", suffix: "", label: "Owners it has served" },
      { value: "Own site", suffix: "", label: "Up from Facebook-only" },
    ],
    screens: [
      {
        id: "home",
        label: "Homepage",
        art: ["#2a1f3a", "#7d4a9e"],
        path: "",
        src: "/work/cre8-salon/home.jpg",
        phoneSrc: "/work/cre8-salon/home-phone.jpg",
        alt: "Cre8 Salon homepage with a photo of the salon",
      },
      {
        id: "services",
        label: "Service menu",
        art: ["#22182f", "#623a7d"],
        path: "#services",
        src: "/work/cre8-salon/services.jpg",
        phoneSrc: "/work/cre8-salon/services-phone.jpg",
        alt: "Cre8 Salon service menu with prices",
      },
      {
        id: "stylists",
        label: "Staff",
        art: ["#342547", "#9457c9"],
        path: "#stylists",
        src: "/work/cre8-salon/stylists.jpg",
        phoneSrc: "/work/cre8-salon/stylists-phone.jpg",
        alt: "Cre8 Salon staff section with a group photo of the stylists",
      },
    ],
    /* No before/after — the "before" was a Facebook page, not a site. */
    beforeAfter: null,
    liveUrl: "https://cre8southlyon.com",
    art: ["#2a1f3a", "#7d4a9e"],
  },
  {
    slug: "artisanal-futures",
    title: "Artisanal Futures",
    tags: ["PLATFORM", "DETROIT-AREA"],
    kind: "platform",
    summary:
      "Artisanal Futures is a free marketplace and toolkit for Detroit's worker-owned and small businesses. I designed and built the whole platform from scratch, and I still maintain it.",
    facts: [
      { k: "Project", v: "Artisanal Futures" },
      { k: "Location", v: "Detroit, Michigan" },
      { k: "Kind of work", v: "Platform — designed and built solo" },
      { k: "Through", v: "Center for Generative Justice" },
      { k: "Stack", v: "Custom web app, built from scratch (Next.js)" },
    ],
    brief: [
      "Artisanal Futures comes out of the Center for Generative Justice. The idea is a community-based economy — one that returns value to the people who make things, instead of to big platforms that take a cut of every sale.",
      "That needed a home online for Detroit's small and worker-owned businesses: somewhere customers could find their shops, products, and services, and somewhere artisans could share tools and knowledge with each other. And it had to stay free. The platform charges no fees and handles no transactions — buyers go straight to each artisan's own site.",
      "There was nothing to start from, so I designed and built it from the ground up, launched it in 2023, and I've kept it running and growing since.",
    ],
    built: [
      "Designed and built the whole platform myself, from the first sketch to launch",
      "Built the marketplace — a searchable directory of shops, artisan profiles, and products and services by category",
      "Built invite-code onboarding, so artisans can bring in other artisans and set up their own profiles",
      "Built community forums where members post, comment, and start their own communities",
      "Built free tools for artisans, like a Shop Rate Calculator for pricing their work",
      "Built SimplePress, a storefront platform for members who need their own online shop",
    ],
    results: [
      { value: "33", suffix: "", label: "Members in the directory, Oct 2026" },
      { value: "$0", suffix: "", label: "Fees charged to artisans" },
      { value: "2023", suffix: "", label: "Live since — still maintained" },
      { value: "Solo", suffix: "", label: "Design and code" },
    ],
    screens: [
      {
        id: "home",
        label: "Homepage",
        art: ["#3a2a1a", "#c96f2a"],
        path: "",
        src: "/work/artisanal-futures/home.jpg",
        phoneSrc: "/work/artisanal-futures/home-phone.jpg",
        alt: "Artisanal Futures homepage",
      },
      {
        id: "shops",
        label: "Shops directory",
        art: ["#2f2115", "#a85a22"],
        path: "shops",
        src: "/work/artisanal-futures/shops.jpg",
        phoneSrc: "/work/artisanal-futures/shops-phone.jpg",
        alt: "Artisanal Futures directory of member artisans and their shops",
      },
      {
        id: "products",
        label: "Products",
        art: ["#443321", "#e08a3a"],
        path: "collections/products",
        src: "/work/artisanal-futures/products.jpg",
        phoneSrc: "/work/artisanal-futures/products-phone.jpg",
        alt: "Artisanal Futures product categories with items from member shops",
      },
      {
        id: "forums",
        label: "Forums",
        art: ["#3a2a1a", "#c96f2a"],
        path: "forums",
        src: "/work/artisanal-futures/forums.jpg",
        phoneSrc: "/work/artisanal-futures/forums-phone.jpg",
        alt: "Artisanal Futures community forums feed",
      },
    ],
    /* No before/after — built from scratch, there was no "before". */
    beforeAfter: null,
    liveUrl: "https://artisanalfutures.org",
    art: ["#3a2a1a", "#c96f2a"],
  },
  {
    slug: "ubuntu-ai",
    title: "Ubuntu AI",
    tags: ["PLATFORM", "TEAM PROJECT"],
    kind: "platform",
    summary:
      "Ubuntu AI is a platform where African artists, makers, and designers share their work and help shape AI they own. I joined the team in 2023 as a full stack engineer, rebuilt the platform underneath, and I maintain it today.",
    facts: [
      { k: "Project", v: "Ubuntu AI" },
      { k: "Location", v: "Africa + U.S." },
      { k: "Kind of work", v: "Full stack engineer, on a team" },
      { k: "Through", v: "Center for Generative Justice" },
      { k: "Stack", v: "Same custom stack as Artisanal Futures (Next.js)" },
    ],
    brief: [
      "Ubuntu AI is a joint project between the Center for Generative Justice and developers in Africa — African and U.S. researchers building AI that's owned and controlled by the people whose work and data it uses. On the platform, African creatives post their work, tell the story behind it, and take part in shaping that AI.",
      "I wasn't there at the very start. I was brought on early, while the platform was still taking shape: it needed to be easier to use, its sign-in needed updating, and there was a long list of bugs to work through.",
      "So I rebuilt it on the same stack I'd used for Artisanal Futures. The look is still the original team's design — underneath it, the platform is my rebuild, and I'm the one maintaining and tweaking it today.",
    ],
    built: [
      "Rebuilt the platform as its full stack engineer, on the same stack as Artisanal Futures",
      "Updated sign-in and built invite-based onboarding, with a dashboard for each contributor",
      "Built project creation and editing — image uploads, categories, and prompts about each piece",
      "Built public comments and direct messages, so anyone can reach a contributor about their work",
      "Built the community forums",
      "Made the platform friendlier to use, worked through a long list of bugs, and still maintain it",
    ],
    results: [
      { value: "400", suffix: "", label: "Participants, paid equally" },
      { value: "100%", suffix: "", label: "Data rights kept by contributors" },
      { value: "2023", suffix: "", label: "On the team since" },
      { value: "Full stack", suffix: "", label: "My role, on a team" },
    ],
    screens: [
      {
        id: "home",
        label: "Homepage",
        art: ["#3d2f1a", "#a67c3d"],
        path: "",
        src: "/work/ubuntu-ai/home.jpg",
        phoneSrc: "/work/ubuntu-ai/home-phone.jpg",
        alt: "Ubuntu AI homepage listing contributors' projects",
      },
      {
        id: "project",
        label: "Contributor project",
        art: ["#302514", "#8a6530"],
        path: "projects/111",
        src: "/work/ubuntu-ai/project.jpg",
        phoneSrc: "/work/ubuntu-ai/project-phone.jpg",
        alt: "An Ubuntu AI project page with the maker's story and a button to message them",
      },
      {
        id: "guide",
        label: "Contributor's guide",
        art: ["#4a3a22", "#c99a52"],
        path: "contributors-guide",
        src: "/work/ubuntu-ai/guide.jpg",
        phoneSrc: "/work/ubuntu-ai/guide-phone.jpg",
        alt: "Ubuntu AI contributor's guide explaining invite-based onboarding",
      },
    ],
    /* No before/after — the visual design is the original team's, so
       a side-by-side would credit Andrew with a look that isn't his. */
    beforeAfter: null,
    liveUrl: "https://ubuntu-ai.net",
    art: ["#3d2f1a", "#a67c3d"],
  },
  {
    slug: "csdt",
    title: "CSDTs",
    tags: ["LEGACY", "EDUCATION"],
    kind: "legacy",
    summary:
      "Culturally Situated Design Tools are the Center for Generative Justice's platform for teaching STEM through culture — Dr. Ron Eglash's life's work. I joined in 2018, and today I'm its primary developer.",
    facts: [
      { k: "Project", v: "Culturally Situated Design Tools (CSDTs)" },
      { k: "Led by", v: "Dr. Ron Eglash, Center for Generative Justice" },
      { k: "Location", v: "Online" },
      { k: "Kind of work", v: "Primary developer, full stack" },
      {
        k: "Stack",
        v: "Django platform, apps in plain JavaScript and React, self-hosted on AWS",
      },
    ],
    brief: [
      "Culturally Situated Design Tools are the Center for Generative Justice's platform, created and led by Dr. Ron Eglash — his life's work. Students learn math and computing through the \"heritage algorithms\" in African fractals, cornrow braids, Native beadwork, quilting, graffiti, and more, then use them to create designs of their own. About 6,000 people use it in a typical month, and dozens of partner teachers bring it into their classrooms.",
      "It's a long-lived Django platform, first built by other engineers. I joined the team in 2018 adding content — background sections, new photos, smaller updates. In mid-2019 I moved on to building applications: translating the original Flash apps into JavaScript, creating new ones, and writing workbooks and tutorials.",
      "Since late 2020 I've been the primary developer, in charge of all of it — maintaining, fixing, and extending the platform and its apps, and moving it from University of Michigan servers to Fly and finally to AWS, where the Center hosts it themselves. By now I've had a hand in just about everything on the site.",
    ],
    built: [
      "Translated the platform's original Flash apps into JavaScript, and built new ones — Cornrow Curves among them",
      "Built culture-based math apps as single-page apps, in plain JavaScript and React",
      "Built cultural curriculum workbooks and tutorials for students and teachers",
      "Moved the platform from University of Michigan servers to Fly, then to AWS, where the Center self-hosts it",
      "Maintain, fix, and extend the whole platform and every app on it, as primary developer since late 2020",
      "Started in 2018 adding content — background sections, new photos, and smaller updates",
    ],
    results: [
      { value: "6k", suffix: "", label: "Active users in a typical month" },
      { value: "41", suffix: "", label: "Culture modules on the platform" },
      { value: "2018", suffix: "", label: "On the team since" },
      { value: "3", suffix: "", label: "Hosting moves, ending self-hosted" },
    ],
    screens: [
      {
        id: "home",
        label: "Homepage",
        art: ["#2a1f3a", "#7d4a6e"],
        path: "",
        src: "/work/csdt/home.jpg",
        phoneSrc: "/work/csdt/home-phone.jpg",
        alt: "CSDT homepage with culture modules grouped by math concept",
      },
      {
        id: "culture",
        label: "Cornrow Curves background",
        art: ["#221830", "#623a56"],
        path: "culture/cornrowcurves/secondary/index.html",
        src: "/work/csdt/culture.jpg",
        phoneSrc: "/work/csdt/culture-phone.jpg",
        alt: "Cornrow Curves background page on the history and math of cornrow braiding",
      },
      {
        id: "app",
        label: "Cornrow Curves app",
        art: ["#342547", "#9457c9"],
        path: "apps/CornrowCurves/cornrows.html",
        src: "/work/csdt/app.jpg",
        phoneSrc: "/work/csdt/app-phone.jpg",
        alt: "The Cornrow Curves app, where students design braid patterns with math",
      },
      {
        id: "workbook",
        label: "Workbook: AI Keepin' it Real",
        art: ["#2a1f3a", "#7d4a6e"],
        path: "workbooks/aikr_compare",
        src: "/work/csdt/workbook.jpg",
        phoneSrc: "/work/csdt/workbook-phone.jpg",
        alt: "The AI Keepin' it Real curriculum workbook, lesson one",
      },
    ],
    beforeAfter: null,
    liveUrl: "https://csdt.org",
    art: ["#2a1f3a", "#7d4a6e"],
  },
  {
    slug: "generative-justice",
    title: "Center for Generative Justice",
    tags: ["CLIENT", "RESEARCH"],
    kind: "client",
    summary:
      "The research center I've worked with, and through which I've met the other clients on this page.", // TODO(owner): rewrite with your own words
    facts: [
      { k: "Client", v: "Center for Generative Justice" },
      { k: "Location", v: "TODO(owner)" },
      { k: "Kind of work", v: "Client project" }, // TODO(owner): confirm — reconcile with the fact the site is already live
      { k: "Through", v: "Center for Generative Justice" },
      { k: "Stack", v: "TODO(owner)" },
    ],
    brief: [
      "Full write-up coming soon.", // TODO(owner): fill in
    ],
    built: ["TODO(owner): fill in — what you actually worked on"],
    results: [{ value: "—", suffix: "", label: "TODO(owner): fill in" }],
    screens: [
      { id: "home", label: "Homepage", art: ["#2b2140", "#6e3b5c"] },
      { id: "screen-2", label: "Coming soon", art: ["#241d3c", "#4a3960"] },
      { id: "screen-3", label: "Coming soon", art: ["#2b2140", "#5c3a52"] },
    ],
    beforeAfter: null,
    liveUrl: null, // TODO(owner): add live URL
    art: ["#2b2140", "#6e3b5c"],
  },
] as const;

export type Project = (typeof PROJECTS)[number];
