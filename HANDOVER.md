# AI Clinic website: handover and rollback

**Revision:** `v1.0` (Git tag) · **Date:** 27 November 2026 · **Branch:** `main`
**Status:** Built and tested locally. **Not yet deployed** to Cloudflare or pushed to GitHub.

This document describes the site as saved in revision `v1.0`, and how to return to this exact version if later changes need to be undone.

---

## 1. What this revision contains

| Area | State in v1.0 |
|---|---|
| **Pages** | Home, Services, Case Studies, About, Contact, Blog (list, posts, tag pages), 404 page, `/admin/` blog editor |
| **Branding** | AI Clinic "by Computer Clinic", red theme, tagline *"Custom AI, built for your business"* |
| **Services** | 6 services in `src/data/services.ts` (Custom Automations, Dashboards & Reporting, Custom AI Apps, AI Assistants & Agents, Systems Integration, Security, Hosting & Support) |
| **Case Studies** | 5 **illustrative** examples in `src/data/case-studies.ts` (all `example: true`). There's no badge on each card, but one note under the page heading says they aren't real clients. Replace them with real projects before or soon after launch. |
| **Blog** | 3 starter posts in `src/content/blog/`. There's no RSS feed; it was removed on purpose. |
| **Contact page** | Enquiry form, phone 03 390 9192, a **Book an appointment** button linking to https://www.computerclinic.nz/book-appointment, and the address |
| **Contact form** | Cloudflare Pages Function `functions/api/contact.js`, which sends email via Resend |
| **Blog editor** | Sveltia CMS at `/admin/`, set up in `public/cms-config.yml` |
| **SEO** | Sitemap, page titles and descriptions, social share tags, article data for Google |

### Key files

| To change… | Edit |
|---|---|
| Phone, email, address, booking link, menu | `src/site.config.ts` |
| Services | `src/data/services.ts` |
| Case studies | `src/data/case-studies.ts` |
| Page content | `src/pages/*.astro` |
| Colours and fonts | `src/styles/global.css` |
| Blog posts | `src/content/blog/*.md` |
| Blog editor settings | `public/cms-config.yml` |
| Contact form email logic | `functions/api/contact.js` |

### Not saved in the revision (by design)

These are excluded by `.gitignore`, so a rollback won't restore them:

- `node_modules/`: run `npm install` to recreate it.
- `dist/` and `.astro/`: build output, recreated by `npm run build`.
- `.dev.vars`: local-only settings for the contact form (e.g. `EMAIL_MODE=log`). Keep your own copy. It may hold secrets and must never go into Git.
- `.claude/`: Claude Code preview settings.

---

## 2. Outstanding before go-live

- [ ] Create the GitHub repo and push (`git remote add origin …`, then `git push -u origin main --tags`).
- [ ] Create the Cloudflare Pages project and connect `aiclinic.nz` (see README, "One-time setup").
- [ ] Set `repo:` in `public/cms-config.yml` to the real GitHub repo.
- [ ] Set up Resend and add `RESEND_API_KEY`, `CONTACT_FROM` (and optionally `CONTACT_TO`) in Cloudflare.
- [ ] Replace the example case studies with real ones (client permission), then set `example: false`.
- [ ] Review the three starter blog posts.
- [ ] (v2.1) If using the Console design: create a free Gemini API key and add `GEMINI_API_KEY` in Cloudflare (see README, "AI terminal"). Decide whether free-tier data use by Google is acceptable.
- [ ] (v2.0) Pick the launch design, then set `DESIGN.default` and `showPicker: false` in `src/site.config.ts`.
- [ ] Swap `public/og-default.svg` for a 1200×630 PNG share image.

---

## 3. How to roll back to this revision

Open PowerShell in the `aiclinic-site` folder first:

```powershell
cd "$env:OneDrive\Documents\AI Clinic Website\aiclinic-site"
```

### See what's changed since v1.0

```powershell
git status
git log --oneline v1.0..HEAD
git diff v1.0 --stat
```

### Option A: Undo uncommitted edits only (back to the last save)

```powershell
git restore .
git clean -n
```

`git clean -n` lists new files that would be deleted. If the list looks right, run `git clean -f` to remove them.

### Option B: Restore one file to how it was in v1.0

```powershell
git restore --source v1.0 -- src/pages/contact.astro
```

### Option C: Roll the whole site back to v1.0, keeping history (recommended)

This creates a new save that puts every file back to v1.0. Later work stays in the history, so the rollback can itself be undone.

```powershell
git restore --source v1.0 --staged --worktree -- .
git commit -m "Roll back to v1.0"
```

### Option D: Look at v1.0 without changing anything

```powershell
git switch --detach v1.0
```

Return to the latest version with `git switch main`.

### After any rollback

```powershell
npm install
npm run dev
```

Check http://localhost:4321. Once the site is on GitHub, push the rollback with `git push`. Cloudflare redeploys automatically in about a minute.

### Rolling back the live site (once deployed)

In Cloudflare go to **Workers & Pages → aiclinic-site → Deployments**. Find an earlier deployment, then choose **⋯ → Rollback to this deployment**. This is instant and doesn't change the code in Git, so also do Option C if the rollback should stick.

