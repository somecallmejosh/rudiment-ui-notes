# rudi-notes: build plan

Specs: `docs/figma-spec.md`, `docs/platform-research.md`. Decisions: `INSTRUCTIONS.md`.

## Plan
- [x] Scaffold Next.js (App Router, TS, Tailwind v4, pnpm) into this folder
- [x] Install pinned rudiment-ui, add its MCP server to `.mcp.json`, add CLAUDE.md pointer
- [x] Theme layer: map Figma tokens onto `--rudi-*` (light, dark, auto) + font themes (Inter, Noto Serif, Source Code Pro) + Pacifico logo
- [x] Database: `@netlify/database`, migration for `notes` and `user_settings`, data-access module scoped by Identity user id
- [x] Auth: `@netlify/identity`, proxy/middleware refresh, login, signup, forgot, reset, Google OAuth, callback handling, logout
- [x] App shell: desktop 3-pane, tablet/mobile logo bar + bottom nav + FAB
- [x] Views: All, Archived, Tags list, Tag, Search, note detail/editor, create, empty states
- [x] Actions: save, archive (modal), restore, delete (modal), toasts
- [x] Settings: color theme, font theme, change password, logout
- [x] Document non-Rudiment pieces in `docs/custom-ui.md`
- [x] Verify: typecheck, lint, build, run under `netlify dev`, browser check light/dark + breakpoints
- [x] GitHub private repo, push; Netlify project, DB, deploy; user enables Identity in dashboard

- [x] Rudiment UI branded favicon, apple icon, OG/Twitter card, manifest (added mid-build)

## Review (2026-12-05)

**Checks run:** `tsc --noEmit`, `pnpm lint`, `pnpm build`, and three production deploys to https://rudi-ui-notes.netlify.app. Migration `0001` applied on deploy.

**Checked in Chrome on production, signed in as the user's test account:**
- desktop: create note (tags deduped), save toast, archive with confirmation modal, Archived view with Status row and Restore/Delete, search across archived notes, Font Theme (Serif) applied app-wide, Color Theme (Dark) applied, empty states
- mobile: archived list, note detail control bar, restore from the control bar
- no console errors

**Not exercised yet:** Delete Note confirm, change password, forgot/reset password emails, signup confirmation copy, logout, Google sign-in (Identity reports Google disabled; the user is re-checking), tablet width (768).

**Found and fixed during testing:**
- the desktop action column stacked under the editor
- tag chips had a dark border (wrong token name)
- unlayered custom CSS beat Tailwind utilities; it's now in `@layer components`
- Apply Changes stayed enabled after applying

**Resolved by the user (2026-12-05):** the GitHub repo is linked for continuous deploys (`main`, `pnpm run build`), and the Google provider is on (`google: true` in the Identity settings).
