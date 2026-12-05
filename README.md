# Notes · built with Rudiment UI

A note-taking app built from the [Figma design](https://www.figma.com/design/8iBUZtOM5BaYyAS7zYRbPT/note-taking-web-app): notes with tags, archive, search, light/dark/system themes and three font themes.

- **UI**: [Rudiment UI](https://rudiment-ui.netlify.app), themed with tokens (`app/theme.css`). Gaps are documented in `docs/custom-ui.md`.
- **Framework**: Next.js 16 App Router, Tailwind CSS v4
- **Auth**: Netlify Identity (`@netlify/identity`): email/password, Google, email confirmation, password reset
- **Data**: Netlify Database (Postgres) via `@netlify/database`; migrations in `netlify/database/migrations`
- **Hosting**: Netlify (https://rudi-ui-notes.netlify.app)

## Develop

```bash
pnpm install
netlify dev                               # http://localhost:8888, starts a local Postgres
netlify database migrations apply         # once, and after adding a migration
```

Identity isn't proxied by `netlify dev`, so signed-in screens need a deploy (preview or production).

## Checks

```bash
pnpm lint && npx tsc --noEmit && pnpm build
```
