# rfbert.github.io

Personal website + portfolio of Rodrigo Flores Bertolotti. Astro 5 · Tailwind v4 · static ·
deployed to GitHub Pages (user site — served at the domain root, `site` set, no `base`).

## Develop

```bash
npm install
npm run dev        # localhost:4321
npm run build      # → dist/ (also generates /og/*.png at build time)
npm run preview    # serve the built dist/
npm run check      # astro check (types)
```

## Structure

- `src/data/site.ts` — name, contacts (the only four), education lines, awards, nav
- `src/content/{experience,projects,research}/` — content collections (schemas in `src/content.config.ts`)
- `src/styles/global.css` — SEC-DED tokens (`THEME.md`), light + dark via `.dark`
- `src/components/EccWord.astro` — the operable signature strip (one ECC word, single/double
  fault controls); the per-view SEU flip and parity rail live in `src/components/SiteShell.astro`
- `src/lib/og.ts` + `src/pages/og/[slug].png.ts` — build-time OG images (`design/og-philosophy.md`)
- `public/resume.pdf` — the website copy (no phone number), built by `~/Documents/Applications-Summer2027/_MASTER/build-site-resume.sh`; never copy `resume-master-general.pdf` here
- `PRODUCT.md` / `DESIGN.md` — design-system context (impeccable)

## Deploy (first time)

```bash
gh repo create rfbert/rfbert.github.io --public --source . --push
```

Then on github.com: **Settings → Pages → Source: GitHub Actions.** The included
`.github/workflows/deploy.yml` (withastro/action) builds and deploys on every push to `main`.
Site: https://rfbert.me

## Content maintenance

- New project/research/experience → add a `.md` under `src/content/…` (schema-typed).
- Updated resume → run `~/Documents/Applications-Summer2027/_MASTER/build-site-resume.sh` (builds the WEBSITE copy from the same .tex **without the phone number** and copies it to `public/resume.pdf`; never copy the company PDF here — it carries the phone).
- **2026-09-26** — internship ended 2026-09-15; the closing-deliverable bullet is in
  `src/content/experience/mibanco.md`; no further Mibanco metrics will exist (never invent one).
  (Supersedes the earlier "TODO after Summer 2026" item asking for a quantified-results bullet.)
- Blog later: add a `posts` collection + nav item (nav is data-driven in `site.ts`).
