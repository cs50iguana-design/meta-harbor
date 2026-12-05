# DEPLOYMENT GUIDE — Put Your Website Online (Free)

This guide takes you from zero to a live website at a real public address.
Follow it top to bottom. No programming knowledge is needed.

**What you need:** an email address and about 20–30 minutes.

---

## Step 1 — Create a GitHub account (if you don't have one)

GitHub is a free website that stores your website's source code.

1. Go to **https://github.com/signup**
2. Enter your email, create a password, and pick a username
   (for example `aliumer` or `metaharbor` — it becomes part of your public profile).
3. Verify your email when GitHub asks you to.
4. Stay logged in — we will use GitHub again in a moment.

---

## Step 2 — Create a new repository (your website's folder)

A "repository" is a project folder on GitHub.

1. Click the **+** icon at the top-right of GitHub, then **New repository**.
2. Repository name: **`meta-harbor`** (or any name you like).
3. Leave it **Public** (Vercel's free plan needs public repositories for hobby projects).
4. Do **not** tick "Add a README file" (this project already has one).
5. Click **Create repository**.
6. You will land on an empty repository page. Keep this tab open — Step 3 happens here.

---

## Step 3 — Upload the website source code

1. Unzip the **meta-harbor-source.zip** file you received (right-click → Extract All).
   If you received the files unzipped, skip this.
2. On the empty repository page, click the link that says
   **"uploading an existing file"**.
3. Open the extracted folder. Select **everything inside it** — every file and
   folder (`src`, `public`, `package.json`, `README.md`, the guides, etc.) — and
   drag them all onto the GitHub upload area.
   ⚠️ Upload the **contents** of the folder, not the folder itself.
   GitHub should show `package.json` at the top of the file list.
4. Wait until every file shows a green check or stops uploading.
5. Scroll down, click **Commit changes**.

You now have your website code on GitHub. From here on, the site updates
itself whenever you change files on GitHub.

---

## Step 4 — Connect GitHub to Vercel (one time)

Vercel is a free hosting service that turns your code into a live website and
re-publishes it automatically whenever you change anything.

1. Go to **https://vercel.com** and click **Sign Up**.
2. Choose **Continue with GitHub** and authorize Vercel to read your
   repositories. (This is the connection — done once, it lasts.)
3. Vercel asks you to create a team — the free/Hobby option is fine.

---

## Step 5 — Deploy the website

1. In Vercel, click **Add New… → Project**.
2. Find **meta-harbor** in the repository list and click **Import**.
3. Vercel detects it is a Next.js project automatically. Do not change any
   settings — the defaults are correct.
4. Click **Deploy**.
5. Wait about 1–2 minutes while Vercel builds the site.
   You will see a success screen with confetti.

---

## Step 6 — Get your public website URL

1. On the success screen, click **Continue to Dashboard**.
2. At the top you will see your live address, something like:
   **`meta-harbor.vercel.app`** (or with a random suffix).
3. Click **Visit** to see it live. This URL is your public website — share it
   with anyone, anywhere. It works on phones, tablets, and computers.

That's it — your website is live, for $0 per month.

---

## Step 7 — Update the website after launch

Two ways to change things:

**The easy way (recommended):**

1. Open your repository on GitHub: `github.com/YOUR-NAME/meta-harbor`
2. Navigate to `src/content/siteContent.ts` and click the **pencil icon**
   (Edit) at the top-right of the file preview.
3. Change the text you want (keep the surrounding `"quote marks"`).
4. Scroll down and click **Commit changes**.
5. About a minute later, Vercel rebuilds the site automatically — refresh
   your live URL and the change is there.

**Using the zip again:** edit on your computer and re-upload changed files
through GitHub's upload page. Same result.

---

## Step 8 — Add or replace videos and images

All videos are listed in `src/content/siteContent.ts` under `showcase.videos`.
Each entry looks like this:

```
{
  id: "retail",
  title: "Summer Sale",
  subtitle: "Retail promo · 9:16",
  tag: "Promo",
  src: "/videos/reel-02-retail.mp4",
  poster: "/videos/reel-02-retail.jpg",
},
```

**To use your own MP4 file:**

1. In GitHub, open the `public/videos` folder → **Add file → Upload files**.
2. Drag in your MP4 (keep it small — ideally under 15–20 MB per video, see
   MAINTENANCE-GUIDE.md for the full video-hosting picture).
3. Upload a poster image (a JPG still of the video) the same way.
4. Edit `siteContent.ts` to point to the new files:

```
src: "/videos/your-video.mp4",
poster: "/videos/your-video.jpg",
```

5. Commit — the site updates itself.

**To use a YouTube video instead:** set `src` to the full YouTube link, e.g.
`src: "https://youtube.com/watch?v=XXXXXXX"` — the phone showcase detects
YouTube links automatically and embeds them.

**To use a video hosted somewhere else:** set `src` to the full direct MP4
link, e.g. `src: "https://storage.example.com/my-reel.mp4"`.

**Images** work the same way: upload into `public/images/` and reference as
`/images/your-image.jpg`.

---

## Step 9 — Change text and contact information

Everything visible on the site is in **`src/content/siteContent.ts`**:
headlines, service descriptions, your WhatsApp number, your email, the
navigation labels, the footer note. See **MAINTENANCE-GUIDE.md** for a field-by-field
tour and the three ways to make the contact form live.

---

## Step 10 — Troubleshooting

| Problem | What to check |
| --- | --- |
| **Build fails on Vercel** | Open the build log (Dashboard → your project → the failed deployment). The most common cause: an accidental deleted comma or quote in `siteContent.ts`. Compare with the original file. |
| **"Invalid Next.js response" / blank page** | Make sure the whole folder was uploaded, especially `package.json` at the top level — not inside another folder. |
| **Video does not play** | Check the filename in `src` matches the uploaded file exactly (case-sensitive: `Reel.mp4` ≠ `reel.mp4`). Check the file size — GitHub rejects files over 100 MB. |
| **Changes not showing** | Wait 1–2 minutes (Vercel rebuilds automatically). Then hard-refresh: Ctrl/Cmd + Shift + R. |
| **Uploaded folder instead of files** | If GitHub shows a single folder like `meta-harbor/` at the top level, the build will fail. Delete the repository and re-upload the *contents*. |
| **Want to undo a change** | GitHub keeps every version: open the file → **History** → restore an older version. |
| **Everything is broken** | You can always re-upload the original source zip files over the changed ones, and the site returns to the delivered state. |

---

## Optional — Your own domain (e.g. `metaharbor.com`)

The free `*.vercel.app` address works forever. If you later want your own
name:

1. Buy a domain (~US$10/year) from any registrar (Namecheap, Cloudflare, GoDaddy…).
2. In Vercel: Dashboard → your project → **Settings → Domains** → enter your
   domain name.
3. Vercel shows you DNS records to add at your registrar — copy the values
   (usually an `A` record pointing to `76.76.21.21` and/or a `CNAME` to
   `cname.vercel-dns.com`).
4. Save. Vercel handles the HTTPS security certificate automatically.

A domain is the only part of this setup that costs money — everything else in
this guide is free.
