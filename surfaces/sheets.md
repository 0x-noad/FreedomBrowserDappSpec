# The sheets of the dApps pane

How to read this: [`README.md`](README.md).

## 1. What it is

The sheets on which the user answers for a dApp as a whole: what it may
do, whether a new build of it is accepted, and whether it stays. There
are five, and the first has two forms:

| Sheet | Title | What it answers |
|---|---|---|
| the consent sheet, first | "Add dApp" (`consent.title.first`) | a site that is not added asks for permissions |
| the consent sheet, later | "Permissions update" (`consent.title.later`) | an added dApp asks for something other than what it holds |
| the update notice | "Update" (`update.title`) | a new build of an added dApp |
| the notice of a build that cannot be read | "Update failed" (`failed.title`) | a new build whose manifest is missing or invalid |
| the signing-key warning | "Signing key changed" (`key-change.title`) | a new build signed by another key with no accepted rotation, or one that went from signed to unsigned or from unsigned to signed |
| Remove dApp | "Remove dApp" (`remove.title`) | the user asked to remove an added dApp |

Each is drawn in the sidebar with the **dApps** tab chosen, over the
whole sidebar, its tab bar included: nothing of the pane shows around a
sheet. What is under a sheet, and what shows once it closes, is the
pane's ([`pane.md`](pane.md), its §3.10). A sheet is reached:

- **Add dApp**: when a site that is not added calls
  `dapp_requestCapabilities` (`SPEC.md` §6.4), the host opening the
  sidebar on the dApps tab if it is closed; by **Add** in the pane's
  banner (`dapps-banner-go`) for a dApp in the state Not connected, with
  every permission its manifest names; and by **Re-add…** on Signing key
  changed (§3.6), for the new build.
- **Permissions update**: when an added dApp calls
  `dapp_requestCapabilities` for anything other than exactly what it
  holds (`SPEC.md` §6.4), or calls `swarm_requestAccess` or
  `radicle_requestAccess` while it does not hold that provider's rows
  (`SPEC.md` §6.14).
- **Update**, **Update failed** and **Signing key changed**: never by
  themselves. By **Review** in the pane's banner (`dapps-banner-go`),
  in the states Update waiting, Error reading this dApp and Signing
  key changed (`SPEC.md` §10.1), and by the indicator in the address
  bar (`dapp-indicator`). The reference pages predate **Review** in
  Error reading this dApp: there the indicator alone opens Update
  failed ([`pane.md`](pane.md), its §3.5).
- **Remove dApp**: by **Remove** on the dApp's details page
  (`dapp-remove`, [`details.md`](details.md)), and by **Remove…** on
  Signing key changed (§3.6).

A sheet opens as §3 gives it: every switch on (an Other row's apart,
§3.2), the two choices of Remove dApp not ticked, every (i) note closed,
its two buttons greyed for a short time (§4). One sheet is on screen in
a window at a time (`SPEC.md` §6.7).

Ruled by `SPEC.md` §6.5 (the consent sheet), §6.3 and §6.4 (scopes,
requesting), §6.6 (declining), §6.7 (one sheet per window, bound to its
tab), §6.11 (the unlock), §6.12 (the session log), §5.3 (the update
notice and the release note), §5.5 (what an approved update changes),
§5.6 (a missing or invalid manifest), §5.7 (a signing-key change), §8.4
(removing a dApp), §10.10 (the header every sheet opens with), §4.2 and
§4.3 (`minSpecVersion`, `releaseNote`, a provider the host does not
have), §10.8 (the **DEV** tag), §11 N12 (author text) and §12.2 (the
providers' names and icons); by §3 (the consent strings and the (i)
lines), §9.1 (the rows on the sheet) and §8 (what removing does) of
`providers/safe.md`, `providers/files.md`, `providers/swarm.md` and
`providers/radicle.md`; and by `registry.json`, which holds each
provider's name and each capability's consent string and (i) line. Those
say why; this says what is on each sheet.

[`prompts.md`](prompts.md) rests on this description for the header
(§3.1), the copy button of the key and the standing note's dismiss
control, which the prompts for a call share.

## 2. States

