# Rigel Kent L. Mampusti — Portfolio

> Network Engineer · IT Infrastructure · Systems Support — personal portfolio and full-stack showcase, built for recruiters in Cavite and beyond.

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-2-3ecf8e?logo=supabase)](https://supabase.com)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-black?logo=vercel)](https://vercel.com)
[![Resend](https://img.shields.io/badge/Email-Resend-0a0a0a)](https://resend.com)

**Live site:** https://rigel-mampusti-portfolio.vercel.app *(placeholder — replace with your deployed URL after `vercel --prod`)*

---

## About This Project

This is my personal portfolio site — not a template. I built it to present my IT and networking background (Cisco switching, wireless AP upgrades, fiber-optic cabling, ITSM) in a format that also demonstrates I can ship production-grade web software.

The entire site is **data-driven from a single source of truth** (`src/data/profile.ts`): experience, skills, projects, certificates, and contact details all render from typed objects, so adding a new role or cert is a one-line data edit. The same file powers the hero, about, skills graph, timeline, projects, and the CLI easter egg.

If you're a recruiter: the fastest way to evaluate me is to skim the **Experience** timeline, open a **Project** card, then try `whoami` in the terminal widget (bottom-right, or `Ctrl+``).

If you're an engineer: see [ARCHITECTURE.md](./ARCHITECTURE.md) for the data-flow and contact-form sequence.

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js 14** (App Router) | File routing, server components, built-in `next/image` and Metadata API |
| Language | **TypeScript 5** | Strict types for `Profile` — prevents missing fields from ever reaching the UI |
| Styling | **Tailwind CSS 3.4** | Design tokens as CSS variables (`--c-signal`, `--c-ink`) mapped to Tailwind, light/dark via `.dark` |
| Database | **Supabase** (Postgres + RLS) | `contact_messages` with anon-insert-only RLS; service-role key stays server-only |
| Email | **Resend** | Free tier, one API call after Supabase insert; non-blocking, falls back to dashboard if `RESEND_API_KEY` is unset |
| Animation | **Framer Motion 13** | Used only for the terminal widget (dynamic `ssr:false`); section entrances use CSS `animate-fade-in-up` to avoid SSR issues |
| Hosting | **Vercel** | Zero-config Next.js deploy, env vars for Supabase/Resend |
| Icons | **lucide-react** | Consistent stroke weight; custom inline SVGs only for brand marks (LinkedIn/GitHub) |

---

## Features

- **Interactive skill network map** — deterministic SVG layout (no graph lib): 5 hub pills on an orbit + radial leaves. Hover/tap/focus highlight, pin with click, `Escape` to clear. Mobile fallback is an accordion (`<SkillList>`). `prefers-reduced-motion` respected, `sr-only` list for screen readers.
- **Experience timeline** — reverse-chronological vertical line with expandable detail drawers (CSS `grid-template-rows 0fr→1fr`), `aria-expanded`/`aria-controls`. Research project appears as a distinct entry with its own styling.
- **Projects** — `ProjectCategory` union (`Research | Infrastructure | Software`) with client-side pill filter (`All/Research/...`), modal detail view with focus trap + `Escape`/backdrop close. Easily extended by pushing to `profile.projects`.
- **Certificates** — responsive grid (`1 / sm:2 / lg:3 / xl:4`); titles wrap freely to any number of lines (`items-start` on grid, no clamp/ellipsis).
- **Contact form** — client validation with inline `role="alert"` errors + honeypot (`website` field) → `POST /api/contact` → server validation → `supabase-admin` service-role insert (RLS bypass) → Resend email to `kent.mampusti42@gmail.com`. Rate-limit reasoning documented in route comments.
- **Direct contact + PhoneDropdown** — reusable dropdown (`Call / WhatsApp / Viber`) used in both Footer and Contact card; single source from `profile.contact`.
- **Dark/light theme** — `ThemeProvider` + `localStorage` + `prefers-color-scheme`, FOUC-safe init script in `layout.tsx`.
- **Terminal easter egg** — fixed corner button (`Ctrl+``) expands to a fake CLI supporting `whoami / skills / contact / help / clear`, all responses pulled from `profile.ts`.
- **Status badge** — `● All systems operational` in the footer (static, `emerald-600`/`emerald-400` for AA contrast).
- **SEO & a11y production pass** — full `Metadata` (title template, OG 1200×630, Twitter `summary_large_image`, `en_PH` locale), `sitemap.ts`/`robots.ts`, global `:focus-visible` ring, skip-to-content link, semantic `header/nav/main/footer`, `break-words` and `truncate` fixes at 320px.

---

## Screenshots

Add real screenshots after deploying — replace the placeholders below:

```md
![Hero — typewriter role + network canvas](public/screenshots/hero.png)
![Skills — network topology](public/screenshots/skills.png)
![Experience — timeline](public/screenshots/experience.png)
![Projects — filter + modal](public/screenshots/projects.png)
![Contact — form + direct contact](public/screenshots/contact.png)
```

Suggested capture size: 1280×800, light and dark theme.

---

## Getting Started

### Prerequisites

- Node.js 18.17+ (or 20 LTS)
- npm 9+
- A Supabase project (free tier is fine) — you need its URL and anon key + service-role key
- (Optional) A [Resend](https://resend.com) API key for email notifications

### 1. Clone & install

```bash
git clone https://github.com/Ash-huee/portfolio.git
cd portfolio
npm install
```

### 2. Environment

```bash
cp .env.local.example .env.local
# then fill in the values — see .env.example for every variable
cp .env.example .env.local  # if you only have .env.example in this repo
```

Required keys (get them from Supabase Dashboard → Project Settings → API, and Resend → API Keys):

```env
NEXT_PUBLIC_SUPABASE_URL=https://<project>.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_...
SUPABASE_URL=https://<project>.supabase.co          # same as above, server-only alias
SUPABASE_SERVICE_ROLE_KEY=sb_secret_...              # server-only, never NEXT_PUBLIC
RESEND_API_KEY=re_...                                # optional — omit to disable emails
NEXT_PUBLIC_SITE_URL=https://<your-domain>.vercel.app # used for OG/sitemap
```

### 3. Database

In Supabase → SQL Editor, paste and run `supabase-schema.sql` (creates `contact_messages` with RLS anon-insert-only, plus optional `page_views` table commented out). See `src/app/api/contact/route.ts` for the exact columns expected.

### 4. Run locally

```bash
npm run dev      # http://localhost:3000
npm run lint     # eslint (next/core-web-vitals)
npm run build    # production build + static generation (also validates sitemap/robots)
```

`npm run build` must pass before pushing — Vercel runs it on every deploy.

---

## Folder Structure

```
.
├── public/
│   ├── images/profile.jpg        # real photo (fill + object-[50%_10%] scale-105)
│   ├── resume.pdf                # real resume — linked with download="Rigel-Kent-Mampusti-Resume.pdf"
│   └── og-image.png              # 1200×630 OG image (generate before deploy)
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Metadata, viewport, fonts, ThemeProvider, skip link, Footer/Terminal
│   │   ├── page.tsx              # <Hero/><About/><Skills/><Experience/><Projects/><Certificates/><Contact/>
│   │   ├── globals.css           # tokens (--c-*), timeline line, expandable drawer, fade-in-up
│   │   ├── sitemap.ts            # MetadataRoute.Sitemap (hash anchors)
│   │   ├── robots.ts             # allow:/ disallow:/api/
│   │   └── api/contact/route.ts  # POST validation → supabase-admin insert → Resend (non-blocking)
│   ├── components/
│   │   ├── hero.tsx / network-canvas.tsx
│   │   ├── about.tsx             # next/image fill, crop tuned per reference photo
│   │   ├── skills.tsx / skill-graph.tsx / skill-list.tsx
│   │   ├── experience.tsx        # timeline, Research entry has md:pl-10 to clear center dot
│   │   ├── projects.tsx / certificates.tsx
│   │   ├── contact-form.tsx / phone-dropdown.tsx  # reusable Call/WhatsApp/Viber
│   │   ├── navbar.tsx / theme-provider.tsx / theme-toggle.tsx
│   │   ├── footer.tsx            # email/linkedin/github real links + status badge
│   │   └── terminal-widget.tsx   # dynamic ssr:false CLI easter egg
│   ├── data/profile.ts           # ← single source of truth (typed Profile)
│   ├── types/index.ts            # Skill, Experience, Project, ContactInfo, etc.
│   └── lib/
│       ├── supabase.ts           # browser anon client + isSupabaseConfigured
│       ├── supabase-admin.ts     # server service-role client (createAdminClient)
│       └── utils.ts              # cn/cx helper
├── supabase-schema.sql
├── tailwind.config.ts            # maps --c-* tokens to Tailwind + mono/sans fonts
├── next.config.mjs
└── tsconfig.json
```

---

## Deployment

1. Push to GitHub, import in Vercel.
2. In Vercel → Settings → Environment Variables, add the same keys as `.env.local` (mark server-only keys as non-exposed).
3. Set `NEXT_PUBLIC_SITE_URL` to your Vercel domain (e.g. `https://rigel-mampusti-portfolio.vercel.app`).
4. Add `public/og-image.png` (1200×630) and verify OG via https://www.opengraph.xyz.
5. Deploy; verify `/sitemap.xml` and `/robots.txt` resolve.

---

## Contact

**Rigel Kent L. Mampusti** — Network Engineer · Dasmariñas, Cavite, Philippines

- Email: [kent.mampusti42@gmail.com](mailto:kent.mampusti42@gmail.com)
- Phone: [0927 168 4727](tel:09271684727) · [WhatsApp](https://wa.me/639271684727) · Viber: `viber://chat?number=%2B639271684727`
- LinkedIn: https://www.linkedin.com/in/rigel-kent-mampusti-b74055242/
- GitHub: https://github.com/Ash-huee
