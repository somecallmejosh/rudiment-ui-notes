# Note-Taking Web App — Implementation Spec (from Figma)

Source: https://www.figma.com/design/8iBUZtOM5BaYyAS7zYRbPT/note-taking-web-app (fileKey `8iBUZtOM5BaYyAS7zYRbPT`)
Screenshot any node with `get_screenshot(fileKey, nodeId)`. Values below come from Figma variables (`get_variable_defs`), `get_design_context` on key nodes, and screenshots. Anything marked **(inferred)** was read from a screenshot, not from a variable.

---

## 1. Page / frame inventory

### Figma pages
| Page | ID | Contents |
|---|---|---|
| Overview | `2254:22670` | Marketing cover (laptop mockup). Not needed for the build. |
| Design System | `2138:7686` | Style guides and component library |
| Prototype | `2254:22605` | Cover/template page only. **No readable prototype flows.** Interactions below are inferred from the screens. |
| Designs | `2158:9116` | All screens (desktop/tablet/mobile × light/dark) |

### Design System page (`2138:7686`)
| Frame | ID |
|---|---|
| Style Guide – Color | `2139:7746` |
| Style Guide – Typography (Sans/Inter) | `2139:9697` |
| Style Guide – Typography – Serif | `2325:32365` |
| Style Guide – Typography – Monospace | `2325:32480` |
| Style Guide – Spacing | `2144:10924` |
| Style Guide – Radius | `2144:11259` |
| Style Guide – Shadow | `2144:11100` |
| Style Guide – Grid System | `2144:11358` |
| Buttons section (Primary / Secondary / Border × 4 states) | `2145:11424` |
| Input section (Text Input × 6 states) | `2165:11968` |
| Icons section | `2359:17664` |
| Page Header section (desktop/tablet/mobile header + tablet/mobile "header control") | `2359:17668` |
| Menu bar section (tablet + mobile bottom nav) | `2359:17669` |
| Sidebar section (note list light/dark, nav sidebar, settings menu, right action menu) | `2359:17734` |
| Logo | `2359:17915` (instance `2359:17916`) |
| Modals section | `2359:17922` |
| Toast section | `2359:17967` |

### Designs page (`2158:9116`): screens
Desktop is 1440×900, tablet 768×1024 (some 744), mobile 375×812.

**Auth: Light**
| Screen | Desktop | Tablet | Mobile |
|---|---|---|---|
| Login | `2195:31136` | `2228:8938` | `2228:9135` |
| Login – Hover | `2218:5973` | – | – |
| Login – Focus | `2219:6883` | `2238:11645` | `2238:11692` |
| Login – Error | `2219:7032` | `2238:12106` | `2238:12128` |
| Login – Show Password | `2219:7095` | `2238:12319` | `2238:12341` |
| Signup | `2195:32240` | `2231:7165` | `2231:7176` |
| Forgot Password | `2195:32129` | `2231:6830` | `2231:6904` |
| Reset Your Password | `2195:32175` | `2231:6981` | `2231:6991` |

**Auth: Dark**
| Screen | Desktop | Tablet | Mobile |
|---|---|---|---|
| Login | `2195:32292` | `2238:12539` | `2238:12561` |
| Login – Hover | `2221:15438` | `2254:19968` | `2254:19987` |
| Login – Focus | `2221:15849` | `2254:20247` | `2254:20291` |
| Login – Error | `2225:6828` | `2254:20666` | `2254:20685` |
| Login – Show Password | `2225:6886` | `2254:20903` | `2254:20922` |
| Signup | `2195:32314` | `2238:13102` | `2238:13113` |
| Forgot Password | `2195:32347` | `2238:12818` | `2238:12837` |
| Reset Your Password | `2195:32336` | `2238:12962` | `2238:12972` |