<!-- generated:states sheets; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `sheet-consent/first-all-nine` | Add dApp for a signed dApp asking for all nine permissions | [page](../mocks/sheet-consent/first-all-nine.html) | [dark](../mocks/sheet-consent/first-all-nine.dark.png), [light](../mocks/sheet-consent/first-all-nine.light.png) |
| `sheet-consent/first-all-nine-whole` | Add dApp for a signed dApp asking for all nine permissions (the whole sheet, on a window 1,500 px tall) | [page](../mocks/sheet-consent/first-all-nine-whole.html) | [dark](../mocks/sheet-consent/first-all-nine-whole.dark.png), [light](../mocks/sheet-consent/first-all-nine-whole.light.png) |
| `sheet-consent/first-info-open` | Add dApp with the (i) of three rows open: one per kind of line (Safe, Files with code words, a per-call row) | [page](../mocks/sheet-consent/first-info-open.html) | [dark](../mocks/sheet-consent/first-info-open.dark.png), [light](../mocks/sheet-consent/first-info-open.light.png) |
| `sheet-consent/first-info-open-whole` | Add dApp with the (i) of three rows open: one per kind of line (Safe, Files with code words, a per-call row) (the whole sheet, on a window 1,800 px tall) | [page](../mocks/sheet-consent/first-info-open-whole.html) | [dark](../mocks/sheet-consent/first-info-open-whole.dark.png), [light](../mocks/sheet-consent/first-info-open-whole.light.png) |
| `sheet-consent/first-note-dismissed` | Add dApp once its standing note is dismissed | [page](../mocks/sheet-consent/first-note-dismissed.html) | [dark](../mocks/sheet-consent/first-note-dismissed.dark.png), [light](../mocks/sheet-consent/first-note-dismissed.light.png) |
| `sheet-consent/first-note-dismissed-whole` | Add dApp once its standing note is dismissed (the whole sheet, on a window 1,400 px tall) | [page](../mocks/sheet-consent/first-note-dismissed-whole.html) | [dark](../mocks/sheet-consent/first-note-dismissed-whole.dark.png), [light](../mocks/sheet-consent/first-note-dismissed-whole.light.png) |
| `sheet-consent/first-rows-off` | Add dApp with three rows switched off before Add | [page](../mocks/sheet-consent/first-rows-off.html) | [dark](../mocks/sheet-consent/first-rows-off.dark.png), [light](../mocks/sheet-consent/first-rows-off.light.png) |
| `sheet-consent/first-rows-off-whole` | Add dApp with three rows switched off before Add (the whole sheet, on a window 1,500 px tall) | [page](../mocks/sheet-consent/first-rows-off-whole.html) | [dark](../mocks/sheet-consent/first-rows-off-whole.dark.png), [light](../mocks/sheet-consent/first-rows-off-whole.light.png) |
| `sheet-consent/first-one` | Add dApp for a dApp asking for one permission | [page](../mocks/sheet-consent/first-one.html) | [dark](../mocks/sheet-consent/first-one.dark.png), [light](../mocks/sheet-consent/first-one.light.png) |
| `sheet-consent/first-unsigned` | Add dApp for an unsigned dApp: the unsigned tag and the warning under the list | [page](../mocks/sheet-consent/first-unsigned.html) | [dark](../mocks/sheet-consent/first-unsigned.dark.png), [light](../mocks/sheet-consent/first-unsigned.light.png) |
| `sheet-consent/first-monogram` | Add dApp for a dApp whose icon cannot be read: its monogram in the header | [page](../mocks/sheet-consent/first-monogram.html) | [dark](../mocks/sheet-consent/first-monogram.dark.png), [light](../mocks/sheet-consent/first-monogram.light.png) |
| `sheet-consent/first-needs-newer` | Add dApp for a manifest that asks for a newer Freedom: marked, not blocked; a long key cut short | [page](../mocks/sheet-consent/first-needs-newer.html) | [dark](../mocks/sheet-consent/first-needs-newer.dark.png), [light](../mocks/sheet-consent/first-needs-newer.light.png) |
| `sheet-consent/first-other-provider` | Add dApp for a manifest naming a provider this Freedom does not have: an Other row, off and locked | [page](../mocks/sheet-consent/first-other-provider.html) | [dark](../mocks/sheet-consent/first-other-provider.dark.png), [light](../mocks/sheet-consent/first-other-provider.light.png) |
| `sheet-consent/first-other-provider-info` | The Other row’s (i) open | [page](../mocks/sheet-consent/first-other-provider-info.html) | [dark](../mocks/sheet-consent/first-other-provider-info.dark.png), [light](../mocks/sheet-consent/first-other-provider-info.light.png) |
| `sheet-consent/first-dev` | Add dApp for a dev: dApp, signed: the DEV tag beside its name | [page](../mocks/sheet-consent/first-dev.html) | [dark](../mocks/sheet-consent/first-dev.dark.png), [light](../mocks/sheet-consent/first-dev.light.png) |
| `sheet-consent/first-dev-unsigned` | Add dApp for a dev: dApp, unsigned | [page](../mocks/sheet-consent/first-dev-unsigned.html) | [dark](../mocks/sheet-consent/first-dev-unsigned.dark.png), [light](../mocks/sheet-consent/first-dev-unsigned.light.png) |
| `sheet-consent/first-dev-unsigned-whole` | Add dApp for a dev: dApp, unsigned (the whole sheet, on a window 1,000 px tall) | [page](../mocks/sheet-consent/first-dev-unsigned-whole.html) | [dark](../mocks/sheet-consent/first-dev-unsigned-whole.dark.png), [light](../mocks/sheet-consent/first-dev-unsigned-whole.light.png) |
| `sheet-consent/later-more` | Permissions update: Existing permissions, then Requested permissions marked new | [page](../mocks/sheet-consent/later-more.html) | [dark](../mocks/sheet-consent/later-more.dark.png), [light](../mocks/sheet-consent/later-more.light.png) |
| `sheet-consent/later-existing-off` | Permissions update with an existing row switched off (revoked on Add) and an (i) open | [page](../mocks/sheet-consent/later-existing-off.html) | [dark](../mocks/sheet-consent/later-existing-off.dark.png), [light](../mocks/sheet-consent/later-existing-off.light.png) |
| `sheet-consent/later-existing-off-whole` | Permissions update with an existing row switched off (revoked on Add) and an (i) open (the whole sheet, on a window 900 px tall) | [page](../mocks/sheet-consent/later-existing-off-whole.html) | [dark](../mocks/sheet-consent/later-existing-off-whole.dark.png), [light](../mocks/sheet-consent/later-existing-off-whole.light.png) |
| `sheet-consent/first-from-pane` | Add dApp raised by the banner’s Add: every permission of the manifest | [page](../mocks/sheet-consent/first-from-pane.html) | [dark](../mocks/sheet-consent/first-from-pane.dark.png), [light](../mocks/sheet-consent/first-from-pane.light.png) |
| `sheet-consent/readd` | Add dApp for the new build, raised by Re-add… on the signing-key warning | [page](../mocks/sheet-consent/readd.html) | [dark](../mocks/sheet-consent/readd.dark.png), [light](../mocks/sheet-consent/readd.light.png) |
| `sheet-update/version-only` | Update for a version bump alone: Action, Version, Signing (same key), Build | [page](../mocks/sheet-update/version-only.html) | [dark](../mocks/sheet-update/version-only.dark.png), [light](../mocks/sheet-update/version-only.light.png) |
| `sheet-update/build-info-open` | Update with the Build row’s (i) open: the previous build’s reference | [page](../mocks/sheet-update/build-info-open.html) | [dark](../mocks/sheet-update/build-info-open.dark.png), [light](../mocks/sheet-update/build-info-open.light.png) |
| `sheet-update/release-note` | Update with a release note in its row of the facts, and the link “More from the author” | [page](../mocks/sheet-update/release-note.html) | [dark](../mocks/sheet-update/release-note.dark.png), [light](../mocks/sheet-update/release-note.light.png) |
| `sheet-update/release-note-long` | Update with a long release note, shown whole, and its link | [page](../mocks/sheet-update/release-note-long.html) | [dark](../mocks/sheet-update/release-note-long.dark.png), [light](../mocks/sheet-update/release-note-long.light.png) |
| `sheet-update/release-note-long-whole` | Update with a long release note, shown whole, and its link (the whole sheet, on a window 1,000 px tall) | [page](../mocks/sheet-update/release-note-long-whole.html) | [dark](../mocks/sheet-update/release-note-long-whole.dark.png), [light](../mocks/sheet-update/release-note-long-whole.light.png) |
| `sheet-update/release-note-lines` | Update with a release note of forty short lines: fourteen show, the rest scroll inside the note | [page](../mocks/sheet-update/release-note-lines.html) | [dark](../mocks/sheet-update/release-note-lines.dark.png), [light](../mocks/sheet-update/release-note-lines.light.png) |
| `sheet-update/release-note-lines-whole` | Update with a release note of forty short lines: fourteen show, the rest scroll inside the note (the whole sheet, on a window 1,000 px tall) | [page](../mocks/sheet-update/release-note-lines-whole.html) | [dark](../mocks/sheet-update/release-note-lines-whole.dark.png), [light](../mocks/sheet-update/release-note-lines-whole.light.png) |
| `sheet-update/release-note-url-not-opened` | Update with a release note whose address Freedom does not open: the words, and no link | [page](../mocks/sheet-update/release-note-url-not-opened.html) | [dark](../mocks/sheet-update/release-note-url-not-opened.dark.png), [light](../mocks/sheet-update/release-note-url-not-opened.light.png) |
| `sheet-update/permissions-added` | Update whose build asks for more: Requested permissions, each with its toggle on | [page](../mocks/sheet-update/permissions-added.html) | [dark](../mocks/sheet-update/permissions-added.dark.png), [light](../mocks/sheet-update/permissions-added.light.png) |
| `sheet-update/permissions-added-whole` | Update whose build asks for more: Requested permissions, each with its toggle on (the whole sheet, on a window 900 px tall) | [page](../mocks/sheet-update/permissions-added-whole.html) | [dark](../mocks/sheet-update/permissions-added-whole.dark.png), [light](../mocks/sheet-update/permissions-added-whole.light.png) |
| `sheet-update/permissions-added-one-off` | Update with one of the requested rows switched off before OK | [page](../mocks/sheet-update/permissions-added-one-off.html) | [dark](../mocks/sheet-update/permissions-added-one-off.dark.png), [light](../mocks/sheet-update/permissions-added-one-off.light.png) |
| `sheet-update/permissions-added-one-off-whole` | Update with one of the requested rows switched off before OK (the whole sheet, on a window 900 px tall) | [page](../mocks/sheet-update/permissions-added-one-off-whole.html) | [dark](../mocks/sheet-update/permissions-added-one-off-whole.dark.png), [light](../mocks/sheet-update/permissions-added-one-off-whole.light.png) |
| `sheet-update/permissions-relinquished` | Update whose build gives a permission up: Relinquished permissions, struck | [page](../mocks/sheet-update/permissions-relinquished.html) | [dark](../mocks/sheet-update/permissions-relinquished.dark.png), [light](../mocks/sheet-update/permissions-relinquished.light.png) |
| `sheet-update/added-and-relinquished` | Update with everything at once: a release note, a requested row, a relinquished row | [page](../mocks/sheet-update/added-and-relinquished.html) | [dark](../mocks/sheet-update/added-and-relinquished.dark.png), [light](../mocks/sheet-update/added-and-relinquished.light.png) |
| `sheet-update/added-and-relinquished-whole` | Update with everything at once: a release note, a requested row, a relinquished row (the whole sheet, on a window 1,000 px tall) | [page](../mocks/sheet-update/added-and-relinquished-whole.html) | [dark](../mocks/sheet-update/added-and-relinquished-whole.dark.png), [light](../mocks/sheet-update/added-and-relinquished-whole.light.png) |
| `sheet-update/key-rotated` | Update signed by a new key the previous key endorsed: “New key, signed” | [page](../mocks/sheet-update/key-rotated.html) | [dark](../mocks/sheet-update/key-rotated.dark.png), [light](../mocks/sheet-update/key-rotated.light.png) |
| `sheet-update/unsigned` | Update of an unsigned dApp: “Not signed”, the unsigned tag and the warning | [page](../mocks/sheet-update/unsigned.html) | [dark](../mocks/sheet-update/unsigned.dark.png), [light](../mocks/sheet-update/unsigned.light.png) |
| `sheet-update/needs-newer` | Update whose build asks for a newer Freedom: the warning under the facts | [page](../mocks/sheet-update/needs-newer.html) | [dark](../mocks/sheet-update/needs-newer.dark.png), [light](../mocks/sheet-update/needs-newer.light.png) |
| `sheet-update/dev` | Update of a dev: dApp: the DEV tag, and no Build row (a dApp served from localhost has no root reference) | [page](../mocks/sheet-update/dev.html) | [dark](../mocks/sheet-update/dev.dark.png), [light](../mocks/sheet-update/dev.light.png) |
| `sheet-update-failed/missing` | Update failed: the new build has no manifest | [page](../mocks/sheet-update-failed/missing.html) | [dark](../mocks/sheet-update-failed/missing.dark.png), [light](../mocks/sheet-update-failed/missing.light.png) |
| `sheet-update-failed/invalid` | Update failed: the new build’s manifest is invalid, with its validation errors | [page](../mocks/sheet-update-failed/invalid.html) | [dark](../mocks/sheet-update-failed/invalid.dark.png), [light](../mocks/sheet-update-failed/invalid.light.png) |
| `sheet-update-failed/invalid-whole` | Update failed: the new build’s manifest is invalid, with its validation errors (the whole sheet, on a window 900 px tall) | [page](../mocks/sheet-update-failed/invalid-whole.html) | [dark](../mocks/sheet-update-failed/invalid-whole.dark.png), [light](../mocks/sheet-update-failed/invalid-whole.light.png) |
| `sheet-update-failed/invalid-not-json` | Update failed: the new build’s manifest is not JSON | [page](../mocks/sheet-update-failed/invalid-not-json.html) | [dark](../mocks/sheet-update-failed/invalid-not-json.dark.png), [light](../mocks/sheet-update-failed/invalid-not-json.light.png) |
| `sheet-key-change/other-key` | Signing key changed: signed by a key the previous one did not endorse; every permission revoked | [page](../mocks/sheet-key-change/other-key.html) | [dark](../mocks/sheet-key-change/other-key.dark.png), [light](../mocks/sheet-key-change/other-key.light.png) |
| `sheet-key-change/other-key-note` | Signing key changed: the new build carries a release note, and the warning shows none | [page](../mocks/sheet-key-change/other-key-note.html) | [dark](../mocks/sheet-key-change/other-key-note.dark.png), [light](../mocks/sheet-key-change/other-key-note.light.png) |
| `sheet-key-change/other-key-note-whole` | Signing key changed: the new build carries a release note, and the warning shows none (the whole sheet, on a window 900 px tall) | [page](../mocks/sheet-key-change/other-key-note-whole.html) | [dark](../mocks/sheet-key-change/other-key-note-whole.dark.png), [light](../mocks/sheet-key-change/other-key-note-whole.light.png) |
| `sheet-key-change/now-unsigned` | Signing key changed: a signed dApp whose new build is not signed | [page](../mocks/sheet-key-change/now-unsigned.html) | [dark](../mocks/sheet-key-change/now-unsigned.dark.png), [light](../mocks/sheet-key-change/now-unsigned.light.png) |
| `sheet-key-change/now-signed` | Signing key changed: an unsigned dApp whose new build is signed | [page](../mocks/sheet-key-change/now-signed.html) | [dark](../mocks/sheet-key-change/now-signed.dark.png), [light](../mocks/sheet-key-change/now-signed.light.png) |
| `sheet-remove/from-key-change` | Remove dApp, raised by Remove… on the signing-key warning: nothing optional to choose | [page](../mocks/sheet-remove/from-key-change.html) | [dark](../mocks/sheet-remove/from-key-change.dark.png), [light](../mocks/sheet-remove/from-key-change.light.png) |
| `sheet-remove/nothing-optional` | Remove dApp for a dApp with no data: the two rows that always go, ticked and locked | [page](../mocks/sheet-remove/nothing-optional.html) | [dark](../mocks/sheet-remove/nothing-optional.dark.png), [light](../mocks/sheet-remove/nothing-optional.light.png) |
| `sheet-remove/choices` | Remove dApp with shared files and seeded repositories to choose, both unticked | [page](../mocks/sheet-remove/choices.html) | [dark](../mocks/sheet-remove/choices.dark.png), [light](../mocks/sheet-remove/choices.light.png) |
| `sheet-remove/choices-ticked` | Remove dApp with both choices ticked and the Action’s (i) open | [page](../mocks/sheet-remove/choices-ticked.html) | [dark](../mocks/sheet-remove/choices-ticked.dark.png), [light](../mocks/sheet-remove/choices-ticked.light.png) |
| `sheet-remove/previous-build` | Remove dApp for a dApp re-added after a key change: the previous build’s data, ticked and locked | [page](../mocks/sheet-remove/previous-build.html) | [dark](../mocks/sheet-remove/previous-build.dark.png), [light](../mocks/sheet-remove/previous-build.light.png) |
| `sheet-remove/previous-identity` | Remove dApp for a dApp with a Safe kept from a previous identity | [page](../mocks/sheet-remove/previous-identity.html) | [dark](../mocks/sheet-remove/previous-identity.dark.png), [light](../mocks/sheet-remove/previous-identity.light.png) |
<!-- /generated:states -->

