# `freedom://dapps`

How to read this: [`README.md`](README.md).

## 1. What it is

The launcher: a page of the host, at `freedom://dapps`, with a tile for
each added dApp. It is opened:

- from the dApps pane, by the **Added dApps** figure of its Summary
  (`dapps-open-launcher`);
- from a details page and from the log's page, by the link "← All dApps"
  over each (`dapp-back`, `log-back`), in the same tab;
- by a details page itself, in the same tab, once its dApp is removed
  there (`dapp-remove`).

A tab that opens the page shows it with the search field empty.

The launcher, the details pages (`freedom://dapps/<key>`) and the log's
page (`freedom://dapps/log`) are one page of the host: the two screens of
§3.3 stand in place of all three. A tile and **Log** show their page in
the launcher's own tab, and the link back from each shows the launcher
there. (**History** on a details page opens the log's page in a new tab;
`details.md` §4.)

Ruled by `SPEC.md` §10.3 (the page), §10.1 (the state colours, and a
dApp's state away from its tab, for a tile's dot), §10.7 (the screens
shown in place of the page), §10.8 (the development realm), §6.11 (the
lock) and §6.12 (the session log). Those say why; this says what is on
the page.

## 2. States

<!-- generated:states launcher; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `launcher/empty` | No dApps yet: the count, the search, Log and Files, and the empty page | [page](../mocks/launcher/empty.html) | [dark](../mocks/launcher/empty.dark.png), [light](../mocks/launcher/empty.light.png) |
| `launcher/locked` | Locked: before the first unlock of a session the page shows this and nothing else | [page](../mocks/launcher/locked.html) | [dark](../mocks/launcher/locked.dark.png), [light](../mocks/launcher/locked.light.png) |
| `launcher/identity-needed` | Identity needed: while no identity exists the page shows this and nothing else | [page](../mocks/launcher/identity-needed.html) | [dark](../mocks/launcher/identity-needed.dark.png), [light](../mocks/launcher/identity-needed.light.png) |
| `launcher/tiles` | A tile for each added dApp, by name, the dev: ones last: the state’s dot on the icon, the name, the key, the version and DEV | [page](../mocks/launcher/tiles.html) | [dark](../mocks/launcher/tiles.dark.png), [light](../mocks/launcher/tiles.light.png) |
| `launcher/search` | A search: the tiles whose name or key holds the letters typed; the count stays the number added | [page](../mocks/launcher/search.html) | [dark](../mocks/launcher/search.dark.png), [light](../mocks/launcher/search.light.png) |
| `launcher/search-none` | A search with no result: “No dApp matches” | [page](../mocks/launcher/search-none.html) | [dark](../mocks/launcher/search-none.dark.png), [light](../mocks/launcher/search-none.light.png) |
<!-- /generated:states -->

## 3. Elements

The page is one column. The page as a whole is `dapps-launcher`. From the
top:

1. **Heading.** "dApps" (`launcher.title`).
2. **Count** (`dapps-count`), under the heading. "{count} dApps"
   (`launcher.count`), "1 dApp" for one: how many dApps are added, the
   `dev:` ones among them, whatever the search shows.
3. **Toolbar**, one row:
   - at the left, the **search field** (`dapps-search`);
   - at the right, **Log** (`dapps-open-log`), then **Files**
     (`dapps-open-files`).
4. **The tiles** (`dapps-tiles`): one tile for each added dApp (§3.1),
   or the one line that stands in their place (§3.2).

The tiles, their dots and the count follow what happens while the page is
open: a dApp added or removed, a state that changes.

### 3.1 A tile

A tile (`dapp-tile`) is one button. It holds, in this order:

| Part | Holds |
|---|---|
| icon | the dApp's own icon; for a dApp that has none, the first letter of its name in upper case, "?" for no name (`format.monogram`). The icon has no accessible name |
| dot | over the icon, present only while the dApp has a state away from its tab (`SPEC.md` §10.1): a dot in that state's colour, with the state's label as its tooltip and accessible name (below) |
| name (`dapp-tile-name`) | the dApp's name, its key where it has none |
| key | the dApp's key, under the name |
| tags, under the key | the version, "v{version}" (`page.version`, `dapp-tile-version`), absent when the manifest gives none; then, on the tile of a `dev:` dApp, the **DEV** tag (`tag.dev`), which is yellow (`SPEC.md` §10.8) |

A tile's accessible name is what it holds, read in that order: the
state's label where it has a dot, the name, the key, the version and
"DEV". A tile has no tooltip of its own. It does not say whether its
dApp is signed and names no provider: the details page does.

**The dot.** The state is the first row of `SPEC.md` §10.1's table that
is true of the dApp or of any open tab of it, and the dot takes that
row's colour, which §10.1 fixes. A tile can be in nine of the table's
states:

| State | Colour (`SPEC.md` §10.1) | Tooltip and accessible name |
|---|---|---|
| a signing-key warning is unanswered | red | "Signing key changed" (`state.key-change.label`) |
| its build has a missing or invalid manifest | red | "Error reading this dApp" (`state.error-reading.label`) |
| its manifest needs a newer specification than the host's | red | "Update Freedom" (`state.update-freedom.label`) |
| connected in an open tab, and a provider it holds a grant under is unavailable | red | "Provider unavailable" (`state.provider-unavailable.label`) |
| a prompt of one of its tabs waits for an answer | orange | "Action required" (`state.action-required.label`) |
| an update notice is unanswered | orange | "Update waiting" (`state.update-waiting.label`) |
| connected, on a tab Freedom Agent holds | blue | "Agent in control" (`state.agent.label`) |
| paused | yellow | "Paused" (`state.paused.label`) |
| connected in an open tab | purple | "Connected" (`state.connected.label`) |

A dApp that is open in no tab, and of which no other row is true, has no
dot. The four other states of the table never mark a tile: the screens
of §3.3 stand in place of the page in two of them, and a tile is an
added dApp's.

**Order.** The tiles are ordered by name, in the alphabetical order of
the user's language, and by key where two names are the same. The tiles
of `dev:` dApps come after all the others, in the same order among
themselves, with no heading.

### 3.2 In place of the tiles

While no tile is shown, one line stands under the toolbar in their place:
"No dApps yet" (`launcher.empty`) while no dApp is added, and "No dApp
matches" (`launcher.empty.search`) when dApps are added and the search
shows none of them. The line has no id of its own. The heading, the count
and the toolbar stay.

### 3.3 The screens in place of the page

Before the first unlock of a session this stands in place of everything
above (`dapps-page-unlock`), from the top: the title "Locked"
(`launcher.locked.title`), the line "Unlock your identity to use dApps"
(`launcher.locked.text`), and the button "Unlock"
(`launcher.locked.button`, `dapps-page-unlock-btn`).

While no identity exists this does (`dapps-page-identity`), from the
top: the title "Identity needed" (`launcher.identity.title`), the line
"Create an identity to use dApps" (`launcher.identity.text`), and the
button "Create identity" (`launcher.identity.button`,
`dapps-page-identity-btn`). The screen has no link that imports a
recovery phrase; the pane's own screen has one (`pane.md` §3.3).

Either screen is all the page shows: no heading, no count, no toolbar
and no tile. The same two screens stand in place of every details page
and of the log's page.

## 4. Controls

"Unlock" says whether the control first asks for the identity to be
unlocked when it is locked; before the first unlock of a session only
the first of them is on screen (§3.3). "Log" names the session log's
line by its id in the catalogue.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `dapps-page-unlock-btn` | Unlock | Asks the window for the unlock prompt, which the dApps pane draws (`prompts.md` §3.5), with the line "dApps" under its heading (`unlock.reason.dapps-page`). Once unlocked the page shows what its address names: the launcher, a details page or the log. When the prompt is dismissed the screen stays | it is the unlock | none | no line: this unlock is the session's first, which starts the session in the log, "new session" (`log.session.new`; `log.md` §3.1) | absent after the first unlock of a session, and while no identity exists |
| `dapps-page-identity-btn` | Create identity | Asks the window to open the host's identity onboarding. When it completes the page shows what its address names; when it is left unfinished the screen stays | no | none | no line: creating the identity is the session's first unlock (`SPEC.md` §6.11) and starts the session in the log, as **Unlock** does | absent once an identity exists |
| `dapps-search` | "Search dApps…" (`launcher.search`) while empty; accessible name "Search dApps" (`launcher.search.name`) | As it is typed, shows the tiles of the dApps whose name or key holds what is typed, capitals and small letters alike, spaces at either end left out. The tiles keep their order; the count does not change. When none matches, the line of §3.2. Emptied, every tile is back | no | none | nothing | |
| `dapps-open-log` | Log (`launcher.log`); accessible name "Activity log" (`launcher.log.name`) | Shows `freedom://dapps/log` in this tab | no | none | nothing | |
| `dapps-open-files` | Files (`launcher.files`), which is also its accessible name | Opens `freedom://files` in another tab, as that page is at rest, with no author chosen; the launcher stays in its own tab. The id is also that of the pane's **Files storage** figure, which `pane.md` describes and which opens the same page | no | none | nothing | |
| `dapp-tile` | the tile (§3.1) | Shows that dApp's details page in this tab. A tile has no other action (`SPEC.md` §10.3) | no | none | nothing | no tile while no dApp is added, or while the search matches none |

The reference pages give **Log** the accessible name "Session log". They
predate the rule that the log is called "Activity log" on every surface
(`SPEC.md` §10.2), which the catalogue follows (`launcher.log.name`).

## 5. By state

- **No identity; before the first unlock.** The screens of §3.3 stand in
  place of the page: no heading, no count, no toolbar, no tile.
- **No dApp added.** The count reads "0 dApps" and "No dApps yet" stands
  in place of the tiles. The search field, **Log** and **Files** are
  there and work; typing in the search changes nothing.