**App: Light**
| Screen | Desktop | Tablet | Mobile |
|---|---|---|---|
| All Notes (list + selected note) | `2158:9117` | list `2226:7223`, detail `2228:8408` | list `2227:7443`, detail `2231:7511` |
| All Notes – Empty | `2173:19181` | `2231:9646` | `2231:9797` |
| All Notes – Serif font | `2325:30993` | – | – |
| All Notes – Monospace font | `2325:31836` | – | – |
| Create New Note | `2171:18206` | `2231:7676` | `2231:7779` |
| Create New Note – Active (tags field focused) | `2297:15935` | – | – |
| Archived Notes | `2173:20030` | `2231:9283`, `2231:8755` | `2231:9471`, `2231:8846` (detail) |
| Archived Notes – Empty | `2173:20364` | `2231:8987` | `2231:9140` |
| Tag Selected (Dev) | `2173:21657` | `2231:9941`, `2231:42546`, `2231:42804` | `2231:42881` (Tags list), `2231:43061` (tagged list), `2231:42729` (detail) |
| Search | `2173:23295` | `2231:43264`, `2231:43779` | `2231:43568` (search results), `2231:43856` (detail) |
| Search – Archived note selected | `2173:23524` | `2231:43924`, `2231:44062` | `2231:44071` ("Go back" detail of archived note) |
| Search – Empty | `2173:23849` | `2231:44216` | `2231:44226` |
| Settings – Color Theme | `2180:25560` | `2231:44357` (menu), `2236:9393` | `2236:9704` (menu), `2236:9521` |
| Settings – Font Theme | `2180:26596` | `2236:9821` (menu), `2236:9896` | `2236:10071` (menu), `2236:10021` |
| Settings – Change Password | `2180:27348` | `2236:10387` (menu), `2236:10396` | `2236:10631` (menu), `2236:10589` |
| Delete Note modal | `2207:34340` | `2236:10774` | `2236:10870` |
| Archive Note modal | `2207:34621` | `2286:16300` | `2236:10979` |
| Toast example | `2218:5691` | `2236:11174` | `2236:11182` |

**App: Dark**
| Screen | Desktop | Tablet | Mobile |
|---|---|---|---|
| All Notes | `2171:16976` | `2238:13286`, `2238:13296` | `2238:18397`, `2238:18713` |
| All Notes – Empty | `2173:19408` | `2254:11785` | `2254:11796` |
| Create New Note | `2171:18456` | `2254:11462` | `2254:11582` |
| Archived Notes | `2173:20904` | `2254:12084`, `2254:12095` | `2254:12312`, `2254:12322` |
| Archived – Empty | `2173:21225` | `2254:12523` | `2254:12674` |
| Tag Selected | `2173:22199` | `2254:12978`, `2254:13912`, `2254:14206` | `2254:13089`, `2254:14370`, `2254:14576` |
| Search | `2173:24662` | `2254:15065`, `2254:15366` | `2254:15449`, `2254:15661` |
| Search – Archived Note | `2173:24890` | `2254:15734`, `2254:15873` | `2254:15950`, `2254:15961` |
| Search – Empty | `2173:25149` | `2254:16413` | `2254:16553` |
| Settings – Color Theme | `2180:26109` | `2254:17007`, `2254:17283` | `2254:17019`, `2254:17441` |
| Settings – Font Theme | `2180:26977` | `2254:17558`, `2254:17566` | `2254:17616`, `2254:17624` |
| Settings – Change Password | `2180:27934` | `2254:18163`, `2254:18171` | `2254:18213`, `2254:18221` |
| Delete Note modal | `2208:35460` | `2254:18548` | `2254:18650` |
| Archive Note modal | `2208:35985` | `2254:18842` | `2254:18863` |
| Toast example | `2254:19061` | `2254:19332` | `2254:19341` |

Some frames are named "Mobile … – Light" but sit in the dark row (e.g. `2238:18397`). Go by the screenshot.

---

## 2. Design tokens

### 2.1 Colors (Figma variables `colors/*`)
| Token | Hex |
|---|---|
| neutral-950 (= base/black) | `#0E121B` |
| neutral-900 | `#191B25` |
| neutral-800 | `#232530` |
| neutral-700 | `#2B303B` |
| neutral-600 | `#525866` |
| neutral-500 | `#717784` |
| neutral-400 | `#99A0AE` |
| neutral-300 | `#CACFD8` |
| neutral-200 | `#E0E4EA` |
| neutral-100 | `#F3F5F8` |
| neutral-50 | `#F5F7FA` |
| neutral-0 (= base/white) | `#FFFFFF` |
| blue-700 | `#2547D0` |
| blue-500 | `#335CFF` |
| blue-50 | `#EBF1FF` |
| green-500 | `#21C16B` |
| green-100 | `#D1FBE9` |
| red-500 | `#FB3748` |
| red-100 | `#FFD5D8` |

There are **no light/dark modes on the variables**. Dark screens just use different raw tokens. Below is the semantic mapping, taken from design context on dark nodes plus screenshots:

| Semantic role | Light | Dark |
|---|---|---|
| App background / panels | white | neutral-950 |
| Auth page background | neutral-100 | neutral-700 (inferred) |
| Auth card bg / border | white / neutral-200 | neutral-950 / neutral-800 (inferred) |
| Tablet/mobile header bar (logo strip) | neutral-100 | neutral-800 |
| Bottom menu bar | white | neutral-950 |
| Borders / dividers | neutral-200 | neutral-800 |
| Primary text | neutral-950 | white |
| Secondary text (nav items, body meta) | neutral-700 | neutral-200 |
| Muted text (section label "Tags", placeholders, hints) | neutral-500 | neutral-400 |
| Descriptive/subtext (settings descriptions) | neutral-700 | neutral-300 |
| Active nav item bg | neutral-100 | neutral-800 |
| Selected note in list bg | neutral-100 | neutral-800 |
| Tag chip bg / text | neutral-200 / neutral-950 | neutral-700 / white |
| Note date text | neutral-700 | neutral-300 |
| Active nav icon | blue-500 | blue-500 |
| Settings radio tile (selected) bg / border | neutral-100 / neutral-200 | neutral-800 / neutral-700 |
| Settings radio tile (unselected) border | neutral-200 | neutral-800 |
| Tile icon box bg / border | white / neutral-200 | neutral-950 / neutral-700 |
| Bottom-nav active item bg | blue-50 | neutral-700 (inferred) |
| Primary button | blue-500 bg, white text | same |
| Danger button | red-500 bg, white text | same |
| Modal overlay | black ~50% (`Rectangle 43` full-screen) (inferred) | same |
| Toast success icon | green-500 | green-500 |
| Error border/text | red-500 | red-500 |

### 2.2 Typography
There are three font themes. Each one defines the same six presets; only the family changes.

| Theme | Family (Google Fonts) |
|---|---|
| Sans-serif (default) | **Inter** |
| Serif | **Noto Serif** |
| Monospace | **Source Code Pro** |

| Preset | Size | Weight | Line height | Letter spacing | Used for |
|---|---|---|---|---|---|
| text-preset-1 | 24px | 700 | 120% | -0.5px | Page titles ("All Notes"), note title in editor, auth headings |
| text-preset-2 | 20px | 700 | 120% | -0.3px | (secondary headings; listed in guide) |
| text-preset-3 | 16px | 600 | 120% | -0.3px | Note list item titles, settings section title, modal title |
| text-preset-4 | 14px | 500 | 120% | -0.2px | Nav items, buttons, labels, tile titles |
| text-preset-5 | 14px | 400 | 130% | -0.2px | Body/note content, descriptions, inputs |
| text-preset-6 | 12px | 400 | 120% | -0.2px | Tag chips, dates, hints, toast text, tile descriptions |

- **Logo wordmark:** "Notes" in **Pacifico** Regular, 23px, letter-spacing -0.46px, next to a 28px feather icon with a 10px gap. Wordmark color is neutral-950 in light and white in dark. The feather is blue-500.
- The style guide pages themselves use "Public Sans" for their doc chrome. The app does not use it.
- Mobile headings appear larger (the "All Notes" title on mobile is still about 24px bold). Use preset-1 everywhere.
- The font theme applies globally to all app text (see `2325:30993` serif and `2325:31836` mono).

### 2.3 Spacing (`spacing/*`)
`0`=0, `025`=2, `050`=4, `075`=6, `100`=8, `150`=12, `200`=16, `250`=20, `300`=24, `400`=32, `500`=40, `600`=48, `800`=64, `1000`=80 (`1600`=128 exists in the doc chrome).

### 2.4 Radius
`0`, `4`, `6`, `8`, `10`, `12`, `16`, `20`, `24`, `full`=999px.
Where each is used: tag chip 4, note list item 6, buttons/inputs/nav items/toast 8, settings tiles, icon boxes and auth card 12, modal 8–12 (inferred), FAB full.

### 2.5 Shadows
- **Small:** `0 4px 6px 0 rgba(240,240,240,0.6)` (`#F0F0F099`)
- **Large:** `0 8px 12px 0 rgba(240,240,240,0.6)`

These are used on the auth card, toasts and modals. On dark screens the shadow is effectively invisible; use a dark equivalent or none.

### 2.6 Grid / breakpoints (`2144:11358`)
| Breakpoint | Frame width | Grid |
|---|---|---|
| Desktop | 1440 | 272px sidebar + 12 cols × 70px, 24px gutter, 32px side margin |
| Tablet | 768 | 8 cols × 67px, 24px gutter, 32px margin |
| Mobile | 375 | 8 cols, 16px margin (inferred) |

Suggested CSS breakpoints: mobile < 768, tablet 768–1023 (uses the mobile-style single-column + bottom nav layout), desktop ≥ 1024 (3-pane layout). The tablet and mobile designs share the same structure.

---

## 3. Screens and states