## 3. Elements

### 3.1 What every sheet has

The sheet as a whole is `dapp-sheet`. From the top:

1. **Title bar.** **Back** (`dapp-sheet-back`), "Back" (`sheet.back`),
   then the sheet's **title**.
2. **Header**, the one of `SPEC.md` §10.10:
   - the dApp's **icon**. Where the dApp has none, or the build does not
     serve the one its manifest names, a monogram stands in its place:
     the first letter of the name in upper case, "?" for no name
     (`format.monogram`). The icon has no accessible name: the name
     beside it says whose it is;
   - the **name** (`dapp-sheet-name`), with the tooltip "The dApp's own
     words" (`author-words`). After it, for a `dev:` dApp, the **DEV**
     tag (`dapp-sheet-dev`, `tag.dev`), drawn as `SPEC.md` §10.8 rules;
   - the **key** (`dapp-sheet-key`): whole, or, when it is longer than
     42 characters, its first 24 and its last 12 with "…" between
     (`format.key`). Its tooltip is the whole key in either case. After
     it the **copy button** (`dapp-sheet-copy`), which has no words: its
     accessible name is "Copy key" (`sheet.copy-key.name`) and its
     tooltip "Copy the full key" (`sheet.copy-key.tooltip`);
   - the **tags** (`dapp-sheet-tags`): "v{version}"
     (`dapp-sheet-version`, `sheet.tag.version`), absent where the
     manifest gives no version; then "signed" or "unsigned"
     (`dapp-sheet-signing`; `sheet.tag.signed`, `sheet.tag.unsigned`);
   - the **line** (`dapp-sheet-sub`): the sheet's own words followed by
     "…", reading on from the name. Absent on Add dApp and on Remove
     dApp.
3. **Body** (`dapp-sheet-body`): the sheet's own, §3.3 to §3.7.
4. **Buttons**, two, side by side: `dapp-sheet-reject` at the left and
   `dapp-sheet-approve` at the right. Each sheet words them.
5. On Signing key changed alone, under the buttons, the box of a refused
   re-add when there is one (§3.6).

| Sheet | Line | Left button | Right button |
|---|---|---|---|
| Add dApp | none | "Decline" (`consent.decline`) | "Add" (`consent.add`) |
| Permissions update | "is requesting additional permissions…" (`consent.sub.later`) | "Decline" | "Add" |
| Update | "was updated…" (`update.sub`) | "Decline" | "OK" (`update.ok`) |
| Update failed | "has an update that can’t be read…" (`failed.sub`) | "Settings" (`failed.settings`) | "OK" |
| Signing key changed | "is signed by a new key…" (`key-change.sub`) | "Remove…" (`key-change.remove`) | "Re-add…" (`key-change.readd`) |
| Remove dApp | none | "Cancel" (`remove.cancel`) | "Remove" (`remove.remove`) |

**Whose build the header shows.** The key is the dApp's on every sheet.
The rest:

| Sheet | Icon, name and version | Signing tag |
|---|---|---|
| Add dApp | the manifest of the page in the tab | "signed" when that manifest carries a key, else "unsigned" |
| Permissions update, Remove dApp | the build the user last approved | as that build |
| Update | the new build's; where it serves no icon that can be read, the approved build's icon | as the new build: "signed" when its manifest carries a key |
| Update failed | the build the user last approved | as that build |
| Signing key changed | the build the user last approved: the new build is signed by a key the host cannot tie to the dApp, and its name and icon are unverified | "unsigned" always (`SPEC.md` §10.10) |

The reference pages of Signing key changed predate that rule: they show
the new build's icon, name and version in the header. The rule is the
table's.

### 3.2 The parts the sheets share

**An (i).** A button that shows the letter "i" (`info.glyph`) and has an
accessible name of its own. A click opens its note in place, under the
row it belongs to; a second click closes it. It is given to assistive
technology as expanded or collapsed. Any number may be open at once.

**A permission row** (`dapp-sheet-row`). In order:

1. the **provider's tag**: its display name, "Safe", "Files", "Swarm" or
   "Radicle" (`provider.safe.name` and its like; `registry.json`), with
   the provider's icon where `SPEC.md` §12.2 gives it one (Swarm,
   Radicle);
2. the capability's **consent string** (`capability.<id>.consent` in the
   catalogue; the provider document's §3);
3. the row's **(i)** (`dapp-sheet-info-*`, the id ending in the
   capability's id, as `dapp-sheet-info-files:read`), right after the
   string's last word. Accessible name "About this permission"
   (`consent.row.info-name`);
4. the row's **switch** (`dapp-sheet-toggle-*`, ending the same way),
   given to assistive technology as a switch. Accessible name "Grant:
   {permission}" (`consent.row.switch-name`), the permission being the
   consent string. On when the sheet is drawn;
5. the manifest's **why** for the capability, with the tooltip "The
   dApp's own words" (`author-words`). Absent in a list of permissions
   held (below);
6. the **(i) note**, once the (i) is clicked: the capability's (i) line
   (`capability.<id>.info`), a word between backticks drawn as code.

**A struck row.** A row of a permission that is given up or withdrawn:
the provider's tag, then the consent string struck through. No (i), no
switch, no why.

**An Other row.** A row for a capability the manifest names under a
provider this host does not have (`SPEC.md` §4.3), in a list of
Requested permissions:

1. the tag "Other" (`consent.provider.other`);
2. the capability's name as the manifest gives it, drawn as code
   (`waku:relay`), or the provider's id alone where the manifest names
   no capability under it;
3. an (i), named as a permission row's, whose note reads "The installed
   version of Freedom does not support the `{provider}` provider. As a
   result, this dApp may not work as intended."
   (`consent.provider.other.info`), the filler being the provider's id
   as the manifest gives it;
4. a switch, off and greyed: it cannot be switched on. Its accessible
   name is "Grant: " and the capability's name.

It has no why.

**A list of rows** is a heading, then its rows:

| List | Heading | On |
|---|---|---|
| `dapp-sheet-list-existing` | "Existing permissions" (`consent.heading.existing`) | Permissions update |
| `dapp-sheet-list-requested` | "Requested permissions" (`consent.heading.requested`); on Permissions update the tag "new" (`consent.tag.new`) after the heading | Add dApp, Permissions update, Update |
| `dapp-sheet-list-relinquished` | "Relinquished permissions" (`update.heading.relinquished`) | Update |
| `dapp-sheet-list-revoked` | "Revoked permissions" (`key-change.heading.revoked`) | Signing key changed |

**The facts table** (`dapp-notice-facts`), on the three notices: a label
and a value to each row.

| Row | Label | Value | On |
|---|---|---|---|
| Action | "Action" (`notice.row.action`) | "Update dApp" (`update.action`); on Update failed "Update dApp (failed)" (`failed.action`) | all three |
| Version (`dapp-notice-version`) | "Version" (`notice.row.version`) | "{from} → {to}" (`notice.version`): the version of the build the user last approved, "?" where it has none, then the new build's, "unknown" (`notice.version.unknown`) where it has none. On Update failed the second is always "unknown" | all three |
| Signing (`dapp-notice-signing`) | "Signing" (`notice.row.signing`) | on Update: "Same key" (`update.signing.same`) for a build signed by the recorded key, "New key, signed" (`update.signing.rotated`) for one signed by a new key that the recorded key endorses (`SPEC.md` §4.6), each followed by a check; "Not signed" (`update.signing.none`), with no mark, for an unsigned dApp whose new build is unsigned. On Signing key changed: "New key, un-signed" (`key-change.signing`), followed by a cross, whichever of the three changes it is | Update, Signing key changed |
| Build | "Build" (`notice.row.build`), then the row's (i) (`dapp-notice-build-info`) | the new build's root reference without its scheme: whole, or, when longer than 12 characters, its first 4 and its last 4 with "…" between (`format.reference`); then a copy button (`dapp-notice-build-copy`). Where the new build has no reference: "unknown", and no copy button | all three; the row is absent where neither build has a reference (a `dev:` dApp) |
| Auto-approve | "Auto-approve" (`update.row.auto-approve`) | "turned off" (`update.auto-approve.off`) | Update, only when the new build changes the scope of a permission whose Auto-approve is on (§5) |
| Permissions | "Permissions" (`failed.row.permissions`) | "Paused" (`failed.permissions`) | Update failed |
| Auto-approve (`dapp-notice-auto-approve`) | "Auto-approve" (`update.row.auto-approve`) | "Revoked" (`failed.auto-approve`) | Update failed |
| Release notes (`dapp-notice-release-note`) | "Release notes" (`release-note.label`) | the note, under the label (§3.4) | Update, when the new build carries a note that is new (`SPEC.md` §5.3) |

