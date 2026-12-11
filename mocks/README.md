# The dApps surface gallery

Every dApps surface, captured in every state it can be in, for the
specification to describe from what is on screen (FreedomBrowserDappSpec,
FEEDBACK row S24). Generated: `npm run dapps:gallery` writes this folder, and
two runs differ only where the UI changed. Nothing here is loaded by the app.

Open [index.html](index.html) to page through it.

Captured against the specification at `95c9157c06df01fe4eee04ab9cc0de9051b2edad` (`draft-2026-12-10`), the commit
`dappspec.ref` pins; `index.json` says the same as `specification`.

## What is here

| | |
|---|---|
| `<surface>/<state>.dark.png`, `.light.png` | The surface alone, in each theme. |
| `<surface>/<state>.html` | The surface’s rendered DOM as it stood, in a shell that carries the classes and attributes of its ancestors. No script runs in it, except three lines that put a scrolled box back where it was. It opens on its own and is dark as it stands; add `data-theme="light"` to `<html>` for light. Every `data-test` attribute of the app is kept. Its `<meta name="dapps-gallery">` is the state’s entry of index.json. |
| `<surface>/img/` | The images those pages show, named by their content. |
| `css/` | The app’s stylesheets the pages link, copied from `src/renderer/` under the same paths. |
| `index.json` | Every state: `id`, `surface`, `state`, `title`, `reach`, `files`, `size`, `spec`, `rows` (FEEDBACK rows), `variantOf` and `variants`, `viewport` where the window was not 1200×800, `note`. And `unreached`: what the code can draw that no run produces, with the function that draws it and why. |
| `index.html` | The contact sheet. |
| `strings.json` | The message catalogue: every string these surfaces can show, with `{braces}` for what the code fills in, where it is drawn, when, and its source. `registry` marks a string that comes from the specification’s `registry.json`. |
| `controls.json` | Every control by its `data-test`: what it does, whether it asks for the unlock, what it confirms, what it logs, when it is hidden or disabled. |

252 states, of: `indicator/` (16), `pane/` (34), `sheet-consent/` (22), `sheet-update/` (19), `sheet-update-failed/` (4), `sheet-key-change/` (5), `sheet-remove/` (6), `prompt-per-call/` (27), `prompt-custody/` (21), `prompt-storage/` (5), `unlock/` (7), `launcher/` (6), `details/` (22), `files/` (29), `log/` (21), `other/` (8).
The Activity log’s line formats are in strings.json as `log.line.*`, one
entry per action phrase.

## How it is made

`test-dapps/_tools/gallery/`: Freedom under the Playwright harness with a
clock that does not move by itself, one window size, its own dApps (the same
names, keys, versions and signing keys on every run) and no network. Each
state is screenshot in both themes; its DOM is saved; the saved page is then
opened on its own and screenshot again, and the run fails when the two differ
beyond the tolerance of `test-e2e/renderer-screenshots.spec.js`. The run also
fails when a page shows words that strings.json does not have, or a control
that controls.json does not describe.

A state’s `reach` says how it is produced. Where a step is not one a user
takes (a vault state or Freedom Agent’s hold set from the main process, a
gigabyte of files held as a record with no bytes behind it), it says so.

A page (`launcher/`, `details/`, `files/`, `log/`) is captured whole:
where it is taller than the window its screenshot is stitched from the
window scrolled down it, and `size` is the page’s. A state of one part of a
page (a tile, a row, a menu) is that part alone. What a system dialog shows
(a confirmation, an alert, a folder or file picker, a tooltip) is not in any
picture; its words are in strings.json and the picker is answered by a
stand-in. The clipboard is a stand-in too. In `files/` the publish steps
run against a node that is stood in for: nothing leaves the computer and no
postage is bought. `other/` runs with a test vault (its own, made for the
run) and, for Freedom Agent, a scripted model in place of a real one.

Where a page of the app is upstream Freedom’s with a dApps part in it (the
publish page, the Swarm permissions list, Freedom Agent’s approval card),
strings.json and controls.json cover the dApps part and the state’s `note`
says which part that is.

Three things in a saved page are not as the app held them, so that two runs
save the same page: a session’s id (`data-session` in the Activity log) ends
in six characters drawn at random, saved as `000000` (and so in a visit’s
`data-visit` on the details page); the address bar’s
closed list of suggestions is saved empty; and under a sheet the pane’s
Activity log, which is not on screen, is saved without its rows. A screenshot
that differs from the last run’s in no more than 16 pixels (not counting a
difference of a shade or two) is not written again, as long as its saved
page is the last run’s too.

## The Radicle icon’s size

The Radicle icon is pixel art on a grid of eleven squares a side
(providers/radicle.md §1), and SPEC §12.2 says a host should draw such an
icon at a whole number of device pixels a square where the surface allows:
11 px or 22 px. Freedom draws it 10 px high wherever it appears, to sit
with the 10 px icons of the tags beside it. That is deliberate, at the
user’s wish, and not a rounding: the pictures here show it as the app
draws it.

## Licence of the stylesheets

The files under `css/` are copies of the app’s own, and the app is MPL-2.0.
Compared with upstream Freedom at `v0.8.8`, the release this fork started
from: upstream’s unchanged, 28; written for the dApps work, 2;
upstream’s with dApps changes in them, 4.

| File | Whose |
|---|---|
| `css/pages/styles/dapps-pages.css` | the dApps work |
| `css/pages/styles/publish.css` | mixed |
| `css/pages/styles/theme.css` | mixed |
| `css/styles/agent-dictation.css` | upstream |
| `css/styles/agent-floating.css` | upstream |
| `css/styles/agent-privacy.css` | upstream |
| `css/styles/agent.css` | upstream |
| `css/styles/autocomplete.css` | upstream |
| `css/styles/base.css` | upstream |
| `css/styles/bookmarks.css` | upstream |
| `css/styles/dapps.css` | the dApps work |
| `css/styles/downloads-shelf.css` | upstream |
| `css/styles/find-bar.css` | upstream |
| `css/styles/fullscreen.css` | upstream |
| `css/styles/gateway-offer.css` | upstream |
| `css/styles/github-bridge.css` | upstream |
| `css/styles/inputs.css` | upstream |
| `css/styles/light-theme.css` | upstream |
| `css/styles/link-status.css` | upstream |
| `css/styles/menus.css` | upstream |
| `css/styles/modal.css` | upstream |
| `css/styles/onboarding.css` | upstream |
| `css/styles/permissions.css` | upstream |
| `css/styles/popovers.css` | upstream |
| `css/styles/private.css` | upstream |
| `css/styles/services.css` | upstream |
| `css/styles/sidebar.css` | upstream |
| `css/styles/tabs.css` | upstream |
| `css/styles/toggle-switch.css` | upstream |
| `css/styles/toolbar.css` | upstream |
| `css/styles/update-toast.css` | upstream |
| `css/styles/variables.css` | mixed |
| `css/styles/window-controls.css` | upstream |
| `css/styles.css` | mixed |

The pages and screenshots show the app’s interface, drawn by those
stylesheets; the fixture dApps in them (Field Notes, Tide Tables and the
rest) are the gallery’s own and stand for nothing real.