### 3.1 Desktop app shell (≥1024)
Reference: `2158:9117`. Columns, left to right:
1. **Sidebar [Navigation]** (`2359:17856`): 272px wide, full height, right border neutral-200, padding 12px 16px, gap 16.
   - Logo row (py 12).
   - Top items with gap 4: "All Notes" (Home icon) and "Archived Notes" (Archive icon). Each item is padding 10px 12px, radius 8, gap 8, with a 20px icon and text-preset-4.
   - Active item: neutral-100 bg, blue-500 icon, neutral-950 text, chevron-right on the far right. Inactive items use neutral-700 text.
   - Divider (1px neutral-200).
   - "Tags" label (preset-4, neutral-500, px 8).
   - Tag list: one item per unique tag (Tag icon + name), sorted alphabetically. Active state matches the top items.
2. **Page header** (`2359:17725`): 1168×81, bottom border, padding about 32px horizontally.
   - Left: title (preset-1). Possible titles: "All Notes", "Archived Notes", "Settings", "Notes Tagged: **Dev**", "Showing results for: **Dev**". For the last two, the prefix is neutral-600 and the term is neutral-950.
   - Right: search input (300×44, magnifier icon, placeholder "Search by title, content, or tags…") followed by a Settings gear icon button.
3. **Note list column** (`Sidebar [All Notes]` `2359:16829` light / `2359:16865` dark): 290px wide, pl 32, pr 16, pt 20, right border.
   - Full-width primary button "+ Create New Note".
   - Optional helper text (preset-5, neutral-700):
     - Archived: "All your archived notes are stored here. You can restore or delete them anytime."
     - Tag view: 'All notes with the "Dev" tag are shown here.'
   - List of note items. Each item is padding 8, radius 6, gap 12 and contains:
     - title (preset-3)
     - tag chips row (gap 4; chip padding 2px 6px, radius 4, preset-6)
     - date (preset-6, format `29 Oct 2024`)
   - Items are separated by 1px dividers. The selected item has a neutral-100 bg (neutral-800 in dark).
4. **Note detail / editor** (588px, padding 20px 24px):
   - Title (preset-1).
   - Meta rows, label column about 115px wide, each with an icon and label text in neutral-700, value in neutral-950:
     - "Tags" (tag icon) → comma-separated list
     - "Status" (loading/spinner icon) → "Archived". Shown only for archived notes.
     - "Last edited" (clock icon) → date
   - Divider.
   - Body text (preset-5, preserves line breaks; plain text).
   - Bottom divider.
   - Footer: "Save Note" (primary) and "Cancel" (secondary).
5. **Right action menu** (`2359:17910`): 258px wide, padding 20px 16px, left border. Contains border buttons (full width, icon + label):
   - Active note: "Archive Note" + "Delete Note"
   - Archived note: "Restore Note" (Refresh-left icon) + "Delete Note"

### 3.2 Desktop screens and states
- **All Notes** (`2158:9117`): list of active (non-archived) notes, newest first. The first note is selected and its content is shown.
- **All Notes – Empty** (`2173:19181`): the list area shows a neutral-100 rounded box (radius 8, padding 8, preset-5) reading "You don't have any notes yet. Start a new note to capture your thoughts and ideas." The detail and right columns are blank, and the sidebar Tags section is hidden (no tags exist).
- **Create New Note** (`2171:18206`):
  - An "Untitled Note" item appears at the top of the list, highlighted.
  - The editor shows placeholders:
    - title: "Enter a title…"
    - Tags: "Add tags separated by commas (e.g. Work, Planning)"
    - Last edited: "Not yet saved" (muted)
    - body: "Start typing your note here…"
  - There is no right action menu.
  - **Active state** (`2297:15935`): the focused tags field shows a 1px dark border (radius 4–6) with the typed value "Dev".
- **Archived Notes** (`2173:20030`): the list shows archived notes only, with helper text. The detail view shows a Status row and the right menu shows Restore/Delete.
- **Archived – Empty** (`2173:20364`): helper text followed by the box "No notes have been archived yet. Move notes here for safekeeping, or <u>create a new note.</u>" The underlined text is a link that starts note creation.
- **Tag Selected** (`2173:21657`):
  - The sidebar tag item "Dev" is active (blue icon, chevron).
  - Header reads "Notes Tagged: Dev".
  - The list shows notes with that tag, **including archived ones** (e.g. TypeScript Migration Guide), plus helper text.
- **Search** (`2173:23295`):
  - Header search holds the query and the header title becomes "Showing results for: Dev".
  - Results match **title, content, or tags** and **include archived notes**.
  - Selecting an archived result (`2173:23524`) shows Status: Archived and the Restore button.