The Build row's (i) has the accessible name "About the build"
(`notice.build.info-name`) and is present only when the build the user
last approved has a reference. Its note reads "Was `{reference}`"
(`notice.build.was`): that build's reference with its scheme, cut as the
new one is, drawn as code; then a copy button
(`dapp-notice-build-was-copy`). The two copy buttons have no words:
"Copy build" (`notice.build.copy`) and "Copy previous build"
(`notice.build.was.copy`) are each one's tooltip and accessible name.

**The warnings box** (`dapp-sheet-warnings`), on Add dApp, Permissions
update and Update, present when it has a line. Its lines, in order:

1. "This dApp is not signed by its author." (`warning.unsigned`), when
   the manifest the sheet is about carries no signing key: on Add dApp
   the manifest of the page in the tab, on Permissions update that of
   the build the user last approved, on Update the new build's;
2. when that manifest's `minSpecVersion` is above the host's (`SPEC.md`
   §4.2), one of: "Requires Freedom BrowserSpec v{version}."
   (`state.update-freedom.helper`), the figure being the manifest's;
   "Requires Freedom Browser v{release}^"
   (`state.update-freedom.helper.release`) in its place, where the host
   knows the release that has that specification; "Requires a newer
   Freedom." (`state.update-freedom.helper.unknown`), where the figure
   is not a specification's number (the reference never reaches this
   third form).

**The standing note** (`dapps-note-permissions-settings`), on Add dApp,
Permissions update and Update, the last thing in the body: "You can
update permissions at any time in this dApp’s settings."
(`note.permissions-settings`), then its dismiss control
(`dapps-note-dismiss`), which has no words: accessible name "Dismiss
this message" (`note.dismiss.name`), tooltip "Dismiss" (`note.dismiss`).
Absent once the user has dismissed it (§4).

**Sizes** on a sheet are written as `format.size` says for a sheet.

### 3.3 Add dApp and Permissions update

The body of **Add dApp**, from the top:

1. the manifest's **description** (`dapp-sheet-description`), with the
   tooltip "The dApp's own words" (`author-words`);
2. the list **Requested permissions**: a row for each capability the
   request names, in the order the request names them; raised by the
   banner's **Add** or by **Re-add…**, for each capability of the
   manifest, in the manifest's order. A row is a permission row, with
   its why, or an Other row where the capability is of a provider this
   host does not have. After them, an Other row for each such
   capability of the manifest that the request did not name, in the
   manifest's order;
3. the warnings box, when it has a line;
4. the standing note.

The body of **Permissions update**:

1. the list **Existing permissions**: a permission row, without a why,
   for every permission the dApp holds: first those the request names,
   in the request's order, then the others. The heading and the list
   are absent for a dApp that holds none;
2. the list **Requested permissions**, its heading tagged "new": a
   permission row, with its why, for each capability the request names
   that the dApp does not hold as asked, in the request's order. An
   Other row is here only for a capability the request itself names.
   The heading and the list are absent when the request names nothing
   the dApp does not hold;
3. the warnings box, when it has a line;
4. the standing note.

Neither sheet shows a quota, and no row has an Auto-approve control
(`SPEC.md` §6.5).

### 3.4 Update

The body, from the top:

1. the facts table: Action, Version, Signing, Build, Auto-approve when
   it applies, Release notes when there is a new note;
2. the list **Requested permissions**, present when the new build's
   manifest names a capability that the manifest of the build the user
   last approved did not, or widens the scope of a permission the dApp
   holds: a permission row, with the new manifest's why, for each
   capability added, in the new manifest's order, then for each scope
   widened; an Other row where an added capability is of a provider
   this host does not have. No tag follows the heading. A capability
   that both manifests name and the dApp does not hold is no row;
3. the list **Relinquished permissions**, present when the approved
   build's manifest names a capability the new one no longer does: a
   struck row for each, in the approved manifest's order, whether the
   dApp holds it or not;
4. the warnings box, when it has a line;
5. the standing note.

**The release note** (`dapp-release-note`), under the label "Release
notes", is the last row of the facts:

- the note's **text** (`dapp-release-note-text`), as author text
  (`SPEC.md` §11 N12): plain, with its line breaks, whole, no address in
  it made a link. Its tooltip is "The dApp's own words"
  (`author-words`);
- under it, only when the note carries an address the host opens
  (`SPEC.md` §4.2), the link "More from the author"
  (`dapp-release-note-url`, `release-note.more-from.author`), whose
  tooltip is that address. An address the host does not open gives no
  link and is not written.

### 3.5 Update failed

The body, from the top:

1. a **warning** (`dapp-notice-error`): "This dApp was updated, but the
   new build has no manifest. The dApp is blocked until its author
   publishes a valid build." (`failed.warning.missing`), or "This dApp
   was updated, but the new build’s manifest is invalid. The dApp is
   blocked until its author publishes a valid build."
   (`failed.warning.invalid`);
2. the facts table: Action, Version, Build, Permissions, Auto-approve.
   It has no Signing row and no release note;
3. for an invalid manifest, the heading "Validation errors"
   (`failed.heading.errors`), then the errors (`dapp-notice-errors`),
   one to a line, in the order the manifest was checked. Each line is
   one of the catalogue's `manifest-error.` strings, filled in for the
   field at fault: "name: must not be empty", "colour: unknown field",
   "capabilities.swarm.everything: unknown capability". A file that is
   not JSON gives the one line "manifest: not JSON"
   (`manifest-error.manifest-not-json`). The heading and the errors
   are absent where the host has no error to name: the build answered
   for its manifest with a failure other than not found.

It has no list of permissions, no warnings box and no standing note.

### 3.6 Signing key changed

The body, from the top:

1. a **warning** (`dapp-notice-key-change`): "This dApp’s latest build
   is signed by a different key. This new build will have no access to
   the previous build’s data." (`key-change.warning`). The words are the
   same for the three changes (another key, signed to unsigned, unsigned
   to signed);
2. the facts table: Action, Version, Signing, Build. It shows no release
   note, whatever the new build's manifest carries (`SPEC.md` §5.7);
3. the list **Revoked permissions**, present when the dApp held any
   permission: a struck row for each one the warning withdrew.

It has no warnings box and no standing note.

Under the buttons, after a **Re-add…** that the host could not carry
out (§4), a box (`dapp-readd-refused`): "Couldn’t set the old data
aside. Free some disk space and try again."
(`key-change.readd.refused`).

### 3.7 Remove dApp

The body, from the top:

1. **the table** (`dapp-remove-table`):
   - the row **Action**: the label "Action" (`notice.row.action`), the
     value "Delete dApp & data" (`remove.action`), then an (i)
     (`dapp-remove-info`) with the accessible name "About this action"
     (`remove.info-name`). Its note: "Private files and Safe entries are
     deleted by default; choose what else to delete from below."
     (`remove.info`);
   - then one row for each thing that can go with the dApp, in the order
     of the table below. A row holds a provider's tag (as a permission
     row's), what it is, its size where the table gives one, and a
     checkbox at its end (`dapp-remove-*`). The row's words are the
     checkbox's accessible name;
2. a **warning** (`dapp-remove-warning`): "Deleted data cannot be
   recovered. Make sure to export any important data from this dApp’s
   details page before continuing." (`remove.warning`).

| Row | Tag | What | Size | Checkbox | Present |
|---|---|---|---|---|---|
| `dapp-remove-safe` | Safe | "{count} key" or "{count} keys" (`remove.unit.key.one`, `remove.unit.key.many`): the keys of the dApp's safe | the safe's | ticked, greyed | always, "0 keys" and "0 B" included |
| `dapp-remove-private` | Files | "{count} private file" or "{count} private files" (`remove.unit.private.one`, `remove.unit.private.many`) | theirs | ticked, greyed | always |
| `dapp-remove-previous-build` | Files; Safe where the previous build left a safe and no file | "Previous build" (`remove.previous-build`): what a signing-key change set aside (`SPEC.md` §5.7) | the held safe's and the held files' together | ticked, greyed | only when such data is held |
| `dapp-remove-previous-identity` | Safe | "Previous identity" (`remove.previous-identity`): a safe of the dApp's left unreadable by a change of identity (`SPEC.md` §6.11) | its size | ticked, greyed | only when there is one |
| `dapp-remove-shared` | Files | "{count} shared file" or "{count} shared files" (`remove.unit.shared.one`, `remove.unit.shared.many`): the shared files the dApp authored | theirs | not ticked | only when there is one |
| `dapp-remove-seeds` | Radicle | "{count} seeded repo" or "{count} seeded repos" (`remove.unit.seeds.one`, `remove.unit.seeds.many`): the repositories seeded for the dApp | none | not ticked | only when there is one |

A greyed checkbox cannot be changed and has the tooltip "Always deleted
with the dApp" (`remove.locked`).

The sheet has no line, no description, no warnings box and no standing
note. It offers no export: the warning sends the user to the details
page for that.

## 4. Controls

"On" says which sheets have the control. "Unlock" says whether the
control asks for the identity to be unlocked when it is locked; the
unlock prompt is [`prompts.md`](prompts.md)'s. "Log" names the session
log's line by its id in the catalogue.

Each time a sheet is drawn, `dapp-sheet-reject` and `dapp-sheet-approve`
are greyed for a short time, so that a click meant for the page cannot
answer the sheet (`SPEC.md` §10.10, which recommends half a second).
That holds when a sheet is brought back too.

