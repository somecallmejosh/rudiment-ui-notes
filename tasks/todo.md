# rudi-notes: build plan

Specs: `docs/figma-spec.md`, `docs/platform-research.md`. Decisions: `INSTRUCTIONS.md`.

## Plan
- [ ] Scaffold Next.js (App Router, TS, Tailwind v4, pnpm) into this folder
- [ ] Install pinned rudiment-ui, add its MCP server to `.mcp.json`, add CLAUDE.md pointer
- [ ] Theme layer: map Figma tokens onto `--rudi-*` (light, dark, auto) + font themes (Inter, Noto Serif, Source Code Pro) + Pacifico logo
- [ ] Database: `@netlify/database`, migration for `notes` and `user_settings`, data-access module scoped by Identity user id
- [ ] Auth: `@netlify/identity`, proxy/middleware refresh, login, signup, forgot, reset, Google OAuth, callback handling, logout
- [ ] App shell: desktop 3-pane, tablet/mobile logo bar + bottom nav + FAB
- [ ] Views: All, Archived, Tags list, Tag, Search, note detail/editor, create, empty states
- [ ] Actions: save, archive (modal), restore, delete (modal), toasts
- [ ] Settings: color theme, font theme, change password, logout
- [ ] Document non-Rudiment pieces in `docs/custom-ui.md`
- [ ] Verify: typecheck, lint, build, run under `netlify dev`, browser check light/dark + breakpoints
- [ ] GitHub private repo, push; Netlify project, DB, deploy; user enables Identity in dashboard

## Review
(filled in at the end)