- **Search – Empty** (`2173:23849`): box "No notes match your search. Try a different keyword or <u>create a new note.</u>"
- **Settings**: Color Theme `2180:25560`, Font Theme `2180:26596`, Change Password `2180:27348`.
  - The note-list and right columns are replaced by a **Settings Menu** (`2359:17890`, 258px, pl 32, pt 20), which lists:
    - Color Theme (Sun icon)
    - Font Theme (Type "Tт" icon)
    - Change Password (Lock icon)
    - a divider
    - Logout (Logout icon)
  - The active item gets the nav-item active style with a chevron.
  - Content area (528px wide, starts 32px from the menu, 32px top) — see 3.4.
- **Delete modal** (`2207:34340`): overlay over the entire app, with a centered 440px modal (see 4.7).
- **Archive modal** (`2207:34621` / dark `2208:35985`).
- **Toast** (`2218:5691`): bottom-right of the content area, about 390×32, 16–32px from the bottom (see 4.8).

### 3.3 Tablet (768) and mobile (375)
Layout is a single column (`2226:7223`, `2227:7443`):
- **Top logo bar** ("Tablet/Mobile – Page Header" `2359:16969` / `2359:16987`): neutral-100 bg (neutral-800 in dark), logo on the left, height 74 (tablet) or 54 (mobile), padding 24/16.
- **Content surface**: white (neutral-950 in dark) with rounded top corners (about 8–12px). Padding is 32px horizontal on tablet and 16px on mobile, with pt 24.
  - Page title (preset-1) at the top: "All Notes", "Archived Notes", "Tags", "Search", "Settings".
- **Bottom Menu Bar** (`2359:16902` tablet 74px with labels, `2359:16943` mobile 56px icons only):
  - Five items: Home, Search, Archived, Tags, Settings.
  - Tablet items are separated by vertical 1px dividers. The active item has a blue-50 rounded (radius 4–8) bg and blue-500 icon/text.
  - There is a top shadow and border.
- **FAB:** 48–64px blue-500 circle with a white Plus icon, bottom-right above the menu bar. It appears on the list screens (All Notes, Tags, tagged list, Search results).
- **List screens:** the same note items as desktop, full width.
- **Note detail** (`2228:8408`, `2231:7511`):
  - Replaces the list, with a "Page Header Control" bar (`2359:16998` tablet / `2359:17019` mobile).
  - Left side: "< Go Back".
  - Right side: Delete icon (trash), Archive icon (or Restore icon for archived notes), "Cancel" (neutral-600 text button) and "Save Note" (blue-500 text button).
  - A divider follows, then the same title/meta/body layout as desktop.
- **Create note** (`2231:7779`): the control bar has only Go Back, Cancel and Save Note. The editor shows the same placeholders as desktop.
- **Tags tab** (`2231:42881`): title "Tags", then a list of tag rows (tag icon + name, separated by dividers). Tapping a tag opens `2231:43061`:
  - "< Go Back"
  - "Notes Tagged: Dev"
  - helper text, then the note list
- **Search tab** (`2231:43568`): title "Search", a full-width search input (neutral-50 bg in its filled state), the helper text 'All notes matching "Dev" are displayed below.', then the results.
- **Archived tab** (`2231:9471`): title "Archived Notes", helper text, list. Archived detail is `2231:8846`.
- **Settings tab** (`2236:9704`): title "Settings" with the menu list (Color Theme, Font Theme, Change Password, divider, Logout).
  - Each subpage (e.g. `2236:9521`) has a "< Settings" back link, a large title "Color Theme", the subtitle, the tiles, and an "Apply Changes" button aligned right.
- **Empty states:** the same neutral-100 boxes as desktop.
- **Modals:** a mobile variant of the modal (343px wide, `2359:17934` / `2359:17956`) centered over a dimmed screen.
- **Toast:** full-width-ish within the 16px margins, above the bottom nav.

### 3.4 Settings content
- **Color Theme:**
  - Heading "Color Theme" (preset-3) and subtitle "Choose your color theme:" (preset-5).
  - Three radio tiles with gap 16. Each tile is 72px tall, padding 16, radius 12, 1px border, and contains a 40px icon box (radius 12), a title (preset-4), a description (preset-6), and a radio on the right.

    | Title | Description | Icon |
    |---|---|---|
    | Light Mode | "Pick a clean and classic light theme" | Sun |
    | Dark Mode | "Select a sleek and modern dark theme" | Dark mode (half-moon) |
    | System | "Adapts to your device's theme" | Light mode / auto icon |

  - The selected tile is filled (neutral-100 / neutral-800). The radio is a blue-500 ring with a dot; unselected radios are a neutral-200 ring.
  - "Apply Changes" primary button, right-aligned.