---

## 4. Saving future revisions

```powershell
git add -A
git commit -m "Describe the change"
git tag v1.1
```

Add a short entry to the log below for each tagged revision.

## Revision log

| Tag | Date | Summary |
|---|---|---|
| `v1.0` | 2026-11-27 | First complete site: all pages, blog and editor, contact form and booking link, example case studies, RSS removed. |
| `v1.1` | 2026-11-27 | Five switchable styles (Clinic, Editorial, Midnight, Aurora, Mono) with a floating Style picker. Default stays Clinic. Choose the live style in `src/site.config.ts` → `STYLE`. Roll back to `v1.0` to remove the style system entirely. |
| `v2.0` | 2026-11-27 | Complete redesign: three designs with their own layouts (Ledger, Signal, Console) in `src/designs/`, square edges site-wide, Computer Clinic red kept. Red "Design" picker for previewing. Replaces the v1.1 styles. Roll back to `v1.1` for the previous look. |
| `v2.1` | 2026-11-27 | Console design's terminal is now usable: typed commands, plus free-text questions answered by Google Gemini (free tier) via `functions/api/chat.ts`. Needs `GEMINI_API_KEY` set in Cloudflare; falls back to built-in answers without it. |
| `v3.10` | 2026-12-04 | **Classic Blue is now the default look** (`DESIGN.palette: 'blue'` in `src/site.config.ts`; set it to `''` for Computer Clinic red). Visitors can still pick the red Classic in the Theme picker. Both home banners turn blue too. Roll back to `v3.9` for red by default. |
| `v3.9` | 2026-12-04 | Home page made more personal: plainer copy in Computer Clinic's own voice (headline kept), phone line in the hero, a highlighter mark instead of gradient text, simpler step numbers. Hero demo card slowed down (about 12 s per scene, labelled "Sample data"). Two illustrated banners: an office scene under the hero (`src/components/OfficeBanner.astro`) and "It starts with a chat" under the blog section (`src/components/ChatBanner.astro`). New optional **Classic Blue** colour scheme in the Theme picker (`?palette=blue`, `src/designs/classic/palette-blue.css`). Roll back to `v3.8` to undo. |
| `v3.8` | 2026-12-02 | Swipe deck removed. Phones now use the same stacking cascade as desktop on Services and Case Studies (each pane sticks below the header and the next slides over it). Code: `src/scripts/cascade.ts`, `src/styles/cascade.css`. Roll back to `v3.7.2` for the swipe deck. |
| `v3.7.2` | 2026-12-02 | Phone deck: arrow moves get up to 2.5 seconds to finish (was 0.9) so slow phones don't get pulled back part-way. |
| `v3.7.1` | 2026-12-02 | Phone deck safeguards for slow phones: arrow moves can't be interrupted part-way, and `#card` links are re-applied once the page has fully loaded. |
| `v3.7` | 2026-12-02 | Phones: Services and Case Studies become a swipeable fanned deck (one pane tall, swipe through the rest), with a counter, arrows and dots. Code: deck section of `src/scripts/cascade.ts` and `src/styles/cascade.css`. Desktop unchanged. |
| `v3.6` | 2026-12-02 | Phone layout polish in `src/styles/mobile.css` (everything inside `max-width: 640px`, so desktop is unchanged): tighter type and spacing, swipeable card rows on the home page, compact grids, a "Read the full story" fold on case studies, and a smaller Theme button. |
| `v3.5` | 2026-12-02 | Case Studies page: an animated demo for each case study (`cs-…` kinds in `src/components/ServiceDemo.astro`) and the same cascading stack as Services. The cascade code is now shared: `src/scripts/cascade.ts` and `src/styles/cascade.css`. |
| `v3.4` | 2026-12-02 | Services page: each service pane has its own animated demo (`src/components/ServiceDemo.astro`), and the panes slide in and stack as you scroll (`src/pages/services.astro`). |
| `v3.3` | 2026-12-02 | New post "Claude AI: make it or break it" (custom HTML, demo videos in `public/media/claude-ai/`). Home: Latest insights moved above What we build. Blog cards without a cover image cycle the demo clips (`src/data/card-videos.ts`). Classic hero card is now an animated four-scene demo (`src/components/HeroDemo.astro`). |
| `v3.2` | 2026-12-02 | Ledger and Signal themes removed. New **Windows 95** and **Windows XP** themes (shared layout in `src/designs/retro/`). Picker button renamed "Theme". Blog editor titled "AI Clinic" with token-only sign-in. Roll back to `v3.1` to get Ledger and Signal back. |
| `v3.1` | 2026-12-01 | Live on aiclinic.nz. Contact form can now send through your own SMTP server (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` in Cloudflare), using the `worker-mailer` package. Resend remains the fallback. |
| `v3.0` | 2026-11-27 | The original v1 look restored as the **Classic** design and made the default (`src/designs/classic/`). Ledger, Signal and Console (with the AI terminal) remain as switchable designs via the Design picker. The square-edge rule now applies only to the v2 designs. |
