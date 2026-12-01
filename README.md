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
5. **Set up the contact form.** It sends email through **your own mail server (SMTP)**, or through [Resend](https://resend.com) if no SMTP server is set. In Cloudflare go to **Pages → Settings → Variables and Secrets** and add:
   - **SMTP (used whenever `SMTP_HOST` is set)**
     - `SMTP_HOST`, e.g. `mail.example.com`
     - `SMTP_PORT`: `587` (STARTTLS, the default) or `465` (SSL/TLS). Port 25 doesn't work because Cloudflare blocks it.
     - `SMTP_USER`: the login, usually the full email address
     - `SMTP_PASS` (**secret**): the password or app password
     - `CONTACT_FROM` (optional), e.g. `AI Clinic <noreply@aiclinic.nz>`. Defaults to `SMTP_USER`. Many servers only allow sending as the logged-in mailbox.
   - **Or Resend:** verify `aiclinic.nz` in Resend, then add `RESEND_API_KEY` (secret) and `CONTACT_FROM`.
   - `CONTACT_TO` (optional). Defaults to `hello@computerclinic.nz`.
   - Redeploy. Each enquiry sends two emails: one to `CONTACT_TO` (Reply goes to the customer), and a confirmation to the customer. Send failures appear in **Deployments → latest → Functions → Real-time logs**.

## 🤖 AI terminal (Console design)

The Console design's home page has a working terminal. Visitors can type commands (`help`, `services`, `cases`, `contact`, `book` and more) or ask questions in plain English. Questions are answered by **Google Gemini on its free tier**, through the Cloudflare function `functions/api/chat.ts`.

**To switch on AI answers:**
1. Sign in at https://aistudio.google.com/apikey with a Google account and click **Create API key**. The free tier needs no card.
2. In Cloudflare go to **Pages → aiclinic-site → Settings → Variables and Secrets**. Add `GEMINI_API_KEY` as a **secret** and redeploy.
3. Optional: set `GEMINI_MODEL` to use a different model. The default is `gemini-3.5-flash-lite`.

Until the key is set, the terminal still works. Questions get the closest built-in answer instead.

**Things to know:**
- **Privacy:** on Gemini's free tier, Google may use what visitors type to improve its products. The terminal tells visitors this and asks them not to share personal information, and the AI is told never to ask for any. If that isn't acceptable, turn on billing for the key (paid tier). Google then doesn't use the data, and costs are very low for a site like this.
- **Free-tier limits:** Google caps free requests per minute and per day. When the cap is hit, visitors get the built-in answers until it resets.
- **Abuse protection:** the function only accepts requests from this site, limits question length and allows about 12 questions a minute per visitor. For stronger protection, add a Cloudflare **Rate limiting rule** for `/api/chat` (Security → WAF).
- **What the AI knows:** services, case studies, contact details and booking link come from `src/site.config.ts` and `src/data/`. Update those files and the AI updates too. Its rules (no made-up prices or clients, plain-text answers, stay on topic) are in `functions/api/chat.ts`.

**Testing locally:** put your key in `.dev.vars` (`GEMINI_API_KEY=...`), then run `npm run local` and open http://localhost:8788/?design=console. AI answers don't work with `npm run dev`; the terminal falls back to built-in answers there.

## 💻 Running it locally (with the contact form)

```powershell
npm install
npm run local
```

Open http://localhost:8788. This builds the site and runs it with the Cloudflare Worker (`functions/api/contact.js`). The `.dev.vars` file sets `EMAIL_MODE=log`, so emails are printed in the terminal instead of being sent. To send real emails locally, remove that line and add your Resend values to `.dev.vars`.

`npm run dev` (port 4321) is faster for editing pages, but the contact form doesn't work there.

---

## 🎨 Website designs

The site has four themes. Each has its own layout, header, footer and home page. They share the same content (services, case studies, blog, contact details).

| Theme | Look |
|---|---|
| `classic` | **Default.** The original v1 look: friendly, rounded cards, red buttons, dashboard hero |
| `win95` | Windows 95 style: teal desktop with icons, grey bevelled windows, taskbar with a Start menu |
| `winxp` | Windows XP style: blue rounded title bars, green Start button, rolling-hills desktop |
| `console` | Dark technical look with a side menu, data panels and the AI terminal (square edges) |

The two Windows themes share their layout (`src/designs/retro/`: header with taskbar and Start menu, status-bar footer, desktop home page, `retro.css`). `src/designs/win95/design.css` and `src/designs/winxp/design.css` set each one's colours and details. They use the AI Clinic logo, not Microsoft's.

**To preview:** use the red **Theme** button at the bottom-left of any page, or add `?design=win95` (etc.) to a link. The choice is remembered as you browse.

**To choose one for launch:** in `src/site.config.ts`, set `DESIGN.default` to the design you want and `showPicker: false`. Only that design is then built into the site, and the button disappears.

**Where each design lives:** `src/designs/<name>/`. That folder holds `Header.astro`, `Footer.astro` and `Home.astro` (layout), plus `design.css`, which styles every page for that design.

---

## 🛠 Editing the site

| To change… | Edit |
|---|---|
| Phone, email, address, tagline | `src/site.config.ts` |
| Services | `src/data/services.ts` |
| Home / About / Contact pages | `src/pages/*.astro` |
| Colours, fonts & layout | `src/designs/<name>/design.css` |
| Header / footer / home page | `src/designs/<name>/*.astro` |
| Which design is live | `src/site.config.ts` → `DESIGN` |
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
