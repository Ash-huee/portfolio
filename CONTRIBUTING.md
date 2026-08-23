# Contributing

This is a personal portfolio — I own the roadmap and the content. But if you're here to suggest a fix, propose an improvement, or learn from the setup, you're welcome. This doc signals how the repo is maintained.

## Quick Start (same as README)

```bash
npm install
cp .env.example .env.local   # fill Supabase + Resend keys (see .env.example)
npm run dev                  # http://localhost:3000
npm run lint && npm run build  # must pass before any PR
```

## Code Style

- **TypeScript strict.** No `any`. New data goes through `src/types/index.ts` first, then `src/data/profile.ts` — components never hardcode copy.
- **Tailwind for styling.** Use the design tokens (`bg-surface`, `text-ink`, `border-signal`, etc.) from `tailwind.config.ts` rather than raw hex. Both light and dark must look right.
- **No new dependencies without a reason.** The current bundle is intentionally small (Framer Motion only for the terminal widget, `dynamic ssr:false`). Propose the trade-off in the PR description.
- **Accessibility is not optional.** Every new interactive element needs a visible `:focus-visible` ring, proper `aria-*`, label associations, and a `prefers-reduced-motion` path. Run the checklist in `ARCHITECTURE.md` § infra before submitting.
- **One concern per file.** A new section gets its own component under `src/components/` and reads only from `profile.ts`.

## Branch & PR Expectations

1. **Branch from `main`:** `feat/<short-name>` or `fix/<short-name>`.
2. **Commit messages:** imperative, short subject line (e.g. `fix: prevent skill label collision at 375px`).
3. **PR body should include:**
   - What changed and why
   - Screenshot at 375 / 768 / 1280 if UI changed (light + dark)
   - `npm run lint` + `npm run build` output (paste the tail — reviewers check 0 warnings, static generation ok)
   - Scope check: list files touched; call out anything *not* touched intentionally
4. **No secrets in PRs.** `.env.local` is gitignored; only `.env.example` is committed (with placeholder values).

## Scope Guard

This portfolio follows a “golden rule” from early phases: **only build what the current phase asks for**. If you’re adding a new section, keep it behind the existing data flow (extend `Profile` → seed `profile.ts` → render from it). Unapproved packages or extra animations will be asked to be removed.

## Questions?

Open a GitHub issue or email [kent.mampusti42@gmail.com](mailto:kent.mampusti42@gmail.com). For small fixes, a direct PR is fine.