- **One dApp added.** The count reads "1 dApp". No reference page holds
  this.
- **A search typed.** Only the tiles that match are shown, in their
  order. The count stays the number added.
- **A search with no match.** "No dApp matches" in place of the tiles.
- **`dev:` dApps added.** Their tiles are after the others and carry the
  **DEV** tag; the count counts them.
- **A dApp open in a tab, paused, or with something unanswered.** Its
  tile has the dot of §3.1. No reference page holds a tile in the states
  Update Freedom, Provider unavailable, Action required or Agent in
  control: the dot is drawn as in the five states the pages hold, in the
  row's colour and with the row's label.
- **Locked after the first unlock.** The page is as it was: nothing on
  it asks for the unlock.
- **A dApp removed, or added, while the page is open.** Its tile goes,
  or comes, and the count follows.

## 6. The host's own

Beyond `README.md`'s general list: how many tiles stand in a row, and
the size of a tile and of its icon; where on the icon the dot sits, and
its size; how a name or a key too long for its tile is cut; how the
tab's address carries a details page or the log, so long as each is
reached as §4 says; which tab the host uses when the page is opened from
elsewhere and a tab already shows it; and whether the search field keeps
what was typed while its tab shows a details page or the log and comes
back.

The reference pages also draw these, which bind no host: a glyph of four
squares before the heading and over the line of §3.2; glyphs on **Log**
and **Files**; a padlock over "Locked" and a key over "Identity needed";
four tiles to a row at the window's reference width; an icon 80 pixels
square with rounded corners, the dot on its lower right corner with a
ring in the tile's ground; the name in bold and the key in a monospace
face and the muted colour; the version as an outlined tag; the tab's
title "dApps"; and a search field that keeps what was typed while the
tab shows a details page or the log. One string of the catalogue is the
reference implementation's guard and no host need show it: "freedomAPI
is unavailable on this page." (`page.no-api`), drawn when the page's
script runs outside Freedom.

## 7. Words

<!-- generated:strings launcher; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `state.key-change.label` | Signing key changed | tooltip, accessible name, text | a tab in the state key-change: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.error-reading.label` | Error reading this dApp | tooltip, accessible name, text | a tab in the state error-reading: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.update-freedom.label` | Update Freedom | tooltip, accessible name, text | a tab in the state update-freedom: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.provider-unavailable.label` | Provider unavailable | tooltip, accessible name, text | a tab in the state provider-unavailable: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.action-required.label` | Action required | tooltip, accessible name, text | a tab in the state action-required: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.update-waiting.label` | Update waiting | tooltip, accessible name, text | a tab in the state update-waiting: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.agent.label` | Agent in control | tooltip, accessible name, text | a tab in the state agent: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.paused.label` | Paused | tooltip, accessible name, text | a tab in the state paused: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.connected.label` | Connected | tooltip, accessible name, text | a tab in the state connected: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `tag.dev` | DEV | text | the tag after the name of a dev: dApp (banner, list row, a sheet’s header), and on the header of Developer settings while the development realm is on; among the tags under the key on a tile of freedom://dapps and under the name on a details page; after the name of a file or a folder on freedom://files |
| `format.monogram` | {letter} | text | in place of the icon of a dApp that has none: the first letter of its name in upper case, “?” for no name |
| `launcher.locked.title` | Locked | text | freedom://dapps and every page under it before the first unlock of a session: the title of the screen that stands in place of the page |
| `launcher.locked.text` | Unlock your identity to use dApps | text | under it |
| `launcher.locked.button` | Unlock | text | the button of that screen |
| `launcher.identity.title` | Identity needed | text | freedom://dapps and every page under it while no identity exists: the title of the screen that stands in place of the page |
| `launcher.identity.text` | Create an identity to use dApps | text | under it |
| `launcher.identity.button` | Create identity | text | the button of that screen |
| `launcher.title` | dApps | text | the heading of freedom://dapps |
| `launcher.count` | {count} dApps | text | under the heading: how many dApps are added, whatever the search shows (“1 dApp” for one) |
| `launcher.search` | Search dApps… | placeholder | the search field, while empty |
| `launcher.search.name` | Search dApps | accessible name | the search field |
| `launcher.log` | Log | text | the first button at the right of the toolbar |
| `launcher.log.name` | Activity log | accessible name | that button, to a screen reader |
| `launcher.files` | Files | accessible name, text | the second button at the right of the toolbar, and its accessible name |
| `launcher.empty` | No dApps yet | text | in place of the tiles while no dApp is added |
| `launcher.empty.search` | No dApp matches | text | in place of the tiles when the search matches no dApp’s name or key |
| `page.version` | v{version} | text | the tag under a tile’s key, and the first tag under the key on the details page: the version the manifest gives; no tag when it gives none |
| `page.no-api` | freedomAPI is unavailable on this page. | text | the reference implementation’s own guard: the whole page, when its script runs where Freedom’s page API is missing (the file opened outside Freedom). No host need show it |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached launcher; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
<!-- /generated:unreached -->