- **Font Theme:**
  - Heading "Font Theme" and subtitle "Choose your font theme:".
  - Three tiles, each with an "Aa" glyph rendered in its own font:

    | Title | Description |
    |---|---|
    | Sans-serif | "Clean and modern, easy to read." |
    | Serif | "Classic and elegant for a timeless feel." |
    | Monospace | "Code-like, great for a technical vibe." |

  - "Apply Changes" button.
- **Change Password:**
  - Heading "Change Password".
  - Password inputs, each with a show/hide eye toggle:
    - "Old Password"
    - "New Password", with the hint "ⓘ At least 8 characters"
    - "Confirm New Password"
  - "Save Password" primary button, right-aligned.
- **Logout:** a menu action (no screen).

### 3.5 Auth screens (all breakpoints)
- **Layout:** page bg neutral-100 (dark: neutral-700, inferred). Centered card: 540px wide, white, 1px neutral-200 border, radius 12, padding 48px 48px (inferred), Large shadow. On mobile the card is full-width with 16px margins and smaller padding.
- **Card header:** centered logo, then heading (preset-1), then subtitle (preset-5, neutral-600).

**Login** (`2195:31136`):
- Heading "Welcome to Note". Subtitle "Please log in to continue".
- Fields:
  - "Email Address", placeholder `email@example.com`
  - "Password", with the "Forgot" link (preset-6, underlined, neutral-600) right-aligned in the label row and an eye toggle in the field
- Primary full-width "Login" button.
- Divider, then "Or log in with:".
- Full-width border button with the Google "G" logo and "Google".
- Divider, then "No account yet? **Sign Up**" (link).

Login states:
- Hover `2218:5973`: inputs get a neutral-50 bg and the button turns blue-700.
- Focus `2219:6883`: 2px focus ring.
- Error `2219:7032`: red border, plus "ⓘ Please enter a valid email address." in red (preset-6) below the field.
- Show Password `2219:7095`: the eye toggles to Hide (eye-slash) and the password shows as plain text.

**Signup** (`2195:32240`):
- Heading "Create Your Account". Subtitle "Sign up to start organizing your notes and boost your productivity."
- Email field, and a Password field with the hint "ⓘ At least 8 characters".
- "Sign up" button, then the Google button.
- "Already have an account? **Login**".

**Forgot Password** (`2195:32129`):
- Heading "Forgotten your password?". Subtitle "Enter your email below, and we'll send you a link to reset it."
- Email field.
- "Send Reset Link" button.

**Reset Your Password** (`2195:32175`):
- Heading "Reset Your Password". Subtitle "Choose a new password to secure your account."
- "New Password" with the hint "At least 8 characters".
- "Confirm New Password".
- "Reset Password" button.

---

## 4. Component inventory

1. **Logo** (`2359:17916`): blue feather SVG at 28px, plus "Notes" in Pacifico 23px.
2. **Primary Button** (`2145:11442`): padding 12px 16px, radius 8, gap 8, preset-4 white text.

   | State | Style |
   |---|---|
   | Default | blue-500 |
   | Hover | blue-700 |
   | Focus | blue-500 with a 2px offset ring (neutral-400/500) |
   | Disabled | neutral-100 bg, neutral-300 text |

   The **Danger** variant (Delete Note in the modal) uses red-500 and is otherwise the same.
3. **Secondary Button** (`2195:30815`): this is "Cancel".

   | State | Style |
   |---|---|
   | Default | neutral-100 bg, neutral-600 text |
   | Hover | white bg, 1px neutral-300 border, neutral-950 text |
   | Focus | white bg, dark border, focus ring |
   | Disabled | neutral-50 bg, neutral-300 text |

4. **Border Button** (`2195:32540`): icon + label. Used for Archive/Restore/Delete in the right menu and for the Google button.

   | State | Style |
   |---|---|
   | Default | white bg, 1px neutral-300 border, neutral-950 text |
   | Hover | neutral-100 bg, no border, neutral-600 text |
   | Focus | focus ring |
   | Disabled | neutral-50 bg, muted text |

5. **Text Input** (`2195:28198`): states Placeholder / Hover / Focus / Disabled / Filled / Error.
   - Layout: label (preset-4, neutral-950) → field (padding 12px 16px, radius 8, 1px neutral-300 border, optional left and right 20px icons, preset-5) → hint row (ⓘ icon + preset-6, neutral-600).
   - Hover: neutral-50 bg.
   - Focus: neutral-950 border plus a 2px neutral-500 offset ring.
   - Disabled: neutral-50 bg with muted text and icons.
   - Error: red-500 border and red-500 hint.
   - Placeholder text color: neutral-500.
