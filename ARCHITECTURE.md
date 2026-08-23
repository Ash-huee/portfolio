# Architecture

This document explains how the portfolio is wired — where data lives, how it flows to the UI, and how the contact form works end-to-end. It is intentionally short; the code is the spec.

## 1. Single Source of Truth

All resume content lives in one file:

```
src/types/index.ts  →  Profile, SkillCategory, Experience, Project, Certificate, ContactInfo
src/data/profile.ts →  const profile: Profile = { ... }
```

`profile.ts` is the **only** place that contains copy (names, dates, highlights, skill notes, project blurbs, social URLs). No component hardcodes text. Adding a new certificate, for example, is:

```ts
// src/data/profile.ts — certificates: [...]
{ id: "coursera-...", name: "…", platform: "Coursera", issuedAt: "2026-02-01" }
```

Every section imports the same object:

- `Hero` reads `profile.name`, `profile.targetRoles`, `profile.summary`
- `About` reads `profile.bio`, `profile.education`, `profile.languages`
- `Skills` → `profile.skillCategories` (each `Skill` may carry an optional `note` grounded in real work)
- `Experience` → `profile.experience` + `profile.academicProject` (merged into one reverse-chronological timeline)
- `Projects` → `profile.projects` (`ProjectCategory = "Research" | "Infrastructure" | "Software"`)
- `Certificates` → `profile.certificates`
- `ContactForm` / `Footer` / `PhoneDropdown` / `TerminalWidget` → `profile.contact`

Types enforce completeness at build time — a missing `ContactInfo.whatsapp` is a TypeScript error, not a runtime blank link.

## 2. Rendering Model

- **App Router, mostly static.** `src/app/page.tsx` composes `<Hero/><About/><Skills/><Experience/><Projects/><Certificates/><ContactForm/>` inside `src/app/layout.tsx`'s `<main>`. `npm run build` prerenders `/` as static HTML (`○` in build output); only `/api/contact` is dynamic (`ƒ`).
- **Client components are leaf islands.** Only interactive pieces are `"use client"`: `Hero` (typewriter + canvas), `SkillGraph` / `SkillList`, `Experience` (expand), `Projects` (filter + modal focus trap), `ContactForm` (validation), `PhoneDropdown`, `Navbar`/`ThemeProvider`, `TerminalWidget` (dynamic `ssr:false`). The rest is server-rendered.
- **Design tokens.** `src/app/globals.css` defines `--c-bg / --c-surface / --c-line / --c-ink / --c-signal` for light + `.dark`. `tailwind.config.ts` maps them as `rgb(var(--c-*) / <alpha-value>)`, so Tailwind utilities (`bg-surface`, `text-ink`, `border-signal`) automatically respect the theme.

## 3. Contact Form — End-to-End Flow

### Client → Server

```
ContactForm (client)
  │  client validation (name 1-100 chars, email regex, message 10-5000 chars)
  │  honeypot field `website` — if filled, short-circuit as spam
  │  POST /api/contact  { name, email, message, website }
  ▼
Route Handler  src/app/api/contact/route.ts  (server, no NEXT_PUBLIC_)
  │  server-side validation (same limits, type checks, trimmed)
  │  early return 400 on honeypot or validation failure
  │  createAdminClient()  →  @supabase/supabase-js with SUPABASE_SERVICE_ROLE_KEY
  │  insert into public.contact_messages { name, email:lowercased, message }
  │       ↓ RLS: only anon INSERT allowed; SELECT/UPDATE/DELETE denied to anon
  │  on insert error → 500 JSON
  │  on success → try { sendNotificationEmail() } catch → log only (non-blocking)
  │       ↓ Resend  (dynamic import "resend", only if RESEND_API_KEY set)
  │       client.emails.send({ from:"Portfolio Contact <onboarding@resend.dev>",
  │                            to:"kent.mampusti42@gmail.com",
  │                            subject:`New portfolio contact: ${name}`,
  │                            text/html: name/email/message })
  │  return 200 { success:true }
  ▼
ContactForm shows aria-live status (success green / error red)
```

### Why this shape?

