# aiclinic.nz

The website for **AI Clinic**, the AI division of Computer Clinic. It's built with [Astro](https://astro.build) as a fast static site and hosted on **Cloudflare Pages**.

---

## ✍️ Writing a weekly blog post

There are two ways to post. Both publish automatically. Cloudflare rebuilds the site about 1 minute after you save.

### Option A: In the browser (recommended)

1. Go to **https://aiclinic.nz/admin/**
2. Sign in with GitHub. The first time, pick **"Sign in with token"** and paste a GitHub *fine-grained personal access token*. See setup step 4 below.
3. Click **Blog posts → New Blog post**.
4. Fill in the title, summary, date and tags. Optionally upload a cover image. Then write the post in the editor.
5. Untick **Draft** when you're ready and click **Save**. That's it.

### Option B: On a PC with the code

```powershell
npm run new-post "Your post title"
```

This creates `src/content/blog/your-post-title.md` with everything filled in. Write the post, change `draft: true` to `draft: false`, then commit and push to GitHub.

### Post rules

| Field         | What it does |
|---------------|--------------|
| `title`       | Headline |
| `description` | 1–2 sentences, shown on the blog list and in Google |
| `date`        | `YYYY-MM-DD`. **Future dates stay hidden** until a rebuild on or after that date (see "Scheduling" below) |
| `tags`        | e.g. `["Productivity", "Copilot"]`. Each tag gets its own page |
| `image`       | Optional cover image, e.g. `/images/blog/my-pic.jpg` (put the file in `public/images/blog/`) |
| `draft`       | `true` hides the post |

Images should be landscape, about 1600×900, JPG or WebP, and under 300 KB.

### Scheduling posts in advance (optional)

To have future-dated posts go live by themselves, make the site rebuild daily. In Cloudflare go to **Pages → aiclinic-site → Settings → Builds → Deploy hooks**. Create a hook, then call that URL daily from a Cloudflare Cron Worker or any scheduler.

---

## 🚀 One-time setup on Cloudflare

1. **Put the code on GitHub.** Create a private repo called `aiclinic-site` and upload this folder. Don't upload `node_modules`, `dist` or `.astro`; `.gitignore` already excludes them.
2. **Create the Pages project.** In Cloudflare go to **Workers & Pages → Create → Pages → Connect to Git** and pick the repo.
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22` (or newer)
3. **Add your domain.** Go to **Custom domains → Set up a domain** and enter `aiclinic.nz` (and `www.aiclinic.nz`). If the domain's DNS is already on Cloudflare, this is automatic.
4. **Set up the blog editor.** Edit `public/cms-config.yml` and set `repo:` to your GitHub repo, e.g. `computerclinic/aiclinic-site`. To sign in, create a GitHub **fine-grained token** under GitHub → Settings → Developer settings. Limit it to this one repo, with *Contents: Read and write*.
   *Optional:* for a one-click "Sign in with GitHub" button instead of a token, deploy [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) as a free Cloudflare Worker. Then add `base_url: https://<your-worker>.workers.dev` under `backend:`.
5. **Set up the contact form.** It emails enquiries using [Resend](https://resend.com), which has a free tier.
   - Create a Resend account and verify the `aiclinic.nz` domain.
   - In Cloudflare go to **Pages → Settings → Variables and Secrets** and add:
     - `RESEND_API_KEY` (secret)
     - `CONTACT_FROM`, e.g. `AI Clinic <hello@aiclinic.nz>`
     - `CONTACT_TO` (optional). Defaults to `hello@computerclinic.nz`. Change it here when the address changes.
   - Redeploy. Each enquiry sends two emails: one to `CONTACT_TO`, and a confirmation to the customer.

## 💻 Running it locally (with the contact form)

```powershell
npm install
npm run local
```

Open http://localhost:8788. This builds the site and runs it with the Cloudflare Worker (`functions/api/contact.js`). The `.dev.vars` file sets `EMAIL_MODE=log`, so emails are printed in the terminal instead of being sent. To send real emails locally, remove that line and add your Resend values to `.dev.vars`.

`npm run dev` (port 4321) is faster for editing pages, but the contact form doesn't work there.

---

## 🎨 Website styles

The site has five built-in styles. All of them use the same pages and content:

| Style | Look |
|---|---|
| `clinic` | Computer Clinic red, friendly and clean (default) |
| `editorial` | White, monochrome, serif headings, one red accent, square corners |
| `midnight` | Near-black, warm serif type, copper highlights |
| `aurora` | Indigo night, ember-orange glow, frosted rounded cards |
| `mono` | Bold uppercase headings, monospace text, lime highlights, hard borders |

**To preview:** use the **Style** button at the bottom-left of any page, or add `?style=aurora` (etc.) to a link. The choice is remembered as you browse.

**To choose one for launch:** in `src/site.config.ts`, set `STYLE.default` to the style you want and `showPicker: false`. Visitors then only see that style, and the picker disappears.

---

## 🛠 Editing the site

| To change… | Edit |
|---|---|
| Phone, email, address, tagline | `src/site.config.ts` |
| Services | `src/data/services.ts` |
| Home / About / Contact pages | `src/pages/*.astro` |
| Colours & fonts | `src/styles/global.css` (one block per style) |
| Which style is live | `src/site.config.ts` → `STYLE` |
| Logo | `src/components/Logo.astro` and `public/favicon.svg` |

Run locally:

```powershell
npm install
npm run dev
```

Then open http://localhost:4321.

### Using the blog editor locally

1. Start the site with `npm run dev`.
2. In **Edge or Chrome** (Firefox doesn't support this), open http://localhost:4321/admin/.
3. Click **Work with Local Repository** and choose the `aiclinic-site` folder. The folder must be a Git repository. Run `git init` in it once first.
4. Posts you save are written straight into `src/content/blog/`. The site preview updates within a second or two.

**Before launch:**
- Confirm the `hello@aiclinic.nz` mailbox exists.
- Swap `public/og-default.svg` for a 1200×630 **PNG**. Facebook and LinkedIn don't show SVG share images. Then update the default in `src/layouts/Base.astro`.
