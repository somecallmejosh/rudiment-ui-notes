# UI built outside Rudiment UI

The app uses Rudiment UI (`rudiment-ui@0.13.0`) wherever a component fits. Rudiment is themed to the Figma design by overriding its `--rudi-*` tokens in `app/theme.css`. The pieces below are Tailwind plus plain HTML, or a Rudiment component with extra CSS, because Rudiment has no component or prop that produces the design.

| Feature | Where | What | Why |
|---|---|---|---|
| Logo | `components/logo.tsx` | `RudiIcon` feather + "Notes" wordmark in Pacifico | `RudiBrand` sets its own name typography; the design needs Pacifico at 23px. |
| Password show/hide | `components/password-field.tsx`, `.nt-password` in `globals.css` | `RudiInput` with an overlaid toggle button; the "Forgot" link sits in the label row | `RudiInput` has no trailing-slot or reveal prop. |
| Search field | `components/search-field.tsx`, `.nt-search` | `RudiInput` with a visually hidden label and a leading icon | `RudiInput` has no icon slot, and the design shows no visible label. The label stays for screen readers. |
| Inline note editor | `components/note-editor.tsx`, `.nt-field` | Native `input`/`textarea` with `aria-label`s, borderless until hover/focus | `RudiInput`/`RudiTextarea` always render a visible label and a bordered field. The design edits in place inside the read view. |
| Note list items | `components/note-list.tsx` | `next/link` rows with `RudiTag` chips | No list/listbox component matches a navigable list of note links with dividers. |
| Desktop 3-pane layout + tablet/mobile shell | `components/app-shell.tsx`, `components/notes-workspace.tsx` | CSS grid/flex with Tailwind | `RudiAppShell` offers a single sidebar + main area that becomes a slide-over below 900px. The design needs a fixed 272px sidebar, a header, list/editor/action columns, and on small screens a logo strip with a bottom tab bar instead of a drawer. |
| Bottom tab bar + floating "+" button | `components/app-shell.tsx`, `components/notes-workspace.tsx` | Links styled with Tailwind | Rudiment has no bottom navigation or FAB component. |
| "Cancel" secondary button | `.nt-btn-muted` on a ghost `RudiButton` | Filled grey background | Rudiment's `secondary` variant is outlined. The outlined look is used for the design's "border" buttons (Archive/Delete/Google). |
| Settings radio tiles | `.nt-tile` on `RudiRadio` inside `RudiRadioGroup` | Tile layout with the control on the right and the selected fill | `RudiRadio` renders a plain inline option. The tile look is CSS on top, so keyboard handling and semantics stay Rudiment's. |
| Empty-state boxes | `components/empty-message.tsx` | `RudiBox` with a grey fill | `RudiEmptyState` is a centered icon + title + action block; the design shows a one-line grey message with an inline link. |
| Tags list (tablet/mobile) | `app/(app)/tags/page.tsx` | Links with dividers | Same reason as the note list. |

## Smaller deviations from the design

- **Toast links.** The design's toasts include a link ("Archived Notes", "All Notes"). `rudiToast` takes plain-text title and description only, so the toasts show the message without the link.
- **Modal header.** `RudiDialog` renders its `title` as the heading with a close button. The icon box sits beside the body text rather than above the title.
- **Icons.** The Figma icons are an Iconly-style set. The app uses the closest Lucide icons through Iconify (`lib/icons.ts`), bundled offline in `app/rudiment-icons.json`.