| Control | On | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|---|
| `dapp-sheet-back` | every sheet | Back (`sheet.back`) | Hides the sheet and shows the pane. On Add dApp and Permissions update it answers nothing: the request goes on waiting, and `dapp-indicator` and the banner's **Show** (`dapps-banner-go`) bring the sheet back. On a notice it leaves the notice unanswered: the banner's **Review** and `dapp-indicator` open it again. On Remove dApp it is **Cancel**. A sheet brought back is drawn afresh: every switch on, every (i) note closed | no | none | nothing | |
| `dapp-sheet-copy` | every sheet | no words; accessible name "Copy key", tooltip "Copy the full key" | Puts the dApp's whole key on the clipboard. For a short time afterwards its tooltip is "Copied" (`copied`) | no | none | nothing | |
| `dapp-sheet-info-*` | Add dApp, Permissions update, Update | "i"; accessible name "About this permission" | Opens the note under its row, or closes it (§3.2) | no | none | nothing | absent on a struck row |
| `dapp-sheet-toggle-*` | Add dApp, Permissions update, Update | no words; accessible name "Grant: {permission}" | Chooses whether the sheet's right button grants the permission (a row of Requested permissions) or keeps it (a row of Existing permissions). Nothing happens until that button is pressed | no | none | nothing itself | absent on a struck row; greyed, and off, on an Other row |
| `dapps-note-dismiss` | Add dApp, Permissions update, Update | no words; accessible name "Dismiss this message", tooltip "Dismiss" | Hides the standing note, on this sheet and on every sheet that has it, for this profile. **Restore** in the pane's Settings (`dapps-restore-notes`, `pane.md`) brings it back | no | none | nothing | absent with the note, once it is dismissed |
| `dapp-notice-build-info` | Update, Update failed, Signing key changed | "i"; accessible name "About the build" | Opens the note under the Build row, the previous build's reference, or closes it | no | none | nothing | absent when the build the user last approved has no reference |
| `dapp-notice-build-copy` | Update, Update failed, Signing key changed | no words; tooltip and accessible name "Copy build" | Puts the new build's whole reference on the clipboard, with the scheme the row leaves out (`ipfs:…`). "Copied" for a short time, as the key's | no | none | nothing | absent when the new build has no reference |
| `dapp-notice-build-was-copy` | Update, Update failed, Signing key changed | no words; tooltip and accessible name "Copy previous build" | Puts the previous build's whole reference, with its scheme, on the clipboard. "Copied" for a short time | no | none | nothing | shown only while the Build row's note is open |
| `dapp-release-note-url` | Update | More from the author (`release-note.more-from.author`); tooltip: the address | Opens the note's address in a new tab. The notice stays unanswered | no | none | nothing | absent for a note with no address, or with one the host does not open |
| `dapp-remove-info` | Remove dApp | "i"; accessible name "About this action" | Opens the note under the Action row, or closes it | no | none | nothing | |
| `dapp-remove-*` | Remove dApp | the row's words (§3.7) | `dapp-remove-shared`: chooses whether **Remove** also deletes the shared files the dApp authored. `dapp-remove-seeds`: chooses whether **Remove** also stops the seeding of the repositories seeded for the dApp. Nothing happens until **Remove** is pressed | no | none | nothing itself | the other four are greyed and ticked always; each row is absent as §3.7 says |

**The two buttons**, sheet by sheet. Neither asks for a confirm on any
sheet: the sheet is the confirmation.

| Sheet | Control | Label | What it does | Unlock | Log |
|---|---|---|---|---|---|
| Add dApp | `dapp-sheet-reject` | Decline | Refuses the request. Nothing is granted and nothing is written; the site is not added. The call is rejected `4001` as `SPEC.md` §6.6 says, and the decline is kept for the document. Raised by the banner's **Add** or by **Re-add…** there is no call to reject; the decline is kept for the document all the same. After **Re-add…** the dApp stays as the re-add left it, the new build recorded with no permission: its tab is Not connected and the banner's **Add** raises the sheet again | no | nothing: a site that was never added leaves no line, and neither does a decline after **Re-add…** |
| Add dApp | `dapp-sheet-approve` | Add | Adds the dApp with the permissions whose switches are on, and with none where every switch is off. The call, where a call raised the sheet, resolves with the grant. No Auto-approve is set (`SPEC.md` §6.2) | yes, when at least one switch is on: the sheet closes and the unlock prompt follows the click, named for the dApp ([`prompts.md`](prompts.md), its §3.6). When that prompt is dismissed nothing is added and the call is rejected `4100`, `locked`. With every switch off it asks for no unlock | "Added {dapp} with {permissions}" (`log.line.dapp-added`); "Added {dapp} with no capability" (`log.line.dapp-added.none`) |
| Permissions update | `dapp-sheet-reject` | Decline | Refuses the request. What the dApp holds stays as it is, whatever the switches of Existing permissions say. The call is rejected `4001` (`SPEC.md` §6.6) | no | "Declined a request from {dapp} for {permissions}" (`log.line.sheet-declined`), the permissions being those the request named |
| Permissions update | `dapp-sheet-approve` | Add | Grants each row of Requested permissions whose switch is on, and withdraws each row of Existing permissions whose switch is off, as a revoke on the details page does (`SPEC.md` §6.10). A held row left on keeps its Auto-approve and its pause. The call resolves with the grant | yes, when at least one row of Requested permissions is on (`SPEC.md` §6.11): the unlock prompt follows the click, as on Add dApp. When that prompt is dismissed nothing is granted, nothing is withdrawn and the call is rejected `4100`, `locked`. An **Add** that grants nothing new asks for no unlock, whatever it withdraws. Before the first unlock of a session the unlock prompt comes before the sheet instead (`SPEC.md` §6.4) | "Granted {permissions} to {dapp}" (`log.line.capability-granted`) when anything was granted; "Revoked {permissions} from {dapp}" (`log.line.capability-revoked`) when anything was withdrawn |
| Update | `dapp-sheet-reject` | Decline | Closes the notice and changes nothing: the recorded build stays, the dApp stays in Update waiting and the new build may use nothing (`SPEC.md` §5.4). **Review** and `dapp-indicator` open the notice again | no | "Declined the {dapp} update, v{from} → v{to}" (`log.line.notice-declined.update`) |
| Update | `dapp-sheet-approve` | OK | Accepts the new build: its manifest and reference become the recorded ones; each row of Requested permissions whose switch is on is granted; each relinquished permission is withdrawn with its Auto-approve; a rotated key becomes the recorded key (`SPEC.md` §5.5, §5.7) | yes, while the identity is locked, with the reason "Approve the update" (`unlock.reason.approve-update`). When that prompt is dismissed the notice closes unanswered | `log.line.update-approved`, which names the two versions, what was granted, what the dApp no longer has, and the release note shown; and "Accepted the signing-key rotation of {dapp}" (`log.line.rotation-accepted`) for a rotated key |
| Update failed | `dapp-sheet-reject` | Settings | Opens the dApp's details page in a tab, the one already open on it where there is one. The notice stays as it is | no | nothing |
| Update failed | `dapp-sheet-approve` | OK | Acknowledges the notice and closes it. Nothing else changes: the recorded build stays, and the dApp stays in Error reading this dApp until a build with a valid manifest is loaded and approved (`SPEC.md` §5.6). **Review** and `dapp-indicator` open the notice again | yes, while the identity is locked, with the reason "Approve the update". When that prompt is dismissed the notice closes unanswered | "Acknowledged the missing manifest of {dapp}" (`log.line.notice-acknowledged.missing`) or "Acknowledged the invalid manifest of {dapp}" (`log.line.notice-acknowledged.invalid`) |
| Signing key changed | `dapp-sheet-reject` | Remove… | Closes the warning, unanswered, and raises Remove dApp for the dApp (§3.7). **Cancel** there leaves the warning to be opened again | no | nothing itself |
| Signing key changed | `dapp-sheet-approve` | Re-add… | Sets the previous build's safe and private files aside as held data (`SPEC.md` §5.7), makes the new build the recorded one with no permission, closes the warning and raises Add dApp for the new build with every permission of its manifest (§3.3). When the data cannot be set aside nothing changes, the warning stays and the box of §3.6 is drawn under the buttons | yes, while the identity is locked, with the reason "Approve the update". When that prompt is dismissed nothing changes and the warning closes unanswered, to be opened again | "Re-added {dapp} after the signing-key warning; the previous build’s data was set aside" (`log.line.dapp-readded`); then Add dApp's own line on its **Add** |
| Remove dApp | `dapp-sheet-reject` | Cancel | Closes the sheet. Nothing is removed | no | nothing |
| Remove dApp | `dapp-sheet-approve` | Remove | Removes the dApp as `SPEC.md` §8.4 says: its safe, its private files, its grants, its wallet connection, its record, what is held from a previous build or a previous identity; with `dapp-remove-shared` ticked its shared files too, and with `dapp-remove-seeds` ticked the seeding of its repositories, which is stopped first. Shared files that are kept stay in Shared, attributed to the removed dApp (`providers/files.md` §8.10); repositories that stay seeded become the user's (`providers/radicle.md` §8). The dApp's lines stay in the log. The sheet closes; a details page of the dApp then shows `freedom://dapps`, as `details.md` says | no: the safe is wiped even while the identity is locked (`SPEC.md` §8.4) | "Removed {dapp}; its shared files were kept" (`log.line.dapp-removed.kept`), or "Removed {dapp}; its shared files were removed too" (`log.line.dapp-removed.removed`) with `dapp-remove-shared` ticked. On the sheet that **Remove…** on Signing key changed raised, each has " after the signing-key warning" after the name (`log.line.dapp-removed.key-change`, `log.line.dapp-removed.key-change.removed`; `SPEC.md` §6.12); the reference implementation predates that and writes the first two |

## 5. By state

**Add dApp.**

- **A signed dApp; an unsigned one.** The tag reads "signed" or
  "unsigned"; for an unsigned one the warnings box has its first line.
- **No icon that can be read.** The monogram stands in the header.
- **A `dev:` dApp.** The **DEV** tag follows the name; the key is the
  `dev:` key. Nothing else differs.
- **A manifest that asks for a newer Freedom.** The warnings box has its
  second line. Nothing is greyed: the dApp can be added.
- **A manifest that names a provider this host does not have.** An
  Other row for each such capability ends the list.