6. **Search Input:** a text input with a leading search icon. Desktop width 300px.
7. **Tag chip:** padding 2px 6px, radius 4, preset-6. Light: neutral-200 bg. Dark: neutral-700 bg, white text.
8. **Note list item:** title + tag chips + date. Has default and selected states. Divider between items.
9. **Sidebar nav item:** icon 20 + label + optional chevron. Default / active (bg, blue icon, chevron) / hover (inferred: bg neutral-100).
10. **Settings menu item:** the same pattern as the sidebar nav item.
11. **Radio tile** (theme/font option): states selected and unselected (see 3.4).
12. **Page header:** desktop (title + search + settings icon); tablet/mobile logo bar; tablet/mobile "header control" (Go Back + icon actions + Cancel / Save Note text buttons).
13. **Bottom menu bar:** tablet with labels, mobile icon-only. Light and dark variants. Active item highlighted.
14. **FAB:** circular blue button with a plus icon (tablet/mobile).
15. **Modal** (`2359:17923` delete 440×175, `2359:17945` archive 440×193; mobile 343px):
    - Top section: padding 20, gap 16. Contains a 40px icon box (neutral-100 bg, radius 8, Delete or Archive icon), a title (preset-3) and body text (preset-5, neutral-700).
    - A 1px divider.
    - Bottom section: padding 16px 20px, right-aligned buttons "Cancel" (secondary) and "Delete Note" (red) or "Archive Note" (blue).
    - Card: white, radius 12. Dark: neutral-700 bg with a neutral-600 border (inferred from `2208:35985`).
    - Copy:
      - Delete: "Are you sure you want to permanently delete this note? This action cannot be undone."
      - Archive: "Are you sure you want to archive this note? You can find it in the Archived Notes section and restore it anytime."
16. **Toast** (`2359:17967`): 390×32, padding 8, radius 8, 1px neutral-200 border, white bg (dark: neutral-800 bg, neutral-700 border, inferred), gap 8.
    - Contents: green-500 check-circle (16px), message (preset-6), optional underlined link, close X (16px, neutral-400).

    | Message | Link |
    |---|---|
    | "Note saved successfully!" | – |
    | "Note archived." | "Archived Notes" |
    | "Note permanently deleted." | – |
    | "Note restored to active notes." | "All Notes" |
    | "Settings updated successfully!" | – |
    | "Password changed successfully!" | – |
    | "Tag added successfully!" | – |
    | "Tag removed successfully!" | – |

    Auto-dismiss is not specified; suggest about 3–5s, closable manually.
17. **Empty-state box:** neutral-100 bg (dark: neutral-800), radius 8, padding 8, preset-5, with an inline underlined link.
18. **Divider:** 1px neutral-200 (dark: neutral-800).

---

## 5. Functional requirements (inferred)

**Auth**
- Email/password signup and login. Validation includes email format and a minimum password length of 8.
- Google OAuth button on login and signup.
- Forgot password sends a reset link by email. The reset page takes a new password and a confirmation, which must match.
- Logout lives in Settings.

**Notes CRUD**
- Note fields: `id`, `title`, `tags` (string[]), `content` (plain text, multiline), `isArchived` (bool), `lastEdited` (date), `createdAt`.
- Create: "+ Create New Note" (desktop) or the FAB (mobile/tablet) opens a blank editor. Until it is saved, an "Untitled Note" placeholder item sits at the top of the list.
- Edit: in the detail view, title, tags and body are inline-editable fields.
  - **Save Note** persists changes, updates `lastEdited`, and shows the "Note saved successfully!" toast.
  - **Cancel** reverts unsaved changes; on create it discards the draft.
- **Tags are entered as a comma-separated string.** Parse by trimming each tag and dropping empties. Dedupe case-insensitively (suggested). Display them joined with ", ".
- The sidebar/Tags list holds all unique tags across notes, sorted alphabetically. Its source of truth is the tags in existing notes (inferred).
- Delete: from the right menu, or the trash icon on mobile. Opens a confirm modal. Confirming permanently deletes the note and shows the "Note permanently deleted." toast.
- Archive: opens a confirm modal. Confirming sets `isArchived=true` and shows "Note archived." with a link to Archived Notes.
- Restore (archived notes only): no modal is shown. Sets `isArchived=false` and shows "Note restored to active notes." with a link to All Notes.

