/* ============================================================================
   META HARBOR — WEBSITE CONTENT FILE  (YOUR CONTROL PANEL)
   ----------------------------------------------------------------------------
   Everything you might want to change lives in this ONE file:
   text, headlines, section headings, video links, contact details.

   HOW TO EDIT (no coding needed):
   1. Change the text between the quote marks      "like this"
   2. Save the file and re-upload it (see MAINTENANCE-GUIDE.md)
   3. The website updates automatically

   RULES:
   - Keep the surrounding quote marks " "
   - Keep the comma at the end of each line (except the last line in a list)
   - To add a list item: copy an existing line, paste it, then edit it
   - To remove a list item: delete the whole line

   Every field is explained in plain language in MAINTENANCE-GUIDE.md.
============================================================================ */

export const site = {

  /* ------------------------------------------------------------------
     BRAND — your identity
  ------------------------------------------------------------------ */
  brand: {
    name: "Meta Harbor",
    founder: "Ali Umer",
    role: "Founder — Advertising & Creative",
    tagline: "Smarter Advertising. Better Creative. Informed Decisions.",
  },

  /* ------------------------------------------------------------------
     CONTACT — paste your real details here when ready.

     whatsappNumber: international format, digits only.
         Example: "923001234567"  (Pakistan) or "971501234567" (UAE)
     email: your real email address.  Example: "ali@metaharbor.com"

     While either is left empty (""), the site shows a polite
     "being set up" note and visitors use the inquiry form instead.
  ------------------------------------------------------------------ */
  contact: {
    whatsappNumber: "923297409057",
    whatsappDisplay: "+923297409057",
    email: "aliumer.labs@gmail.com",
    emailDisplay: "aliumer.labs@gmail.com",
    location: "Pakistan — working with clients worldwide",
    responseNote: "I aim to reply within one business day.",
    pendingNote:
      "WhatsApp and email links are being set up — please use the inquiry form for now.",

    /* Optional: a form service URL (e.g. https://formspree.io/f/xxxxx).
       Leave "" to use the built-in mail/WhatsApp handoff. */
    formActionUrl: "",
  },

  /* ------------------------------------------------------------------
     NAVIGATION — the menu bar at the top of the page
  ------------------------------------------------------------------ */
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Meta Ads", href: "#meta-ads" },
      { label: "YouTube SEO", href: "#youtube-seo" },
      { label: "Creative", href: "#creative" },
      { label: "Process", href: "#process" },
      { label: "About", href: "#about" },
    ],
    ctaLabel: "Get in touch",
  },

  /* ------------------------------------------------------------------
     HERO — the first screen visitors see
  ------------------------------------------------------------------ */
  hero: {
    eyebrow: "Independent · AI-assisted · Strategy-first",
    headlineLine1: "Smarter Advertising.",
    headlineLine2: "Better Creative.",
    headlineLine3: "Informed Decisions.",
    subheadline:
      "AI-assisted advertising management, research, and creative production — designed around your business objectives.",
    primaryCtaLabel: "Start a conversation",
    secondaryCtaLabel: "See how I work",
    principles: [
      "Strategy first",
      "Research-driven",
      "Transparent reporting",
    ],
    heroCardNote: "Illustrative demo",
  },

  /* ------------------------------------------------------------------
     SERVICES — the three service cards (Meta Ads is the flagship)
  ------------------------------------------------------------------ */
  services: {
    eyebrow: "Services",
    heading: "Three disciplines. One standard.",
    intro:
      "Meta Harbor is a one-person practice — every service is delivered personally, with AI-assisted research behind the strategy.",
    metaAds: {
      badge: "Flagship Service",
      title: "Meta Ads Management",
      description:
        "Full management of Facebook and Instagram advertising — from strategy and audience research to campaign builds, monitoring, and weekly reporting.",
      features: [
        "Facebook & Instagram Ads",
        "Campaign strategy & planning",
        "Audience & geographic research",
        "Competitor ad research",
        "Monitoring & optimization",
        "Budget allocation & analysis",
      ],
      ctaLabel: "Explore the flagship",
    },
    youtubeSeo: {
      title: "YouTube SEO",
      description:
        "Making your channel and videos easier to find — keyword research, optimized titles and descriptions, and content strategy that supports discoverability.",
      features: [
        "Channel & video SEO",
        "Keyword research",
        "Competitor channel analysis",
        "Title & description optimization",
      ],
      ctaLabel: "See the approach",
    },
    videoEditing: {
      title: "Short-Form Video Editing",
      description:
        "Scroll-stopping vertical video: Reels, promotional cuts, and advertising creatives — including AI-assisted production from your raw footage.",
      features: [
        "Instagram & Facebook Reels",
        "Promotional videos",
        "Ad creatives",
        "AI-assisted enhancement",
      ],
      ctaLabel: "Watch the samples",
    },
  },

  /* ------------------------------------------------------------------
     META ADS FLAGSHIP SECTION — the deep-dive below the service cards
  ------------------------------------------------------------------ */
  metaAdsDetail: {
    eyebrow: "Flagship Service",
    heading: "Meta Ads, managed end-to-end",
    intro:
      "From the first conversation to the weekly report — one structured workflow, applied to every campaign.",
    includedLabel: "What's included",
    included: [
      "Facebook & Instagram Ads management",
      "Meta Business Suite & Ads Manager setup",
      "Campaign planning & strategy",
      "Business objective analysis",
      "Target market understanding",
      "Audience demographics research",
      "Geographic targeting research",
      "Competitor advertising research",
      "Campaign monitoring & optimization",
      "Budget allocation & performance analysis",
      "Weekly performance reporting",
    ],
    processStripLabel: "The six-step workflow",
    processStripNote: "See the full workflow below",
    dashboardBadge: "Illustrative demonstration — fictional data",
  },

  /* ------------------------------------------------------------------
     BEFORE / AFTER — the interactive campaign comparison
  ------------------------------------------------------------------ */
  beforeAfter: {
    eyebrow: "Campaign Visualization",
    heading: "Structure changes everything",
    intro:
      "An interactive illustration of what structured campaign management looks like. Drag the divider to compare.",
    beforeLabel: "Before — unmanaged",
    afterLabel: "After — structured & monitored",
    beforePoints: [
      "Audience: everyone, 18–65+",
      "One ad set for every objective",
      "No conversion tracking",
      "Budget spread thin",
      "Creatives reused page posts",
      "Reviewed once a month",
    ],
    afterPoints: [
      "Audiences researched & segmented",
      "Structure by campaign objective",
      "Pixel & events verified",
      "Budgets allocated by performance",
      "Creative direction per placement",
      "Monitored & optimized weekly",
    ],
    beforeKpis: [
      { label: "CTR", value: "0.9%", dir: "down" },
      { label: "CPC", value: "$1.84", dir: "up" },
      { label: "Structure", value: "1 mixed", dir: "flat" },
    ],
    afterKpis: [
      { label: "CTR", value: "2.3%", dir: "up" },
      { label: "CPC", value: "$1.06", dir: "down" },
      { label: "Structure", value: "3 focused", dir: "up" },
    ],
    beforeStatuses: [
      { name: "ad set 1", note: "unreviewed · 12d" },
      { name: "ad set 1 copy", note: "unreviewed · 12d" },
      { name: "new ad set (2)", note: "unreviewed · 26d" },
      { name: "test final FINAL", note: "unreviewed · 26d" },
    ],
    afterTree: [
      {
        campaign: "MH — Conversions",
        adSets: ["Prospecting", "Retargeting", "Lookalike 1%"],
      },
    ],
    caption:
      "Illustrative comparison — all metrics are fictional demonstration values, not client results.",
  },

  /* ------------------------------------------------------------------
     AI-ASSISTED RESEARCH — the animated workflow section
  ------------------------------------------------------------------ */
  aiResearch: {
    eyebrow: "Research & Strategy",
    heading: "Decisions informed by research, not guesswork",
    intro:
      "AI-assisted tools widen the lens — competitor research, market data, audience insights, and campaign numbers become inputs for clearer strategy.",
    hubLabel: "AI-assisted analysis",
    inputs: [
      {
        title: "Business objectives",
        desc: "Goals, offers, constraints, market",
      },
      {
        title: "Competitor research",
        desc: "Ads, angles, offers in your market",
      },
      {
        title: "Audience insights",
        desc: "Demographics, behavior, geography",
      },
      {
        title: "Campaign data",
        desc: "Spend, results, learnings each week",
      },
    ],
    outputs: [
      {
        title: "Advertising strategy",
        desc: "Structure, budgets, targeting plan",
      },
      {
        title: "Creative direction",
        desc: "Angles, hooks, formats per placement",
      },
      {
        title: "Reporting & next steps",
        desc: "What worked, what to test next",
      },
    ],
    uses: [
      "Competitor research",
      "Market research",
      "Audience analysis",
      "Content research",
      "Strategy development",
      "Data analysis & reporting",
    ],
    disclaimer:
      "AI here means faster, broader research and cleaner analysis — not automated decisions. It does not guarantee business results. Strategy, judgment, and execution stay human.",
  },

  /* ------------------------------------------------------------------
     YOUTUBE SEO — the simulator section
  ------------------------------------------------------------------ */
  youtubeSeoDetail: {
    eyebrow: "YouTube SEO",
    heading: "Easier to find. Easier to choose.",
    intro:
      "Search behavior decides which videos get watched. YouTube SEO aligns your titles, descriptions, and topics with what your audience is actually searching for.",
    simNote: "Simulated interface — rankings can never be guaranteed.",
    searchQueries: [
      "how to run facebook ads",
      "youtube seo checklist",
      "reels editing tips",
    ],
    resultsHeading: "Simulated search results",
    keywordsHeading: "Keyword research",
    keywords: [
      { term: "how to run facebook ads", volume: "22k", pct: 100 },
      { term: "meta ads tutorial", volume: "9.4k", pct: 43 },
      { term: "youtube seo checklist", volume: "6.1k", pct: 28 },
      { term: "reels editing tips", volume: "4.8k", pct: 22 },
      { term: "ad creative ideas", volume: "3.9k", pct: 18 },
    ],
    competitorsHeading: "Competitor channels",
    competitors: [
      { channel: "Competitor A", subs: "128k", avgViews: "18.2k", gap: "no upload in 21 days" },
      { channel: "Competitor B", subs: "86k", avgViews: "9.7k", gap: "shorts only" },
      { channel: "Competitor C", subs: "41k", avgViews: "6.3k", gap: "no SEO titles" },
    ],
    checklistHeading: "Optimization checklist",
    checklist: [
      "Keyword-rich titles",
      "Descriptions & tags",
      "Chapters & timestamps",
      "Custom thumbnails",
      "End screens & cards",
    ],
    scoreLabel: "Optimization score",
  },

  /* ------------------------------------------------------------------
     CREATIVE SHOWCASE — the smartphone video section
     Replace src/poster with your own video links any time.
     YouTube embeds are also supported: set src to a full YouTube URL.
  ------------------------------------------------------------------ */
  showcase: {
    eyebrow: "Creative Production",
    heading: "Short-form video, built to stop the scroll",
    intro:
      "Vertical video done deliberately — clean cuts, considered pacing, and creative direction made for Reels placements.",
    features: [
      "Instagram & Facebook Reels editing",
      "Short promotional videos",
      "Business advertising creatives",
      "Editing your raw footage",
      "AI-assisted production & enhancement",
    ],
    note:
      "Placeholder concept reels shown — client work replaces these in one file edit.",
    videos: [
      {
        id: "brand",
        title: "Brand Concept",
        subtitle: "Motion typography · 9:16",
        tag: "Concept",
        src: "/videos/reel-01-brand.mp4",
        poster: "/videos/reel-01-brand.jpg",
      },
      {
        id: "retail",
        title: "Summer Sale",
        subtitle: "Retail promo · 9:16",
        tag: "Promo",
        src: "/videos/reel-02-retail.mp4",
        poster: "/videos/reel-02-retail.jpg",
      },
      {
        id: "cafe",
        title: "Grand Opening",
        subtitle: "Café launch · 9:16",
        tag: "Promo",
        src: "/videos/reel-03-cafe.mp4",
        poster: "/videos/reel-03-cafe.jpg",
      },
      {
        id: "fitness",
        title: "Get Moving",
        subtitle: "Fitness offer · 9:16",
        tag: "Offer",
        src: "/videos/reel-04-fitness.mp4",
        poster: "/videos/reel-04-fitness.jpg",
      },
      {
        id: "realestate",
        title: "New Listing",
        subtitle: "Real estate · 9:16",
        tag: "Listing",
        src: "/videos/reel-05-realestate.mp4",
        poster: "/videos/reel-05-realestate.jpg",
      },
    ],
  },

  /* ------------------------------------------------------------------
     PROCESS — the six-step workflow
  ------------------------------------------------------------------ */
  process: {
    eyebrow: "The Workflow",
    heading: "Six steps, every campaign",
    intro:
      "A repeatable working method — transparent at every stage, so you always know what is happening and why.",
    steps: [
      {
        title: "Understand the business",
        description:
          "Your goals, product, market, and constraints — the campaign is built around the business, not the other way around.",
      },
      {
        title: "Research the market",
        description:
          "Competitor advertising, audience demographics, and geography — researched with AI-assisted tools.",
      },
      {
        title: "Develop the strategy",
        description:
          "Campaign structure, budget allocation, and targeting plan — written down before anything goes live.",
      },
      {
        title: "Build the campaigns",
        description:
          "Ads Manager setup, tracking verification, and creative builds — structured for clean measurement.",
      },
      {
        title: "Monitor & optimize",
        description:
          "Regular monitoring with deliberate iterations — budget shifts, creative tests, audience refinements.",
      },
      {
        title: "Report performance",
        description:
          "A clear weekly report with observations and recommended next steps — no jargon, no vanity metrics.",
      },
    ],
    loopNote: "Then it repeats — optimize, iterate, improve.",
  },

  /* ------------------------------------------------------------------
     WEEKLY REPORTING
  ------------------------------------------------------------------ */
  reporting: {
    eyebrow: "Weekly Reporting",
    heading: "Every week, a clear picture",
    intro:
      "No waiting for month-end summaries. You receive a performance report every week, written to be understood.",
    includes: [
      "Campaign spending",
      "Impressions & reach",
      "Click-through rate",
      "Cost per click",
      "Conversions — where tracking is configured",
      "Performance observations",
      "Recommendations & next steps",
    ],
    note: "Conversions are reported where tracking is configured on your end — I help set that up.",
    reportBadge: "Illustrative sample",
  },

  /* ------------------------------------------------------------------
     ABOUT — you and the working model
  ------------------------------------------------------------------ */
  about: {
    eyebrow: "About",
    heading: "One person. Full ownership.",
    paragraphs: [
      "Meta Harbor is run by me, Ali Umer. It is not an agency — there is no account manager, no layers, and no hand-offs. The person you talk to is the person doing the work.",
      "I combine hands-on Meta Ads management with an AI-assisted research workflow. That means broader competitor research, faster market analysis, and cleaner reporting — without agency overhead.",
      "The trade-off is honest: an independent practice is judged by the quality of its process, and that is exactly what this website shows you.",
    ],
    honestTitle: "An honest note",
    honestBody:
      "Meta Harbor is a new, independent practice. You will not find borrowed portfolios or inflated claims here — the dashboards on this site are clearly labeled demonstrations of the working method. Results depend on your offer, market, and budget; what I commit to is transparent process and honest weekly reporting.",
    modelChips: [
      "Direct collaboration",
      "No agency overhead",
      "AI-assisted research",
    ],
  },

  /* ------------------------------------------------------------------
     CONTACT SECTION
  ------------------------------------------------------------------ */
  contactSection: {
    eyebrow: "Contact",
    heading: "Let's talk about your advertising",
    intro:
      "Tell me about your business and what you want advertising to do for it — a short note is enough to start.",
    interests: [
      "Meta Ads Management",
      "YouTube SEO",
      "Short-form video editing",
      "Not sure yet — let's talk",
    ],
    submitLabel: "Prepare message",
    preparedNote:
      "Your message is ready below. Contact links are being set up — copy it and send it from your email or WhatsApp app.",
    copiedNote: "Copied — paste it anywhere.",
    formNameLabel: "Your name",
    formBusinessLabel: "Business name (optional)",
    formEmailLabel: "Your email",
    formInterestLabel: "Interested in",
    formMessageLabel: "What do you want advertising to do for your business?",
  },

  /* ------------------------------------------------------------------
     FOOTER
  ------------------------------------------------------------------ */
  footer: {
    honestyNote:
      "All dashboards, metrics, and rankings on this website are illustrative demonstrations of the working process — not client results or performance guarantees.",
    rights: "Meta Harbor",
  },
};

/* The TypeScript type is derived automatically — do not edit below. */
export type SiteContent = typeof site;