- **Rows switched off.** Only the switches differ; **Add** then grants
  the rows left on.
- **The standing note dismissed.** The body ends with the warnings box,
  or with the list.
- **Raised by the banner's Add, or by Re-add….** The list has every
  capability of the manifest. After **Re-add…** the header shows the
  new build.
- **The identity locked, a site not added.** The sheet is drawn as
  always, over the pane's unlock screen before the first unlock of a
  session (`SPEC.md` §6.4, §10.7); **Add** asks for the unlock (§4).
- **No identity.** No sheet is drawn until an identity exists
  (`SPEC.md` §6.4; `pane.md`).

**Permissions update.**

- **More asked for.** Existing permissions, then Requested permissions
  tagged "new", every switch on.
- **An existing row switched off.** Only the switch differs; **Add**
  then withdraws that permission.
- **Less asked for than is held, and nothing new.** Existing
  permissions alone: no Requested permissions heading or list. No
  reference page holds this state.
- **Nothing held.** For a dApp added with no permission: no Existing
  permissions heading or list. No reference page holds this state.
- **Before the first unlock of a session.** The unlock prompt comes
  first and the sheet follows it (`SPEC.md` §6.4). No reference page
  holds the sheet in this state; `prompts.md` has the prompt.
- **Locked, after the first unlock.** The sheet is drawn as always;
  **Add** asks for the unlock when it grants anything new (§4).

**Update.**

- **A version bump alone.** The facts and the standing note; no list.
- **The Build row's (i) open.** The note "Was …" and its copy button
  under the row.
- **A release note.** The row Release notes ends the facts; the link
  follows the text when the note has an address the host opens. A long
  note is shown whole.
- **Permissions added.** Requested permissions, every switch on; a row
  switched off is not granted on **OK**.
- **Permissions given up.** Relinquished permissions, struck.
- **A rotated key.** Signing reads "New key, signed"; the header's tag
  reads "signed".
- **An unsigned dApp.** Signing reads "Not signed"; the tag reads
  "unsigned" and the warnings box has its first line.
- **A build that asks for a newer Freedom.** The warnings box has its
  second line, under the facts and any list.
- **A `dev:` dApp.** The **DEV** tag; no Build row.
- **A scope that changed.** A held permission whose scope the new
  build widens is a row of Requested permissions that reads
  "{permission} (wider scope: {asked}; now {held})"
  (`consent.row.scope`), each scope written as "types {list}"
  (`consent.scope.types`), "from {list}" (`consent.scope.authors`) or
  "everything" (`consent.scope.everything`); switched off, the held
  scope is kept (`SPEC.md` §5.5). When Auto-approve is on for a
  permission whose scope changed, the facts have the row Auto-approve,
  "turned off". No capability of this revision takes a scope (`SPEC.md`
  §6.3), so no host can show either, and no reference page holds them.
  The same row form serves a consent request for a wider scope: there,
  switched off, the row keeps what is held and withdraws nothing.

**Update failed.**

- **No manifest.** The first warning; no errors.
- **An invalid manifest.** The second warning, and the errors under
  their heading; neither heading nor errors where the host has none to
  name (§3.5), which no reference page holds.
- **A manifest that is not JSON.** The second warning, and the one
  error line.

**Signing key changed.**

- **Another key; signed to unsigned; unsigned to signed.** The same
  sheet. The header shows the dApp as the user last approved it, its
  tag reads "unsigned" and Signing reads "New key, un-signed" in all
  three. The reference pages predate the header's rule (§3.1): theirs
  shows the new build's icon, name and version.
- **A new build that carries a release note.** The note is not shown.
- **A dApp that held no permission.** No Revoked permissions heading or
  list. No reference page holds this state.
- **A re-add refused.** The box of §3.6 under the buttons; the warning
  stays, and **Re-add…** can be pressed again. No reference page holds
  this state.

**Remove dApp.**

- **Nothing stored.** The Action row and the two rows that are always
  there, reading "0 keys" and "0 private files", each "0 B".
- **Shared files; seeded repositories.** A row for each, not ticked.
- **Data of a previous build; a safe of a previous identity.** A row
  for each, ticked and greyed.
- **The Action's (i) open.** Its note under the Action row.
- **Raised from Signing key changed.** The same sheet, for the dApp as
  it was last approved.

**Every sheet.**

- **Just drawn.** The two buttons are greyed for a short time (§4). No
  reference page holds this state.
- **Just after a copy.** The copy button's tooltip reads "Copied". No
  reference page holds this state.
- **A provider marked experimental.** The provider's tag on a
  permission row reads "{provider} · experimental"
  (`consent.provider.experimental`; `SPEC.md` §6.5, §12.3). Every
  provider of this revision is stable, and no reference page holds it.
- **Another tab in front.** The sheet is hidden and the pane shows that
  tab's banner; back on the sheet's tab it is drawn again, afresh
  (`SPEC.md` §6.7). Remove dApp raised by a details page belongs to that
  page's tab; raised from Signing key changed it belongs to no tab and
  stays.
- **The sidebar closed.** A consent sheet goes on waiting and a notice
  stays unanswered; `dapp-indicator` brings either back.
- **The wait ends.** A consent sheet that is not answered in the time
  `SPEC.md` §7.11 gives is closed and its call rejected as that section
  says. A notice waits for no call and does not end. Remove dApp left
  unanswered is §6's.
- **The tab closed or navigated.** A consent sheet closes and its call
  is rejected `4001`, `navigated` (`SPEC.md` §6.7). A notice on screen
  closes, unanswered, when its tab leaves the dApp. Remove dApp raised
  by a details page closes when that page's tab is closed or leaves
  the page, and nothing is removed.

## 6. The host's own

Beyond `README.md`'s general list: how long the two buttons stay greyed
after a sheet is drawn; how long "Copied" stays; how a long body
scrolls, and whether the buttons scroll with it; how a switch and a
checkbox are drawn, so long as a switch is given to assistive technology
as one; how author text is set apart from the host's own words, within
`SPEC.md` §11 N12; how a struck row is struck; whether the row's
(i) is kept on one line with the last word of the consent string; and
whether Remove dApp, left unanswered, closes by itself (the reference
closes it, as on **Cancel**, after the time a consent sheet waits).

