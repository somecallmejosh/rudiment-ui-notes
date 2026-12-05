# Platform research: Next.js App Router + Rudiment UI + Netlify Database + Netlify Identity

Research date: 2026-12-05. Netlify docs were read as raw Markdown by adding `.md` to each docs URL. That method is documented at https://docs.netlify.com/llms.txt. Local Netlify CLI version: netlify-cli 27.23.0, which is also the latest on npm.

---

## A. Rudiment UI (rudiment-ui@0.13.0, published about 2026-12-01)

Sources:
- npm tarball `rudiment-ui@0.13.0`: README.md, package.json, dist/index.css
- Storybook compiled MDX chunks: https://rudiment-ui.netlify.app/assets/NextJs-2_VPo0WI.js (Next.js install page), https://rudiment-ui.netlify.app/assets/McpServer-l9pkB40A.js (MCP page), https://rudiment-ui.netlify.app/assets/Theming-Ci_Oco57.js. These chunks were located through https://rudiment-ui.netlify.app/index.json and assets/iframe-BYH5oeV4.js.

Status warning (README): "Rudiment is still in beta (not even beta, really) and should not be used in production."

### Install (Next.js App Router)
```bash
npx create-next-app@latest my-app --typescript --app   # new app only
npm install rudiment-ui
```
- Peer deps: `react ^19.0.0` and `react-dom ^19.0.0`. The docs say "Next.js 15 and later already install them."
- Runtime deps are pulled in automatically: react-aria, react-aria-components, react-stately, @internationalized/date, recharts, @dnd-kit/*, @iconify/react, clsx, tailwind-merge.
- **No `transpilePackages` entry is needed.** The docs say this explicitly. The package is ESM only (`exports["."].import`).
- **Tailwind is not required.** "Rudiment ships no reset and no Tailwind, so it works next to Tailwind or your own globals.css." Styling uses BEM classes plus `--rudi-*` CSS custom properties. Components merge `className` with clsx and tailwind-merge, and `cn` is exported.
- Every export is marked `"use client"`, so components can be imported directly into Server Components. **Caveat:** compound parts such as `<RudiCard.Header>` cannot be accessed from a Server Component. The build fails with "Element type is invalid". This affects RudiCard, RudiDialog, RudiDrawer, RudiAppShell, RudiFooter, RudiCover and RudiKanbanBoard. Use those components inside a `'use client'` file.
- Event conventions: `onPress`, not `onClick`. `onChange` receives a value, not an event. `label` is a required prop on form fields.

### CSS import (app/layout.tsx)
```tsx
import 'rudiment-ui/styles'   // maps to dist/index.css; includes all 8 themes
import './globals.css'
```
No provider is required.

### Router integration (optional; recommended for RudiLink, RudiNavItem and RudiBreadcrumb)
```tsx
// app/providers.tsx
'use client'
import { useRouter } from 'next/navigation'
import { RudiRouterProvider } from 'rudiment-ui'
export function Providers({ children }) {
  const router = useRouter()
  return <RudiRouterProvider navigate={router.push}>{children}</RudiRouterProvider>
}
```
Wrap `{children}` in the root layout with this provider.

### Themes
- Set `data-theme` on `<html>`. Valid values: `dark`, `roomy`, `roomy-dark`, `soft`, `soft-dark`, `compressed`, `compressed-dark`, and `auto` (follows the OS setting in pure CSS, so there is no hydration mismatch). Omit the attribute for the default light theme. `data-theme="light"` does not exist.
- To rebrand, override tier-2 semantic tokens such as `--rudi-color-brand-primary` in your own CSS loaded after the library styles. The override must be repeated under each `[data-theme=...]` selector you use, because `:root` loses to the theme blocks.

### Fonts
- The CSS contains no `@font-face` rules and no `@import`. The default tokens are `--rudi-font-family-sans: "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif` and `--rudi-font-family-mono: "IBM Plex Mono", ...`. The Roomy theme uses Rubik and the Soft theme uses Nunito.
- Theming docs: "These themes name web fonts (Rubik, Nunito) in their tokens, but Rudiment UI does not bundle them — you load them yourself."
- Inference: with Next.js, load IBM Plex Sans and IBM Plex Mono through `next/font/google` and set `--rudi-font-family-sans` and `--rudi-font-family-mono` to the font variables. The docs don't prescribe a Next.js-specific font method.

### Icons
- Icons are Iconify names (`icon="mdi:close"`) and are fetched from api.iconify.design at runtime by default.
- To bundle them instead: `npm install -D @iconify-json/mdi`, then `npx rudiment-ui-icons app --out app/rudiment-icons.json`. Call `registerRudiIcons(icons)` in a `'use client'` module rendered from the root layout.
- If the app sets a CSP and some icons still load from the API, add `api.iconify.design` to `connect-src`.

### MCP server
- It ships inside the package as bin `rudiment-ui-mcp` (stdio). It runs locally from node_modules and needs no network. Tools: `get_conventions`, `list_components`, `get_component`, `search`. Resources: `rudiment-ui://conventions` and `rudiment-ui://components.json`.
- **Claude Code**, run from the project root after `npm install rudiment-ui`:
  ```bash
  claude mcp add rudiment-ui -- npx --no rudiment-ui-mcp
  # shared via .mcp.json:
  claude mcp add --scope project rudiment-ui -- npx --no rudiment-ui-mcp
  ```
  The `.mcp.json` equivalent: `{ "mcpServers": { "rudiment-ui": { "command": "npx", "args": ["--no", "rudiment-ui-mcp"] } } }`
- Env override: `RUDIMENT_UI_MANIFEST=/path/to/components.json`.
- Static references: `node_modules/rudiment-ui/dist/llms.txt`, `llms-full.txt` and `components.json`. The README suggests a CLAUDE.md snippet pointing at llms.txt.

---

## B. Netlify Database

Sources:
- https://docs.netlify.com/build/data-and-storage/netlify-database/
- .../getting-started/
- .../local-development/
- .../migrations/
- .../tooling/
- .../cli/
- .../api/
- .../billing-and-usage/
- .../switch-to-netlify-database/
- https://raw.githubusercontent.com/netlify/context-and-tools/main/skills/netlify-database/SKILL.md

### What it is
- "a fully managed Postgres database built into the Netlify platform". Netlify handles provisioning, migrations and branching. The overview page was last updated Jun 16, 2026.
- **Underlying provider: the docs don't name one.** UNCERTAIN whether it runs on Neon.
- This product is not the legacy Neon extension (`@netlify/neon`, `NETLIFY_DATABASE_URL`), which is now called "legacy". The two use different env vars and don't conflict.
- Available on **credit-based plans only**.
- Branching: production deploys use the main database. Each deploy preview gets its own branch, copied from production data when the preview is first created. Agent runs also get their own branches.

### Provisioning
- CLI requirements: Netlify CLI 26.0.0 or later, Node 20.12.2 or later. `netlify db` is an alias for `netlify database`.
- Commands:
  ```bash
  netlify database init          # interactive: installs @netlify/database, choose Drizzle or raw SQL, scaffolds a migration, optional seed
  netlify database init --yes    # non-interactive defaults
  ```
- Manual route: `npm install @netlify/database` and write a migration in `netlify/database/migrations/`. **The database is auto-provisioned on the next deploy when `@netlify/database` is installed.** Without the package, you create the database in the UI (Data & Storage > Database > Create a database manually).

### Env vars
- `NETLIFY_DB_URL` is available in builds, functions, edge functions and agent runners. It points at the correct branch for each deploy.
- `getConnectionString()` from `@netlify/database` returns the same value.
- `NETLIFY_DATABASE_URL` belongs to the legacy extension and is not used.

### Client / ORM
- Native client:
  ```ts
  import { getDatabase } from '@netlify/database'
  const db = getDatabase()
  const rows = await db.sql`SELECT * FROM notes WHERE user_id = ${userId}`
  ```
  The tagged template is parameterized. `db.pool` is also available. The driver picks the connection type automatically depending on whether code runs in a function or edge function, or on a long-running server.
- Drizzle (first-class support):
  - Install: `npm install @netlify/database drizzle-orm@beta` and `npm install -D drizzle-kit@beta`. **The beta tag is required.** The `latest` tag lacks the adapter.
  - Query: `import { drizzle } from 'drizzle-orm/netlify-db'` then `export const db = drizzle({ schema })`. The connection is configured automatically.
  - Config: `drizzle.config.ts` must set `out: "netlify/database/migrations"`. Generate migrations with `npx drizzle-kit generate`.
- Any Postgres driver also works, for example `pg` or `postgres` using `NETLIFY_DB_URL`.

### Migrations
- Location: `netlify/database/migrations/`. Two formats are accepted: `<number>_<slug>.sql` files, or `<number>_<slug>/migration.sql` directories. They are applied in lexicographic order.
- Production deploys apply migrations right before publish, and a failure blocks the publish. Deploy previews apply them on each deploy, and a failure fails the deploy.
- Never edit an applied migration. Checksums are tracked, so an edited migration fails the deploy.
- Write backwards-compatible migrations, using expand and contract for breaking changes.
- CLI:
  ```bash
  netlify database migrations new --description "..." [--scheme sequential|timestamp]
  netlify database migrations apply
  netlify database migrations pull
  netlify database migrations reset
  netlify database status [--branch x] [--show-credentials] [--json]
  netlify database connect [--query "..."] [--json]
  netlify database reset    # local only
  ```

### Local development
- `netlify dev` starts a local Postgres-compatible database and stops it when the dev server stops. Migrations must be applied locally with `netlify database migrations apply`.
- For tests, use `@netlify/database-dev` (`NetlifyDB`) or `@netlify/dev` (`NetlifyDev`, which sets `NETLIFY_DB_URL`).
- UNCERTAIN: the docs don't specifically confirm that `NETLIFY_DB_URL` and `getDatabase()` resolve inside Next.js Route Handlers and Server Components under `netlify dev`. That is expected, because the CLI wraps `next dev` and injects env, but verify early.

### Pricing and limits
- Compute costs 10 credits per compute unit and bandwidth costs 20 credits per GB. Storage is currently free.
- Free plan: 3 DBs per account, 20 branches per DB, max 1 CU, 48 CU per billing period, 5 GB written, 5 GB bandwidth, 5 GB storage, 3-day backups, sleep after 5 minutes.
- Personal plan: 5 DBs, 100 branches, max 4 CU, 100 GB limits.
- Pro plan: 50 DBs, 300 branches, max 16 CU, always-on option.
- Not PCI-DSS certified. Not HIPAA-eligible by default.

---

## C. Netlify Identity

Sources:
- https://docs.netlify.com/manage/security/secure-access-to-sites/identity/overview/
- .../get-started/
- .../use-identity-in-functions/
- .../registration-login/
- .../identity-generated-emails/
- .../plans-and-pricing/
- npm `@netlify/identity@2.0.1` README (modified 2026-11-06)
- https://raw.githubusercontent.com/netlify/context-and-tools/main/skills/netlify-identity/SKILL.md
- https://www.netlify.com/blog/auth0-extension-identity-changes
- https://answers.netlify.com/t/netlify-identity-is-staying-feb-2026-reversal-what-changed-whos-affected-and-how-to-proceed/162733
- https://www.netlify.com/changelog/2026-05-02-netlify-identity-verify-request-origin

### Status: supported, not deprecated
- Netlify announced deprecation in 2025, then **reversed it in February 2026**. The Auth0 blog post carries a Feb 19, 2026 update saying Identity stays supported.
- The current docs carry no deprecation notice. Only "Git Gateway (deprecated)" is flagged.
- Identity is actively developed: `@netlify/identity` 2.0.1 was published in November 2026, and a CSRF helper was added in May 2026.
- Caveat: some older docs pages, such as the legacy usage-and-billing page, may still say "deprecated".

### Client library: `@netlify/identity` (the recommended one)
- Install with `npm install @netlify/identity`.
- `netlify-identity-widget` and `gotrue-js` are "Not recommended for new projects".
- The package is headless with plain function exports. Main exports: `signup`, `login`, `logout`, `getUser`, `oauthLogin`, `handleAuthCallback`, `acceptInvite`, `requestPasswordRecovery`, `updateUser`, `onAuthChange`, `hydrateSession`, `refreshSession`, `verifyRequestOrigin`, `admin.*`.
- Sessions use cookies: `nf_jwt` is the access JWT (1 hour by default) and `nf_refresh` is the refresh token. The browser refreshes automatically.
- Server-side functions require modern v2 Netlify Functions or Edge Functions. Lambda-style v1 handlers are not supported.
- **Local dev requires `netlify dev`** so the Identity endpoint is available.

### Next.js App Router pattern (from the README)
- The recommended split: run auth mutations (`login`, `signup`, `logout`, `oauthLogin`) in the browser, and run reads (`getUser()`) on the server.
- Server Components and Route Handlers can call `await getUser()` directly. It reads the cookie and opts the route into dynamic rendering. For an auth gate, `if (!user) redirect('/login')`.
- Server Actions can call `login()` and `logout()`. After such a mutation, navigate with `window.location.href`, not `redirect()`, so the new cookie is sent.
- Endpoints that you expose and that log users in need CSRF protection: call `verifyRequestOrigin(req)` first.
- Server-side token refresh: call `refreshSession()` in middleware or a handler. If you don't, an expired `nf_jwt` makes `getUser()` return null.
- Never use ISR or shared caching on user-specific pages. Always use `getUser()` rather than reading the cookie raw.
- `context.clientContext` and manual `Authorization: Bearer` verification are the legacy Lambda pattern. The new library handles JWT verification through cookies and the runtime.
- Roles live in `app_metadata.roles`. They can be assigned with an Identity event function (`export default { userSignup(event) { return { user: {...} } } }`).

### Email confirmation, recovery and invites
- Signup sends a confirmation email by default. Autoconfirm is a UI toggle: Identity > Emails > Confirmation template.
- Email links come back as `#confirmation_token=...`, `#recovery_token=...` or `#invite_token=...`. Call `handleAuthCallback()` on page load. It returns `{ type, user }`.
- Recovery flow: `requestPasswordRecovery(email)`, then on the callback `type === 'recovery'` the user is logged in, then `updateUser({ password })`.
- Rate limits: at most 3 confirmation emails per address per 24 hours, at least 15 minutes apart. At most 1 recovery email per 15 minutes, otherwise a 429.
- Emails come from no-reply@netlify.com. Custom templates and a custom sender require Pro.
- Registration is Open by default. Invite-only is available.
- External providers: Google, GitHub, GitLab, Bitbucket.
- Identity requires HTTPS.

### Enabling Identity
- **Dashboard only.** The Netlify skill says: "Identity config is dashboard-only. There is no public API."
- Enable at `https://app.netlify.com/projects/{site_name}/identity`, then select **Enable Identity**. Agent Runners enable it automatically. No CLI command exists for this.

### Limits and pricing
- Included at no extra cost on all credit-based plans.
- **Unlimited active users** and unlimited invite-only users. The old 1,000-user free cap applies to legacy plans only; on legacy plans, features depend on the Identity service level.

---

## D. Netlify + Next.js runtime, site creation and CI

Sources: https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/ and local `netlify sites:create --help` / `netlify init --help` (CLI 27.23.0).

### Runtime
- Zero configuration through the OpenNext adapter (`@netlify/plugin-nextjs`). It is auto-detected and auto-updated on each build.
- **Don't pin the adapter.** Supports Next.js 13.5 and later.
- Full support for App Router, React Server Components, Server Actions, Route Handlers, middleware (which runs as an Edge Function), ISR, next/image (through the Image CDN), Turbopack and Cache Components.
- No `netlify.toml` is required. If you want one, use a typical config: `[build] command = "npm run build"`, `publish = ".next"`. This config is inferred from the standard setup, not quoted from the docs.
- Skew protection is opt-in: set the env var `NETLIFY_NEXT_SKEW_PROTECTION=true`.
- Limitations:
  - Node middleware has no filesystem access and no C++ addons.
  - Headers and redirects are evaluated after middleware.
  - Netlify Forms needs extra code.

### Create a site under a specific team (non-interactive)
```bash
netlify sites:create --name <name> --account-slug <team-slug> [--json] [--disable-linking] [--auth <token>]
```
- Flags: `-a/--account-slug`, `-n/--name`, `--json`, `--disable-linking`, `-c/--with-ci` (initialize CI hooks), `-m/--manual` (manual CI setup), `-p/--prompt`.
- Without `--disable-linking`, the command links the current directory.
- To find team slugs: `netlify api listAccountsForUser`.

### Link a GitHub repo for continuous deployment
- `netlify init` configures continuous deployment for the linked project. It is **interactive**: it runs GitHub authorization or the Netlify GitHub App install flow.
- Options: `--git-remote-name origin`, `--manual`, `--force`, `--skip-agent-setup`, `--skip-mcp-setup`.
- `sites:create --with-ci` triggers the same flow.
- UNCERTAIN: no fully non-interactive Git-linking flag exists. The reliable options are:
  1. `netlify init` interactively, or `netlify init --manual`, which prints a deploy key and webhook to add to GitHub yourself.
  2. Connect the repo in the UI: Project configuration > Build & deploy > Link repository.
  3. Use the Netlify API (`updateSite` with `repo` / `build_settings` including `provider: "github"`, `repo_path`, `repo_branch`, `installation_id`). This requires the Netlify GitHub App to be already installed. The exact fields are unverified.
- The repo must be pushed to GitHub first.

---

## Uncertainties to verify during build
1. Whether Netlify Database runs on Neon. The docs don't say, and it doesn't matter for the code.
2. Whether `getDatabase()` and `NETLIFY_DB_URL` resolve inside Next.js server code under `netlify dev`. This is expected but not explicitly documented for Next.js.
3. Netlify Database requires a credit-based plan. Confirm the team is on one.
4. Git linking for continuous deployment likely needs an interactive or UI step.
5. Rudiment UI is pre-1.0 beta (0.13.0) and its API may shift. Pin the version.
