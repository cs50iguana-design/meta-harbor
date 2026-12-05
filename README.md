# Meta Harbor — Website Source Code

The portfolio website of **Meta Harbor** — independent, AI-assisted advertising management by Ali Umer.

**Smarter Advertising. Better Creative. Informed Decisions.**

---

## What is this?

A single-page website built with:

| Piece        | What it is                                                        |
| ------------ | ----------------------------------------------------------------- |
| Next.js      | The framework the website runs on (free, industry standard)       |
| Tailwind CSS | The styling system (colors, spacing, typography)                  |
| Framer Motion | The animation library (dashboards, transitions, micro-interactions) |

There are **no other frameworks** — deliberately lean.

---

## Where do I change things?

Almost everything you will ever want to change lives in **one file**:

```
src/content/siteContent.ts
```

Text, headlines, service descriptions, contact details, video links, section
headings — all in one clearly commented file. Open
**[MAINTENANCE-GUIDE.md](MAINTENANCE-GUIDE.md)** for a plain-language tour of
every field.

---

## Quick start (for reference)

You do not need this to publish — GitHub + Vercel do the work.
Only useful if you want to run the site on your own computer:

```bash
npm install     # fetch the building blocks (one time)
npm run dev     # start the site at http://localhost:3000
```

---

## Guides

- **[DEPLOYMENT-GUIDE.md](DEPLOYMENT-GUIDE.md)** — put the website online,
  step by step, for free (GitHub + Vercel).
- **[MAINTENANCE-GUIDE.md](MAINTENANCE-GUIDE.md)** — change text, videos,
  images, contact info after launch.

---

## Project structure (for reference)

```
meta-harbor/
├── src/
│   ├── app/               Next.js entry points (layout, page, styles)
│   ├── components/        One file per section of the website
│   ├── content/
│   │   └── siteContent.ts ← ALL your editable content lives here
│   └── lib/               Small helpers + the fictional demo data
├── public/
│   ├── videos/            The sample reels (MP4 + poster images)
│   └── og.jpg             The social share preview image
├── DEPLOYMENT-GUIDE.md
├── MAINTENANCE-GUIDE.md
└── package.json           The list of building blocks (rarely touched)
```

---

## Honesty policy

Every dashboard and metric shown on the website is a **fictional, clearly
labeled demonstration** of the working process — never a claim of client
results. Keep it that way: the site sells the quality of the process.