The reference pages also draw these, which bind no host: a chevron
before "Back"; the icon at 64 pixels with rounded corners, the monogram
on a tinted ground; the key and the references in a monospace face; a
padlock in the Safe tag, a folder in the Files tag and a warning sign in
the Other tag (the Swarm and Radicle icons are `SPEC.md` §12.2's); the
tags of the header and "new" in small capitals; the Action row's value
in bold; a check in green after "Same key" and "New key, signed" and a
cross in red after "New key, un-signed"; a warning sign at the head of
each warning; the warnings box in amber and the warnings of Update
failed, Signing key changed, Remove dApp and a refused re-add in red;
the description, the why and the release note in italics, between
quotation marks that are drawn and are not part of the words, each
with a bar at its side, and a note of more than fourteen lines
scrolling inside its row; a corner mark before the header's line; the
provider's tag and the headings of the lists in capitals; an (i) note
and the standing note as boxes in blue; the validation errors in a
monospace face, in a box that scrolls;
an arrow after "Settings" and after "More from the author"; "Remove…"
and "Remove" in red; a middle dot between a row's count and its size on
Remove dApp; the copy button's icon in green for one second after a
click; buttons greyed for half a second.

## 7. Words

<!-- generated:strings sheets; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `state.key-change.label` | Signing key changed | tooltip, accessible name, text | a tab in the state key-change: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.key-change.helper` | Review the change to its signing key. | text | the banner’s second line in the state key-change |
| `state.error-reading.label` | Error reading this dApp | tooltip, accessible name, text | a tab in the state error-reading: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.update-freedom.label` | Update Freedom | tooltip, accessible name, text | a tab in the state update-freedom: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.action-required.label` | Action required | tooltip, accessible name, text | a tab in the state action-required: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.action-required.helper` | Answer this dApp’s request. | text | the banner’s second line in the state action-required |
| `state.update-waiting.label` | Update waiting | tooltip, accessible name, text | a tab in the state update-waiting: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.update-waiting.helper` | Review changes to the dApp. | text | the banner’s second line in the state update-waiting |
| `state.paused.label` | Paused | tooltip, accessible name, text | a tab in the state paused: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.connected.label` | Connected | tooltip, accessible name, text | a tab in the state connected: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.not-a-dapp.label` | Not a dApp | tooltip, accessible name, text | a tab in the state not-a-dapp: the banner’s label, and the tooltip and accessible name of the label in the address bar |
| `state.action.review` | Review | tooltip, accessible name | the tooltip and accessible name of the banner’s button (an arrow) in the states key-change, error-reading and update-waiting |
| `state.action.show` | Show | tooltip, accessible name | the tooltip and accessible name of the banner’s button (an arrow) in the state action-required |
| `state.update-freedom.helper` | Requires Freedom BrowserSpec v{version}. | text | the banner’s second line in the state update-freedom, and a line of the warning box on a sheet or notice of such a dApp: the specification the manifest asks for, when Freedom has no release to name for it |
| `state.update-freedom.helper.release` | Requires Freedom Browser v{release}^ | text | in place of state.update-freedom.helper, when Freedom knows the release that has the specification the manifest asks for |
| `state.update-freedom.helper.unknown` | Requires a newer Freedom. | text | in place of state.update-freedom.helper, when the figure the manifest gives is not a specification’s number (not reached in the reference: the state holds only for a figure that is a number) |
| `pane.tab` | dApps | text | the sidebar’s tab that opens the pane; also the header of the pane’s list section |
| `pane.banner.name` | This tab | accessible name | the accessible name of the banner |
| `pane.banner.details` | Details | tooltip, accessible name | tooltip and accessible name of the banner’s first button, on a dApp tab |
| `pane.banner.pause` | Pause | tooltip, accessible name | tooltip and accessible name of the banner’s second button, while the dApp is not paused (and before it is added, when the button is disabled) |
| `pane.banner.files` | Files | tooltip, accessible name | tooltip and accessible name of the banner’s third button, on a dApp tab |
| `author-words` | The dApp's own words | tooltip | the tooltip of text the dApp’s author wrote: its name in the banner and in a sheet’s header, its description, the reason under a permission, a release note. |
| `tag.dev` | DEV | text | the tag after the name of a dev: dApp (banner, list row, a sheet’s header), and on the header of Developer settings while the development realm is on; among the tags under the key on a tile of freedom://dapps and under the name on a details page; after the name of a file or a folder on freedom://files |
| `pane.summary.header` | Summary | text | the header of the pane’s first section |
| `pane.summary.added` | Added dApps | text | the label of the first figure |
| `pane.summary.added.tooltip` | Open freedom://dapps | tooltip | the tooltip of the first figure |
| `pane.summary.safe` | Safe storage | text | the label of the second figure |
| `pane.summary.files` | Files storage | text | the label of the third figure |
| `pane.summary.files.tooltip` | Open freedom://files | tooltip | the tooltip of the third figure |
| `pane.summary.files.cap` | of {size} | text | after the third figure: the total dApp storage |
| `pane.list.empty` | No dApps added yet | text | the list section while no dApp is added |
| `pane.list.row.tooltip` | {key}: {state} | tooltip | the tooltip of a row of the list whose dApp has a state to show; the key alone otherwise |
| `pane.list.row.name` | {name}, {state} | accessible name | the accessible name of a row of the list whose dApp has a state to show; the name alone otherwise |
| `pane.log.header` | Activity log | text, accessible name | the header of the pane’s third section, and the accessible name of the box under it |
| `pane.settings.header` | Settings | text | the header of the pane’s fourth section |
| `pane.dev.header` | Developer settings | text | the header of the pane’s fifth section |
| `pane.dev.on` | The development realm is on | tooltip | the tooltip of the DEV tag on that header |
| `sheet.back` | Back | text | the button at the top left of every sheet, notice and prompt |
| `sheet.copy-key.name` | Copy key | accessible name | the accessible name of the copy button after the dApp’s key in the header |
| `sheet.copy-key.tooltip` | Copy the full key | tooltip | the tooltip of that button |
| `copied` | Copied | tooltip | the tooltip of any copy button for a short time after a click |
| `sheet.tag.version` | v{version} | text | the first tag under the key in the header, for a dApp whose manifest has a version |
| `sheet.tag.signed` | signed | text | the second tag in the header, for a signed dApp |
| `sheet.tag.unsigned` | unsigned | text | the second tag in the header, for a dApp that is not signed, and on Signing key changed |
| `info.glyph` | i | text | the letter in every (i) button; the button’s accessible name says what it opens |
| `note.dismiss` | Dismiss | tooltip | the tooltip of the X on a standing note |
| `note.dismiss.name` | Dismiss this message | accessible name | the accessible name of that X |
| `note.permissions-settings` | You can update permissions at any time in this dApp’s settings. | text | the standing note at the foot of Add dApp, Permissions update and the update notice, until it is dismissed |
| `warning.unsigned` | This dApp is not signed by its author. | text | the warning box of Add dApp, Permissions update and the update notice, for a dApp that is not signed |
| `consent.title.first` | Add dApp | text | the title of the first consent sheet of a dApp |
| `consent.title.later` | Permissions update | text | the title of a later consent sheet |
| `consent.sub.later` | is requesting additional permissions | text | the line under the header of a later consent sheet, drawn with “…” after it |
| `consent.heading.existing` | Existing permissions | text | the heading over the permissions the dApp holds, on a later consent sheet |
| `consent.heading.requested` | Requested permissions | text | the heading over the permissions asked for, on a consent sheet and on the update notice |
| `consent.tag.new` | new | text | the tag after Requested permissions on a later consent sheet |
| `consent.row.info-name` | About this permission | accessible name | the accessible name of a permission row’s (i) |
| `consent.row.switch-name` | Grant: {permission} | accessible name | the accessible name of a permission row’s switch |
| `consent.row.scope` | {permission} (wider scope: {asked}; now {held}) | text | a permission row that asks for a wider scope than is held |
| `consent.scope.types` | types {list} | text | a scope in words, inside consent.row.scope: its types |
| `consent.scope.authors` | from {list} | text | a scope in words: its authors; after the types and “; ” when it has both |
| `consent.scope.everything` | everything | text | a scope in words, when it has neither types nor authors |
| `consent.provider.experimental` | {provider} · experimental | text | a permission row’s provider tag, for a provider the registry does not mark stable |
| `consent.provider.other` | Other | text | the provider tag of a permission whose provider this Freedom does not have; the row then shows the manifest’s capability name as code |
| `consent.provider.other.info` | The installed version of Freedom does not support the `{provider}` provider. As a result, this dApp may not work as intended. | text | under such a row, once its (i) is clicked |
| `consent.decline` | Decline | text | the left button of a consent sheet and of the update notice |
| `consent.add` | Add | text | the right button of a consent sheet |
| `update.title` | Update | text | the title of the update notice |
| `update.sub` | was updated | text | the line under the header of the update notice, drawn with “…” after it |
| `notice.row.action` | Action | text | the label of the first row of the table on an update notice, Update failed, Signing key changed and Remove dApp |
| `update.action` | Update dApp | text | the Action of the update notice and of Signing key changed |
| `notice.row.version` | Version | text | the label of the second row of that table |
| `notice.version` | {from} → {to} | text | the value of Version: the version added and the new build’s. “?” stands for an added version that is not known, “unknown” for a new one |
| `notice.version.unknown` | unknown | text | in the value of Version, a new build with no version (always, on Update failed); and the Build row’s value when the new build has no reference |
| `notice.row.signing` | Signing | text | the label of the third row of that table |
| `update.signing.same` | Same key | text | the value of Signing on the update notice, with a green check: signed by the key the dApp was added with |
| `update.signing.rotated` | New key, signed | text | the value of Signing on the update notice, with a green check: signed by a new key the previous key endorsed |
| `update.signing.none` | Not signed | text | the value of Signing on the update notice of a dApp that is not signed |
| `notice.row.build` | Build | text | the label of the row that names the new build, for a dApp served from a content reference |
| `notice.build.info-name` | About the build | accessible name | the accessible name of the Build row’s (i) |
| `notice.build.copy` | Copy build | tooltip, accessible name | tooltip and accessible name of the copy button after the new build’s reference |
| `notice.build.was` | Was `{reference}` | text | under the Build row, once its (i) is clicked: the previous build |
| `notice.build.was.copy` | Copy previous build | tooltip, accessible name | tooltip and accessible name of the copy button after the previous build’s reference |
| `update.row.auto-approve` | Auto-approve | text | the label of a row of the table: on the update notice when the new build changes the scope of a permission that had Auto-approve on; always on Update failed |
| `update.auto-approve.off` | turned off | text | the value of that row on the update notice |
| `update.heading.relinquished` | Relinquished permissions | text | the heading over the permissions the new build no longer asks for, each struck through |
| `update.ok` | OK | text | the right button of the update notice and of Update failed |
| `release-note.label` | Release notes | text | the label of the last row of the facts on the update notice, when the new build has a release note that is new; the note is drawn under it, in the same row. Signing key changed shows no release note |
| `release-note.more-from.author` | More from the author | text | the link at the bottom of the row Release notes on the update notice, when the note has an address Freedom opens (SPEC §4.2); its tooltip is the address. A note whose address Freedom does not open has no link, and the address is not written. |
| `failed.title` | Update failed | text | the title of the notice for a new build that cannot be read |
| `failed.sub` | has an update that can’t be read | text | the line under the header of that notice, drawn with “…” after it |
| `failed.warning.missing` | This dApp was updated, but the new build has no manifest. The dApp is blocked until its author publishes a valid build. | text | the red box of Update failed, when the new build serves no manifest |
| `failed.warning.invalid` | This dApp was updated, but the new build’s manifest is invalid. The dApp is blocked until its author publishes a valid build. | text | the red box of Update failed, when the new build’s manifest does not validate |
| `failed.action` | Update dApp (failed) | text | the Action of Update failed |
| `failed.row.permissions` | Permissions | text | the label of a row of the table on Update failed |
| `failed.permissions` | Paused | text | the value of that row |
| `failed.auto-approve` | Revoked | text | the value of Auto-approve on Update failed |
| `failed.heading.errors` | Validation errors | text | the heading over the validator’s lines, when the manifest does not validate |
| `failed.settings` | Settings | text | the left button of Update failed, with an arrow: it opens the dApp’s details page |
| `key-change.title` | Signing key changed | text | the title of the notice for a build signed by a key the previous key did not endorse, or no longer signed, or newly signed |
| `key-change.sub` | is signed by a new key | text | the line under the header of that notice, drawn with “…” after it |
| `key-change.warning` | This dApp’s latest build is signed by a different key. This new build will have no access to the previous build’s data. | text | the red box of Signing key changed |
| `key-change.signing` | New key, un-signed | text | the value of Signing on Signing key changed, with a red cross |
| `key-change.heading.revoked` | Revoked permissions | text | the heading over the permissions the dApp held, each struck through |
| `key-change.remove` | Remove… | text | the left button of Signing key changed; Remove dApp follows |
| `key-change.readd` | Re-add… | text | the right button of Signing key changed; the new build’s Add dApp follows |
| `key-change.readd.refused` | Couldn’t set the old data aside. Free some disk space and try again. | text | a red box under the buttons after Re-add…, when the previous build’s data cannot be moved aside |
| `remove.title` | Remove dApp | text | the title of the sheet that asks before a dApp is removed |
| `remove.action` | Delete dApp & data | text | the Action of Remove dApp |
| `remove.info-name` | About this action | accessible name | the accessible name of the Action’s (i) on Remove dApp |
| `remove.info` | Private files and Safe entries are deleted by default; choose what else to delete from below. | text | under the Action of Remove dApp, once its (i) is clicked |
| `remove.unit.key.one` | {count} key | text | the Safe row of Remove dApp, for one key |
| `remove.unit.key.many` | {count} keys | text | the Safe row of Remove dApp, for none or several |
| `remove.unit.private.one` | {count} private file | text | the first Files row of Remove dApp, for one file |
| `remove.unit.private.many` | {count} private files | text | the first Files row of Remove dApp, for none or several |
| `remove.unit.shared.one` | {count} shared file | text | the row of Remove dApp for the dApp’s shared files (shown when it has any), for one file |
| `remove.unit.shared.many` | {count} shared files | text | the same row for several |
| `remove.unit.seeds.one` | {count} seeded repo | text | the Radicle row of Remove dApp (shown when the dApp seeded a repository), for one |
| `remove.unit.seeds.many` | {count} seeded repos | text | the same row for several |
| `remove.previous-build` | Previous build | text | a row of Remove dApp: the data set aside when the dApp was re-added after a key change |
| `remove.previous-identity` | Previous identity | text | a row of Remove dApp: a Safe kept from an identity that was replaced |
| `remove.locked` | Always deleted with the dApp | tooltip | the tooltip of a ticked, locked checkbox on Remove dApp |
| `remove.warning` | Deleted data cannot be recovered. Make sure to export any important data from this dApp’s details page before continuing. | text | the amber box of Remove dApp |
| `remove.cancel` | Cancel | text | the left button of Remove dApp and of the unlock prompt |
| `remove.remove` | Remove | text | the right button of Remove dApp, in red |
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `format.key` | {start}…{end} | text | a key longer than 42 characters: its first 24 and its last 12, whole in the tooltip |
| `format.reference` | {scheme}{start}…{end} | text | a build’s reference longer than 12 characters: its first 4 and its last 4, after its scheme for the previous build |
| `format.monogram` | {letter} | text | in place of the icon of a dApp that has none: the first letter of its name in upper case, “?” for no name |
| `format.count` | {count} | text | a count as digits (the first figure of Summary) |
| `manifest-error.x-required` | {path}: required | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-must-be-a-string` | {path}: must be a string | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-must-not-be-empty` | {path}: must not be empty | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-longer-than-x-characters` | {path}: longer than {max} characters | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-this-capability-takes-no-scope` | {path}: this capability takes no scope | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-must-be-an-object` | {path}.scope: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-x-unknown-field` | {path}.scope.{field}: unknown field | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-x-must-be-an-array` | {path}.scope.{field}: must be an array | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-x-more-than-32-items` | {path}.scope.{field}: more than 32 items | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-x-duplicate-items` | {path}.scope.{field}: duplicate items | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-x-items-must-be-strings` | {path}.scope.{field}: items must be strings | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-types-x-is-not-a-mime-pattern` | {path}.scope.types: "{item}" is not a MIME pattern | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-scope-authors-item-length-out-of-range` | {path}.scope.authors: item length out of range | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-must-be-an-object` | capabilities: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-x-not-a-provider-id` | capabilities.{provider}: not a provider id | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-dapp-the-core-prefix-is-not-a-provider` | capabilities.dapp: the core prefix is not a provider | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-x-must-be-an-object` | capabilities.{provider}: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-x-must-name-at-least-one-capability` | capabilities.{provider}: must name at least one capability | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-not-a-capability-name` | {path}: not a capability name | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-unknown-capability` | {path}: unknown capability | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-must-be-an-object` | {path}: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-x-unknown-field` | {path}.{field}: unknown field | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-more-than-x` | capabilities: more than {limit} | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.manifest-must-be-a-json-object` | manifest: must be a JSON object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.x-unknown-field` | {field}: unknown field | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.schema-must-be-a-string` | $schema: must be a string | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.schema-not-allowed-in-an-inline-manifest` | $schema: not allowed in an inline manifest | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.schema-must-be-freedom-manifest-2` | schema: must be "freedom-manifest/2" | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.icon-must-be-a-relative-path-or-an-image-data-uri` | icon: must be a relative path or an image data: URI | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.icon-must-be-a-data-uri-on-web3` | icon: must be a data: URI on web3:// | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.icon-must-be-a-relative-path-on-this-scheme` | icon: must be a relative path on this scheme | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.capabilities-required` | capabilities: required | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.releasenote-must-be-an-object` | releaseNote: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.releasenote-x-unknown-field` | releaseNote.{field}: unknown field | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.releasenote-text-must-not-be-blank` | releaseNote.text: must not be blank | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.releasenote-url-must-be-a-url` | releaseNote.url: must be a URL | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.homepage-must-be-a-url` | homepage: must be a URL | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.source-must-be-a-radicle-rid-or-a-url` | source: must be a Radicle RID or a URL | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.author-must-be-an-object` | author: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.author-x-unknown-field` | author.{field}: unknown field | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.author-url-must-be-a-url` | author.url: must be a URL | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.minspecversion-must-be-a-positive-integer-string` | minSpecVersion: must be a positive integer string | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.publickey-required-with-signature` | publicKey: required with signature | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.signature-required-with-publickey` | signature: required with publicKey | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.publickey-must-be-multibase-base58btc` | publicKey: must be multibase base58btc | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.signature-must-be-multibase-base58btc` | signature: must be multibase base58btc | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.rotation-needs-publickey` | rotation: needs publicKey | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.rotation-must-be-an-object` | rotation: must be an object | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.rotation-x-unknown-field` | rotation.{field}: unknown field | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.rotation-from-must-be-multibase-base58btc` | rotation.from: must be multibase base58btc | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.rotation-signature-must-be-multibase-base58btc` | rotation.signature: must be multibase base58btc | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.manifest-larger-than-x-bytes` | manifest: larger than {bytes} bytes | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.manifest-not-json` | manifest: not JSON | text | a line under Validation errors on the Update failed notice, when the new build’s manifest breaks this rule |
| `manifest-error.signature-reason` | signature: {reason} | text | a line under Validation errors on the Update failed notice, when the new build’s manifest carries a signature that does not verify (SPEC §4.6); {reason} is the host’s short word for why (the reference has bad_public_key, bad_signature, mismatch, verify_failed) |
| `provider.safe.name` | Safe | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `provider.files.name` | Files | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `provider.swarm.name` | Swarm | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `provider.radicle.name` | Radicle | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `capability.safe:store.consent` | Store private data for this dApp | text | the row of safe:store on a sheet, a notice and the details page |
| `capability.safe:store.info` | Allows this dApp to store its own private data. Data stays encrypted on this device, visible only to you. | text | under the row of safe:store, once its (i) is clicked |
| `capability.files:own.consent` | Store files on this device | text | the row of files:own on a sheet, a notice and the details page |
| `capability.files:own.info` | Allows this dApp to create and manage its own files. Files are `shared` (visible to your other dApps) unless the dApp marks them `private` (visible only to you). | text | under the row of files:own, once its (i) is clicked |
| `capability.files:read.consent` | Read files other dApps shared | text | the row of files:read on a sheet, a notice and the details page |
| `capability.files:read.info` | Allows this dApp to read `shared` files added by you, your other dApps or Freedom Agent. It cannot read other dApps' `private` files. | text | under the row of files:read, once its (i) is clicked |
| `capability.swarm:publish.consent` | Publish from your node | text | the row of swarm:publish on a sheet, a notice and the details page |
| `capability.swarm:publish.info` | Allows this dApp to upload files to the Swarm network through your node. Spends your Swarm postage. | text | under the row of swarm:publish, once its (i) is clicked |
| `capability.swarm:feeds.consent` | Create and update Feeds | text | the row of swarm:feeds on a sheet, a notice and the details page |
| `capability.swarm:feeds.info` | Allows this dApp to maintain an address that points to changing content. Spends your Swarm postage. | text | under the row of swarm:feeds, once its (i) is clicked |
| `capability.swarm:signing.consent` | Sign chunks with an identity for this dApp | text | the row of swarm:signing on a sheet, a notice and the details page |
| `capability.swarm:signing.info` | Allows this dApp to sign and publish data, so others can verify who published it. Spends your Swarm postage. | text | under the row of swarm:signing, once its (i) is clicked |
| `capability.swarm:messaging.consent` | Send and receive messages | text | the row of swarm:messaging on a sheet, a notice and the details page |
| `capability.swarm:messaging.info` | Allows this dApp to exchange messages with other participants over Swarm. Spends your Swarm postage. | text | under the row of swarm:messaging, once its (i) is clicked |
| `capability.radicle:node.consent` | Seed and sync repositories on your node | text | the row of radicle:node on a sheet, a notice and the details page |
| `capability.radicle:node.info` | Allows this dApp to maintain local copies of code repositories, share them with peers, and fetch updates. | text | under the row of radicle:node, once its (i) is clicked |
| `capability.radicle:signing.consent` | Read, write and comment as you | text | the row of radicle:signing on a sheet, a notice and the details page |
| `capability.radicle:signing.info` | Allows this dApp to see your Radicle identity, and to create or update issues and comments signed with it. | text | under the row of radicle:signing, once its (i) is clicked |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached sheets; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
| `sheet-consent/copied` | A copy button just after a click: its icon in the “copied” colour and its tooltip “Copied” (the key in every sheet’s header, a build, a long identifier). | It lasts one second and nothing holds it. The tooltip is in strings.json. |
| `sheet-consent/scope` | A permission row that asks for a wider scope than is held: “<label> (wider scope: …; now …)”. | No capability of this revision takes a scope (registry.json: every scope is null; manifest-validator.js refuses one), so no request or manifest can carry the row. |
| `sheet-consent/experimental-provider` | A provider’s tag reading “<provider> · experimental”. | Every provider of the registry is stable. |
| `sheet-update/auto-approve-off` | The update notice’s row Auto-approve “turned off”, and a requested row for a scope the new build widens. | Both follow from a capability’s scope changing between two builds, and no capability of this revision takes a scope. |
| `sheet-key-change/readd-refused` | The red box under the buttons after Re-add…: “Couldn’t set the old data aside. Free some disk space and try again.” | It needs the disk to refuse the move of the previous build’s data; the harness has no way to make it. |
<!-- /generated:unreached -->