- **RLS anon-insert-only** means the browser `supabase` anon key can't read other people's messages even if someone opens DevTools — only `service_role` (server) can read via dashboard.
- **Honeypot, not CAPTCHA.** `website` is `display:none` + `tabIndex=-1`; bots fill it, humans never do. No external script, no UX friction.
- **Resend is non-blocking.** If the email throws, the 200 still returns — the message is already safely in Postgres. If `RESEND_API_KEY` is unset, `sendNotificationEmail` returns immediately and the form degrades to “check Supabase dashboard” with one env change.

### Supabase schema

See `supabase-schema.sql`. The two tables the app depends on:

```sql
public.contact_messages (id uuid pk, name text, email text, message text,
                         created_at timestamptz default now(), read bool default false)
  RLS: enable;  policy "anon can insert contact messages" FOR INSERT TO anon WITH CHECK (true)

public.page_views (id, path, created_at)  -- commented out, opt-in
```

## 4. Notable Technical Choices

| Decision | Rationale |
|----------|-----------|
| `profile.ts` as SSOT | One place to update for resume changes; types catch drift before `npm run build` does. |
| Deterministic SVG for Skills | Hand-rolled orbit + radial leaves avoids a graph lib (bundle cost) and gives full control over label collisions via measured `ResizeObserver` + `wrapLabel()`. |
| CSS `grid-template-rows: 0fr→1fr` for Experience drawer | Smooth height animation without measuring content or pulling in Framer Motion for that section. |
| CSS `animate-fade-in-up` for section entrances (not `motion` with `whileInView`) | Avoids SSR `IntersectionObserver` issues that broke static generation in Phase 8; also respects `prefers-reduced-motion` via media query. Framer Motion kept only for the dynamic terminal widget. |
| `next/image` `fill` + `object-[50%_10%] scale-105` | `overflow-hidden` container + `fill` keeps CLS near zero; crop tuned to reference headshot so `sizes="(max-width:1024px) 100vw, 280px"` + `priority` makes LCP fast. |
| `PhoneDropdown` reused | Same component with `variant="icon"` (footer) and `variant="card"` (contact) — avoids duplicating Call/WhatsApp/Viber logic. |
| SEO `metadataBase` + `NEXT_PUBLIC_SITE_URL` | One env controls canonical, OG, sitemap, and robots — change domain without editing code. |

## 5. Architecture Diagram

```mermaid
flowchart TD
    subgraph Data["Single Source of Truth"]
        P[src/data/profile.ts<br/>Profile type]
        T[src/types/index.ts]
        P --- T
    end

    subgraph UI["Next.js App Router — Static Page"]
        L[src/app/layout.tsx<br/>Metadata + Theme + Navbar/Footer]
        Page[src/app/page.tsx]
        Hero[src/components/hero.tsx]
        About[src/components/about.tsx<br/>next/image fill]
        Skills[src/components/skills/<br/>skill-graph + skill-list]
        Exp[src/components/experience.tsx<br/>timeline + Research entry]
        Proj[src/components/projects.tsx<br/>filter + modal]
        Cert[src/components/certificates.tsx]
        Contact[src/components/contact-form.tsx<br/>+ phone-dropdown]
        Term[src/components/terminal-widget.tsx<br/>dynamic ssr:false]
        Page --> Hero & About & Skills & Exp & Proj & Cert & Contact
        L --> Page
        L -.-> Term
        P --> Hero & About & Skills & Exp & Proj & Cert & Contact & Term
    end

    subgraph ContactFlow["Contact Flow (only dynamic part)"]
        Form[ContactForm<br/>client validation<br/>+ honeypot]
        API[src/app/api/contact/route.ts<br/>POST server validation]
        Admin[src/lib/supabase-admin.ts<br/>service_role client]
        DB[(Supabase Postgres<br/>contact_messages<br/>RLS anon INSERT only)]
        Resend[Resend API<br/>onboarding@resend.dev]
        Inbox[kent.mampusti42@gmail.com]

        Form -->|POST {name,email,message,website}| API
        API -->|insert| Admin --> DB
        API -.->|non-blocking if RESEND_API_KEY| Resend --> Inbox
    end

    subgraph Infra["Infra"]
        TW[tailwind.config.ts<br/>--c-* tokens]
        CSS[src/app/globals.css]
        Sitemap[src/app/sitemap.ts]
        Robots[src/app/robots.ts]
        TW --- CSS
    end
```

*Solid arrows = data/props flow; dotted = optional/async.*
