# Notes · built with Rudiment UI

A full-stack note-taking app built to test [Rudiment UI](https://rudiment-ui.netlify.app) on a real product design. Claude Code built it from a Figma file, using Rudiment's components, its MCP server, and its `llms.txt` docs. The gaps it found feed the next Rudiment UI releases.

- **Live app:** https://rudi-ui-notes.netlify.app
- **Rudiment UI project write-up:** [joshuabriley.com/projects/rudiment-ui](https://joshuabriley.com/projects/rudiment-ui/)

## Frontend Mentor

The design comes from the [Note-taking web app challenge](https://www.frontendmentor.io/challenges/note-taking-web-app-773r7bUfOG) on [Frontend Mentor](https://www.frontendmentor.io). Thank you to the Frontend Mentor team. Their challenges ship complete Figma files with a design system, light and dark modes, and desktop, tablet, and mobile layouts. That makes them a good test of a component library against a design it was not drawn for.

## Purpose

Rudiment UI is a React component library built on React Aria. A component library is easiest to judge on an app it did not anticipate. This project answers three questions about Rudiment:

- Can an AI agent build a production app with it, using only the package's own docs and MCP server?
- How much of a third-party design can the components and theme tokens produce?
- Which components or props are missing?

Each workaround in this app is a candidate for a Rudiment feature. The list is in [`docs/custom-ui.md`](docs/custom-ui.md).

## Features

- Create, edit, archive, restore, and delete notes
- Tags, tag filtering, and search across titles, tags, and content
- Light, dark, and system color themes
- Sans-serif, serif, and monospace font themes
- Email and password sign-up with email confirmation, Google sign-in, password reset, and change password
- Desktop three-pane layout, and tablet and mobile layouts with a bottom tab bar

## Stack

- **UI:** Rudiment UI `0.13.0`, themed by overriding its `--rudi-*` tokens in `app/theme.css`
- **Framework:** Next.js 16 App Router and Tailwind CSS v4
- **Auth:** Netlify Identity (`@netlify/identity`)
- **Data:** Netlify Database (managed Postgres) via `@netlify/database`, with migrations in `netlify/database/migrations`
- **Hosting:** Netlify, with continuous deploys from `main`

## Build process

Claude Code built the app in one working session on December 5, 2026. The steps were:

1. **Read the design.** Claude used the Figma MCP server to pull variables, component details, and screenshots for every page and breakpoint. It wrote the result to [`docs/figma-spec.md`](docs/figma-spec.md): colors, type scale, spacing, the screen inventory, and the interactions inferred from the screens. The prototype page had no readable flows, so the spec marks inferred behavior as such.
2. **Research the platform.** Claude read the Rudiment package, its Storybook docs, and the Netlify Database and Identity docs. It recorded the findings in [`docs/platform-research.md`](docs/platform-research.md).
3. **Plan.** The plan in [`tasks/todo.md`](tasks/todo.md) covered theming, schema, auth, layout, views, actions, settings, and verification.
4. **Build.** Claude used the Rudiment MCP server for component props and wrote Tailwind only where Rudiment had no fit.
5. **Deploy and verify.** Claude created the GitHub repo and the Netlify project, provisioned the database, and deployed. It tested the signed-in flows in Chrome on the production site after the owner signed in.

Questions Claude asked and the owner's answers are recorded in [`INSTRUCTIONS.md`](INSTRUCTIONS.md) for reuse on later projects.

## Decisions made during the build

- **Theme with tokens first.** The Figma variables map onto Rudiment's `--rudi-*` tokens for light, dark, and system modes. Most components needed no extra CSS.
- **CSS cascade layers.** Rudiment's CSS is imported into a `rudiment` cascade layer, and the app's custom CSS sits in `@layer components`. Tailwind utilities override both. This came from a bug found in testing, where unlayered custom CSS beat Tailwind utilities.
- **Raw SQL scoped by user.** `lib/db.ts` runs raw SQL through `@netlify/database`. Every query filters by the Identity user ID.
- **Full page load after login and logout.** The server reads the Identity cookie, so the app uses a full navigation after auth changes.
- **Icons.** The Figma file uses an Iconly-style set. Claude chose the closest Lucide icons through Iconify and bundled them offline in `app/rudiment-icons.json`.
- **Branding.** The favicon, Apple icon, manifest, and Open Graph and Twitter cards use the Rudiment UI mark and the style of its social card.
- **Pinned version.** Rudiment is pre-1.0, so `package.json` pins `0.13.0`.

## Departures from Rudiment UI

Claude used a Rudiment component wherever one matched the design. It built the pieces below with Tailwind and plain HTML, or added CSS on top of a Rudiment component. [`docs/custom-ui.md`](docs/custom-ui.md) has the full table.

| Feature | Approach | Rudiment gap |
|---|---|---|
| Password show/hide | `RudiInput` with an overlaid toggle button | No trailing slot or reveal prop |
| Search field | `RudiInput` with a hidden label and a leading icon | No icon slot |
| Inline note editor | Native `input` and `textarea` with `aria-label` | Form fields always render a visible label and border |
| Note and tag lists | `next/link` rows with `RudiTag` chips | No navigable list component |
| App layout | CSS grid and flex | `RudiAppShell` has one sidebar that becomes a drawer below 900px. The design needs three panes and a mobile bottom tab bar. |
| Bottom tab bar and "+" button | Styled links | No bottom navigation or floating action button |
| "Cancel" button | Ghost `RudiButton` with a gray fill | The `secondary` variant is outlined |
| Settings radio tiles | CSS on `RudiRadio` inside `RudiRadioGroup` | No tile variant |
| Empty states | `RudiBox` with a gray fill | `RudiEmptyState` is a centered icon block |

The design also has smaller differences. `rudiToast` accepts plain text only, so toasts omit the design's inline links. `RudiDialog` places its icon beside the body text rather than above the title.

The build also surfaced a framework constraint. Compound parts such as `<RudiCard.Header>` fail in React Server Components, so those components must live in `'use client'` files.

## Benefits

### Time

The build went from an empty folder to a deployed app with auth, a database, and every Figma screen in one session. The component library removed most of the UI work. Buttons, form fields, dialogs, toasts, tags, radio groups, and menus came from Rudiment with their states and behavior already built. The MCP server and `llms.txt` gave Claude exact props and conventions (`onPress`, value-based `onChange`, and required `label` props), which avoided guessing at the API.

### Accessibility

Rudiment's interactive components use React Aria. Keyboard support, focus management, and ARIA semantics come from the library for dialogs, radio groups, menus, and form fields. The custom pieces follow the same standard:

- Required `label` props mean every Rudiment form field has an accessible name.
- The search field keeps a visually hidden label, and the inline editor uses `aria-label`.
- The password toggle reports its state with `aria-pressed`.
- Navigation uses `nav`, `main`, `header`, and `aside` landmarks, and the current page link carries `aria-current`.
- Custom links and buttons have `focus-visible` styles.
- The settings tiles add CSS to `RudiRadio` and keep its semantics and keyboard handling.

### Feedback for Rudiment UI

The departures table above lists Rudiment's gaps against a real design: input slots, a hidden-label option, a navigable list, bottom navigation, toast actions, and a more flexible app shell. Each one has a working implementation in this repo to compare against.

## Development

```bash
pnpm install
netlify dev                               # http://localhost:8888, starts a local Postgres
netlify database migrations apply         # once, and after adding a migration
```

`netlify dev` doesn't proxy Identity, so signed-in screens need a deploy (preview or production).

## Checks

```bash
pnpm lint && npx tsc --noEmit && pnpm build
```
