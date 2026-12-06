# MAINTENANCE GUIDE — Running Your Website Day to Day

How to change anything on the Meta Harbor website, in plain language.

**The golden rule:** almost everything lives in one file —

```
src/content/siteContent.ts
```

Edit it, save it, commit it on GitHub (or re-upload it), and the website
updates itself about a minute later. You never need to touch a React
component to change content.

---

## 1. How the file works

Inside `siteContent.ts` you will see groups like this:

```
brand: {
  name: "Meta Harbor",
  founder: "Ali Umer",
  ...
},
```

Rules for safe editing:

1. Change text only **between the quote marks**: `"like this"`.
2. Keep the **comma** at the end of each line.
3. To remove a list item, delete the **whole line**.
4. To add a list item, **copy an existing line**, paste it, and edit it.
5. Save → commit/upload → wait a minute → refresh the site.

If you ever see an error page after editing, the cause is almost always a
missing comma or quote — compare with the previous version (GitHub keeps
every version under the file's **History** button).

---

## 2. What lives where (field tour)

| You want to change… | Look in `siteContent.ts` for… |
| --- | --- |
| The big hero headline | `hero.headline`, `hero.headlineAccent` (the blue part — keep its spelling identical to the end of `hero.headline`), `hero.subheadline` |
| Menu bar labels | `nav.links` |
| Service descriptions | `services.metaAds`, `services.youtubeSeo`, `services.videoEditing` |
| The "what's included" chips | `metaAdsDetail.included` |
| Before/After comparison text | `beforeAfter` |
| AI research section text | `aiResearch` |
| YouTube SEO keywords | `youtubeSeoDetail.keywords` (term, volume, and bar length `pct`) |
| Video showcase entries | `showcase.videos` |
| Six-step workflow | `process.steps` |
| Weekly reporting list | `reporting.includes` |
| About text | `about` |
| Contact section | `contactSection` |
| Footer | `footer` |

---

## 3. Make the contact form live (WhatsApp / email)

Your WhatsApp number and email are already filled in, so the buttons are
live. If you ever clear them (set them to `""`), the site falls back to a
polite "being set up" note. The live fields look like this in
`siteContent.ts`:

```
contact: {
  whatsappNumber: "923001234567",   ← your number, country code first, digits only
  whatsappDisplay: "+92 300 1234567", ← how it should look on screen
  email: "ali@metaharbor.com",     ← your real email address
  emailDisplay: "ali@metaharbor.com",
  ...
}
```

The moment you save, three things change:

- The **WhatsApp button** becomes a green live chat link.
- The **Email button** becomes a working mail link.
- The **inquiry form** opens the visitor's WhatsApp or email app with their
  message pre-filled (instead of showing the "copy message" panel).

The form works in this order: if you set a `formActionUrl` it sends there;
otherwise WhatsApp; otherwise email; otherwise it shows the copy panel.

**Optional — form service:** if you'd rather receive form messages directly
in your inbox without depending on the visitor's apps, create a free account
at https://formspree.io, create a form, and paste its URL into
`contact.formActionUrl` (looks like `"https://formspree.io/f/abcdwxyz"`).

---

## 4. Videos — the full picture

### The two ways videos can live on your site

| Option | Cost | Best for | Watch out for |
| --- | --- | --- | --- |
| **MP4 in the website** (in `public/videos/`) | Free | A handful of short, small videos (under ~15 MB each) | GitHub blocks single files over **100 MB**; free hosting tiers have bandwidth allowances (Vercel's free plan includes 100 GB/month — a lot for small reels) |
| **YouTube (unlisted)** | Free | Many videos, longer videos, heavy traffic | YouTube's player look; occasional ads on embedded players |
| **Object storage** (e.g. Cloudflare R2) | Free tier ≈ 10 GB storage | Growing video libraries, full control of the player | Small one-time setup; you paste links instead of files |

**The rule of thumb:** the website itself is tiny — videos are what get
heavy. Keep each reel compressed (10–30 seconds, under 15–20 MB) and the free
setup carries you a long way. When your video library grows, move the videos
to YouTube (unlisted) or object storage and just point `src` at the links —
the website does not care where a video file lives.

### Replacing the sample reels

Each video entry in `showcase.videos`:

```
{
  id: "retail",              ← any short internal name
  title: "Summer Sale",      ← shown at the bottom of the phone screen
  subtitle: "Retail promo",  ← smaller line under the title
  tag: "Promo",              ← small label top-left of the screen
  src: "/videos/reel-02-retail.mp4",   ← the video (local file or full URL)
  poster: "/videos/reel-02-retail.jpg", ← the thumbnail shown while loading
},
```

- **Local file:** upload your MP4 + a JPG still into `public/videos/` on
  GitHub, then point `src` and `poster` at `/videos/your-file.mp4` and
  `/videos/your-file.jpg`.
- **YouTube link:** set `src` to the full YouTube URL — the phone showcase
  detects and embeds it automatically.
- **External MP4:** set `src` to the full direct link
  (`https://…/video.mp4`).

Add as many entries as you like — copy a whole `{ … },` block and edit it.
Reorder them by moving blocks; the phone showcase adapts automatically.

### Making a poster image

A poster is just a still frame. Easiest way: play your video, pause on a good
frame, take a screenshot, crop it to 9:16, save as JPG, upload. Keep it small
(under ~200 KB).

---

## 5. Images

- Upload into `public/images/` on GitHub.
- Reference anywhere as `/images/your-image.jpg`.
- The **social share preview** (`og.jpg`, seen when the link is pasted into
  WhatsApp/Facebook) is the file `public/og.jpg` — replace it with a
  1200×630 JPG if you want a custom one.

---

## 6. Text styling notes

- The site uses `"…"` curly quotes automatically only if you type them — plain
  straight quotes are fine everywhere.
- `·` (the middle dot) is used in several labels; you can copy it from
  elsewhere in the file if needed.

---

## 7. Common changes, worked out

**"I want to change the hero sub-headline."**
→ `hero.subheadline` → commit → done.

**"I want 6 videos in the phone."**
→ Add a sixth `{ … },` block in `showcase.videos` with its own `src`/`poster`
(pointing at a YouTube link is fine too).

**"I want to change the weekly report list."**
→ `reporting.includes` — remove or add lines.

**"My friend says the site looks broken on his phone."**
→ Ask them to hard-refresh (pull to refresh, or clear the browser cache).
Deployed sites update within a minute or two of a commit.

**"I broke the file / the build fails."**
→ Open the file on GitHub → **History** → open the last working version →
copy it back, or re-upload the original `siteContent.ts` from the delivered
zip.

---

## 8. Honesty guardrails (please keep)

Every simulated dashboard on the site is labeled "Sample data". That label —
and the absence of invented clients, testimonials, or results — is the trust
position of the whole site. When you edit, keep those labels and the footer
honesty note intact.