**Views**
- All Notes shows active notes only. Archived Notes shows archived notes only.
- Tag filter shows notes having that tag, both active and archived.
- Search runs case-insensitive substring matching across **title, tags and content**, over active and archived notes. Desktop search lives in the header; mobile/tablet search is its own tab. Live filtering as you type is suggested.
- Sort lists by `lastEdited` descending.
- Desktop auto-selects the first note in the list. Mobile/tablet navigates list → detail with "Go Back".
- Each view's empty state is described in section 3.2.

**Settings (persisted per user, e.g. DB + localStorage for first paint)**
- Color theme: Light / Dark / System. System follows `prefers-color-scheme`. Takes effect on **Apply Changes** and shows the "Settings updated successfully!" toast.
- Font theme: Sans-serif (Inter) / Serif (Noto Serif) / Monospace (Source Code Pro). Applies to all app text on **Apply Changes**.
- Change password: old, new (minimum 8) and confirm. Shows the "Password changed successfully!" toast.

**Accessibility (implied by the designs)**
- Visible focus rings on all buttons and inputs.
- Password show/hide toggles.
- Modals need a focus trap and Esc to close.
- Routes suggested: `/login`, `/signup`, `/forgot-password`, `/reset-password`, `/` (all notes), `/archived`, `/tags`, `/tags/[tag]`, `/search?q=`, `/notes/[id]`, `/settings/(color-theme|font-theme|change-password)`.

**Sample data seen in the designs (for seeding)**
| Title | Tags | Date | Archived |
|---|---|---|---|
| React Performance Optimization | Dev, React | 29 Oct 2024 | no |
| Japan Travel Planning | Travel, Personal | 28 Oct 2024 | no |
| Favorite Pasta Recipes | Cooking, Recipes | 27 Oct 2024 | no |
| TypeScript Migration Guide | Dev, React, TypeScript | 26 Oct 2024 | **yes** |
| Weekly Workout Plan | Dev, React (sic) | 25 Oct 2024 | no |
| Gift Ideas | Personal, Shopping | 20 Oct 2024 | **yes** |
| React Component Library | Dev, React | 15 Oct 2024 | **yes** |
| Meal Prep Ideas | Cooking, Health, Recipes | 12 Oct 2024 | no |
| Reading List | Personal, Dev | 05 Oct 2024 | no |
| Fitness Goals 2025 | Fitness, Health, Personal | 22 Sep 2024 | no |

---

## 6. Icons and logo
Icon set: `2359:17664`. All icons are 24×24 outline glyphs at about 1.5px stroke, rendered at 20px in nav and 16px in meta rows and toasts. Export them as SVG via `get_design_context` / `download_assets`, or substitute a matching outline set (Iconly-style).

| Name | Node | Use |
|---|---|---|
| Show (eye) | `2195:28161` | Password reveal |
| Hide (eye-slash) | `2195:32503` | Password hide |
| info circle | `2195:28160` | Input hint / error |
| Search | `2195:29929` | Search input, bottom nav |
| Setting (gear) | `2195:29984` | Header settings, bottom nav |
| Refresh left | `2195:32534` | Restore Note |
| Archive (box with down arrow) | `2195:32646` | Archive, nav "Archived Notes" |
| Delete (trash) | `2195:32684` | Delete Note |
| Check circle (filled) | `2195:33706` | Toast success |
| Close remove (X) | `2195:33711` | Toast close |
| Home | `2195:34164` | All Notes nav |
| Tag | `2195:34163` | Tags |
| Sun | `2195:34162` | Light Mode tile, Color Theme menu |
| Dark mode (half moon) | `2195:34166` | Dark Mode tile |
| Light mode (sun with slash/auto) | `2195:34165` | System tile |
| Type ("Tт") | `2195:34159` | Font Theme menu |
| Lock (`iconly-icon-export-…`) | `2195:34160` | Change Password menu |
| Logout | `2195:34161` | Logout |
| Plus | `2227:8399` | FAB / create |
| Menu (vertical dots) | `2310:16317` | (unused in screens) |
| Arrow – Left 2 (chevron left) | `2311:16488` | Go Back |
| Loading (dashed circle) | `2364:23995` | "Status" meta row |
| Circle Clock | `2364:24000` | "Last edited" meta row |
| Sans Serif / Serif / Monospace ("Aa") | `2364:24391` / `2364:24379` / `2364:24366` | Font tiles |
| Chevron Right MD | `2364:24470` | Active nav item indicator |
| Google "G" logo | in login/signup | OAuth button |

**Logo:** feather/quill glyph (Feather node `2195:31481`, blue-500) plus "Notes" in Pacifico, with a 10px gap. The style-guide headers use a white version on neutral-950.
