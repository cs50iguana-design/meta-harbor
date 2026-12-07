/* ============================================================================
   SHOWCASE DATA — the sample campaigns shown in the two phone mockups.

   The ad creatives live in /public/images/ads/ as SVG files (raster photos
   wrapped in SVG so they ship with the repository).
   The video clips live in /public/videos/ — to show your own videos, just
   replace those files (same names) or extend the list below.
============================================================================ */

export type FeedAd = {
  id: string;
  platform: "instagram" | "facebook";
  handle: string;
  avatar: string;
  primaryText: string;
  creative: string;
  headline: string;
  cta: string;
  likes: string;
  /* Facebook link card */
  domain?: string;
  comments?: string;
  shares?: string;
};

export type ReelAd = {
  id: string;
  handle: string;
  avatar: string;
  creative: string;
  caption: string;
  music: string;
  cta: string;
  likes: string;
};

/* Instagram feed placement */
export const instagramAd: FeedAd = {
  id: "ig-salon",
  platform: "instagram",
  handle: "velvetco.salon",
  avatar: "/images/ads/avatar-velvet.svg",
  primaryText: "Fresh colour for the new season — 20% off your first visit this week.",
  creative: "/images/ads/salon-feed.svg",
  headline: "20% off your first visit",
  cta: "Book now",
  likes: "2,418",
};

/* Facebook feed placement */
export const facebookAd: FeedAd = {
  id: "fb-restaurant",
  platform: "facebook",
  handle: "Cedar & Coal Kitchen",
  avatar: "/images/ads/avatar-cedar.svg",
  primaryText: "Friday Family Feast is back — one platter, everyone happy, 20% off all week.",
  creative: "/images/ads/restaurant-feed.svg",
  headline: "Friday Family Feast — 20% off",
  cta: "Order now",
  likes: "1,206",
  domain: "cedarandcoalkitchen.com",
  comments: "94",
  shares: "37",
};

/* Reels placement — cycles vertically inside the phone */
export const reelAds: ReelAd[] = [
  {
    id: "reel-gym",
    handle: "ironworks.fit",
    avatar: "/images/ads/gym-reel.svg",
    creative: "/images/ads/gym-reel.svg",
    caption: "New year energy. No joining fee this month — link in bio.",
    music: "Push It — Original Audio",
    cta: "Learn more",
    likes: "8,934",
  },
  {
    id: "reel-salon",
    handle: "velvetco.salon",
    avatar: "/images/ads/salon-reel.svg",
    creative: "/images/ads/salon-reel.svg",
    caption: "Glow-up season. 20% off your first visit, this month only.",
    music: "Soft Glow — Velvet & Co.",
    cta: "Learn more",
    likes: "6,412",
  },
  {
    id: "reel-cafe",
    handle: "grounded.coffee",
    avatar: "/images/ads/cafe-reel.svg",
    creative: "/images/ads/cafe-reel.svg",
    caption: "Two cups, one price. Buy one, get one free before 11 am.",
    music: "Morning Pour — Grounded",
    cta: "Learn more",
    likes: "4,857",
  },
];

/* Short-form video clips for the editing showcase.
   Poster images keep the phone light — videos stream on demand. */
export type Clip = {
  id: string;
  title: string;
  tag: string;
  src: string;
  poster: string;
  meta: string;
};

export const clips: Clip[] = [
  {
    id: "brand",
    title: "Brand concept",
    tag: "Concept",
    src: "/videos/reel-01-brand.mp4",
    poster: "/videos/reel-01-brand.jpg",
    meta: "0:06 · 9:16",
  },
  {
    id: "retail",
    title: "Summer sale",
    tag: "Promo",
    src: "/videos/reel-02-retail.mp4",
    poster: "/videos/reel-02-retail.jpg",
    meta: "0:06 · 9:16",
  },
  {
    id: "cafe",
    title: "Grand opening",
    tag: "Launch",
    src: "/videos/reel-03-cafe.mp4",
    poster: "/videos/reel-03-cafe.jpg",
    meta: "0:06 · 9:16",
  },
  {
    id: "fitness",
    title: "Get moving",
    tag: "Offer",
    src: "/videos/reel-04-fitness.mp4",
    poster: "/videos/reel-04-fitness.jpg",
    meta: "0:06 · 9:16",
  },
  {
    id: "realestate",
    title: "New listing",
    tag: "Listing",
    src: "/videos/reel-05-realestate.mp4",
    poster: "/videos/reel-05-realestate.jpg",
    meta: "0:06 · 9:16",
  },
];
