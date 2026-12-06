/* ============================================================================
   META HARBOR — WEBSITE CONTENT FILE  (YOUR CONTROL PANEL)
   ----------------------------------------------------------------------------
   Everything you might want to change lives in this ONE file:
   text, headlines, section headings and contact details.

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
    tagline: "Meta Ads · YouTube SEO · Short-form video",
  },

  /* ------------------------------------------------------------------
     CONTACT — your real details.

     whatsappNumber: international format, digits only.
     email: your real email address.
  ------------------------------------------------------------------ */
  contact: {
    whatsappNumber: "923297409057",
    whatsappDisplay: "+92 329 7409057",
    waPrefill: "Hi Ali, I want to talk about my marketing.",
    email: "aliumer.labs@gmail.com",
    responseNote: "I reply within one business day.",
  },

  /* ------------------------------------------------------------------
     NAVIGATION — the menu bar at the top of the page
  ------------------------------------------------------------------ */
  nav: {
    links: [
      { label: "Services", href: "#services" },
      { label: "Work", href: "#work" },
      { label: "Reporting", href: "#reporting" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    whatsappLabel: "WhatsApp",
  },

  /* ------------------------------------------------------------------
     HERO — the first screen visitors see
  ------------------------------------------------------------------ */
  hero: {
    eyebrow: "Meta Ads · YouTube SEO · Short-form video",
    headline: "Turn your marketing into ",
    headlineAccent: "measurable growth.",
    subheadline:
      "I plan and run Meta ad campaigns, YouTube SEO and short-form video for small businesses, with numbers you can actually check.",
    primaryCtaLabel: "Start a conversation",
    secondaryCtaLabel: "See the services",
    snapshot: {
      title: "Campaign snapshot",
      sub: "Last 8 weeks",
      badge: "Demo data",
      kpis: [
        { label: "ROAS", value: "3.4x", delta: "12%", dir: "up" },
        { label: "Cost / purchase", value: "$11.40", delta: "8%", dir: "down" },
        { label: "Purchases", value: "168", delta: "21%", dir: "up" },
      ],
    },
  },

  /* ------------------------------------------------------------------
     SERVICES — the three services (Meta Ads is the flagship)
  ------------------------------------------------------------------ */
  services: {
    eyebrow: "Services",
    heading: "Three services, end to end",
    intro: "Meta Ads is the core. YouTube SEO and short-form video support it.",
    flagshipBadge: "Main service",
    flagship: {
      title: "Meta Ads",
      description:
        "Campaign strategy, daily management and creative testing for Facebook and Instagram ads.",
      features: [
        "Strategy and campaign structure",
        "Daily management and optimisation",
        "Creative testing and weekly reporting",
      ],
    },
    youtube: {
      title: "YouTube SEO",
      description:
        "Keyword research, video optimisation and titles that help your videos get found.",
    },
    video: {
      title: "Reels & video editing",
      description: "Short-form videos and ad creatives, edited for mobile feeds.",
    },
  },

  /* ------------------------------------------------------------------
     WORK — the two phone mockups (sample campaigns)
  ------------------------------------------------------------------ */
  work: {
    eyebrow: "Work",
    heading: "Sample campaigns",
    intro: "Sample ads and short-form edits, built to show the format.",
    ads: {
      tabs: [
        { id: "instagram", label: "Instagram" },
        { id: "facebook", label: "Facebook" },
        { id: "reels", label: "Reels" },
      ],
      captions: {
        instagram: "Feed placement · Instagram",
        facebook: "Feed placement · Facebook",
        reels: "Reels placement",
      },
      sponsoredLabel: "Sponsored",
    },
    edits: {
      caption: "Hover or swipe to watch the next clip",
      tapNote: "Swipe inside the phone to browse the clips",
    },
  },

  /* ------------------------------------------------------------------
     WORKFLOW — the four-step strip
  ------------------------------------------------------------------ */
  workflow: {
    eyebrow: "How it works",
    heading: "From first chat to running ads",
    intro: "The same four steps, every campaign.",
    steps: [
      {
        title: "Your business",
        description:
          "A short chat about what you sell, who buys it and where you want it to go.",
      },
      {
        title: "Market research",
        description:
          "Audience, competitor and market research, assisted by AI tools.",
      },
      {
        title: "Campaign design",
        description:
          "Campaign structure, creatives and budgets — written down before anything goes live.",
      },
      {
        title: "Ads running",
        description: "Managed and optimised daily, with a clear report every week.",
        liveLabel: "LIVE",
      },
    ],
  },

  /* ------------------------------------------------------------------
     WHY META HARBOR — the About section
  ------------------------------------------------------------------ */
  why: {
    eyebrow: "About",
    heading: "Why Meta Harbor",
    items: [
      {
        lead: "You talk to the person doing the work",
        body: "No account managers, no hand-offs. Your questions get answered the same day.",
      },
      {
        lead: "One clear report, every week",
        body: "Spend, results and next steps in plain language, delivered every Friday.",
      },
      {
        lead: "Three services, one focus",
        body: "Meta Ads is the core. YouTube SEO and short-form video feed into it.",
      },
    ],
  },

  /* ------------------------------------------------------------------
     REPORTING — the sample weekly dashboard
  ------------------------------------------------------------------ */
  reporting: {
    eyebrow: "Reporting",
    heading: "What reporting looks like",
    intro: "A sample of the weekly numbers every client gets.",
    title: "Weekly performance",
    sub: "Last 8 weeks",
    badge: "Demo data",
    kpis: [
      { label: "Spend", value: "$1,910", delta: "on plan", dir: "flat" },
      { label: "Revenue", value: "$6,480", delta: "17%", dir: "up" },
      { label: "ROAS", value: "3.4x", delta: "12%", dir: "up" },
    ],
    campaigns: [
      { name: "MH · Conversions", status: "Active" },
      { name: "MH · Retargeting", status: "Active" },
      { name: "MH · Broad test", status: "Learning" },
    ],
  },

  /* ------------------------------------------------------------------
     CONTACT SECTION
  ------------------------------------------------------------------ */
  contactSection: {
    eyebrow: "Contact",
    heading: "Start a conversation",
    intro:
      "Tell me what you sell and where you want to take it. I reply within one business day.",
    formNameLabel: "Your name",
    formBusinessLabel: "Business name",
    formBusinessOptional: "(optional)",
    formEmailLabel: "Your email",
    formInterestLabel: "Interested in",
    interests: [
      "Meta Ads management",
      "YouTube SEO",
      "Short-form video editing",
      "Not sure yet",
    ],
    formMessageLabel: "What do you want advertising to do for your business?",
    submitLabel: "Send message",
    formNote: "Sends through WhatsApp or your email app, whichever you prefer.",
    preparedNote: "Message ready — opening your email app with it pre-filled.",
  },

  /* ------------------------------------------------------------------
     FOOTER
  ------------------------------------------------------------------ */
  footer: {
    honestyNote: "Sample data shown throughout — not client results.",
  },
};

/* The TypeScript type is derived automatically — do not edit below. */
export type SiteContent = typeof site;
