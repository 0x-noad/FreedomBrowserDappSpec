# `freedom://dapps/<key>`

How to read this: [`README.md`](README.md).

## 1. What it is

The page of one added dApp: what it is, what it holds under each
provider, what it may do, what it did, and the user's settings for it. It
is a page of the host, at `freedom://dapps/<key>`, the key carried as one
path segment (`SPEC.md` §10.4). It is opened:

- in the same tab, from the dApp's tile on `freedom://dapps`
  (`dapp-tile`);
- from the dApps pane, by the **Details** button of the banner
  (`dapps-banner-details`), by the dApp's row in the pane's list
  (`dapps-list-row`), and by **Settings** on the Update failed notice
  (`dapp-sheet-reject`, [`sheets.md`](sheets.md) §4);
- from the Author cell of an entry on `freedom://files`
  (`files-author-link`);
- from **Open dApp details** on the host's own Swarm permissions screen
  (`swarm-perms-dapp-open`, [`elsewhere.md`](elsewhere.md) §3.2).

From the last three it opens in a tab: a new one, or the one that already
shows the page, which is the host's to choose
([`launcher.md`](launcher.md) §6).

It opens as it is at rest: the latest visit of the activity log open,
every other visit closed, and no permission's note open. The page follows
the host: when a grant, a figure or the dApp's state changes, here or
elsewhere, it is drawn again from what the host holds, and the visits
and notes the user opened stay open for as long as the page shows the
same dApp.

Ruled by `SPEC.md` §10.4 (the page), §10.1 (the state colours, and a
dApp's state away from its tab, for the dot on its icon), §4.2 and §4.6
(the author's addresses, the specification a build needs, signing), §5.3,
§5.6 and §5.7 (the release note, the notices that wait on a dApp, what a
previous build left), §6.9 (pausing), §6.10 (revocation), §6.11 (the
lock, and what a previous identity left), §6.12 (the dApp's activity and
the session log), §6.14 (the wallet), §8.4 (the export, and removing),
§9.2 (Freedom Agent's custody settings), §10.7 (the screens shown in
place of the page), §10.8 (the development realm), §10.10 (Auto-approve)
and §12.1 and §12.2 (the order of the providers, and their icons); by
each provider document's "Details page" section (`providers/safe.md`
§9.2, `providers/files.md` §9.2, `providers/swarm.md` §9.2,
`providers/radicle.md` §9.2); and by `registry.json` for the words of
the permissions and of Freedom Agent's settings. Those say why; this
says what is on the page.

The lines of the activity log are the session log's and are described in
[`log.md`](log.md) §3.4. The Remove dApp sheet is described in
[`sheets.md`](sheets.md) §3.7 and is drawn in the dApps pane
([`pane.md`](pane.md) §3.10). The two screens that stand in place of the
page are `freedom://dapps`'s and are described in
[`launcher.md`](launcher.md) §3.3.

## 2. States

<!-- generated:states details; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `details/full` | A dApp that holds every permission, with data under all four providers, a wallet connection and a release note | [page](../mocks/details/full.html) | [dark](../mocks/details/full.dark.png), [light](../mocks/details/full.light.png) |
| `details/activity-open` | The activity log with both visits open: calls made more than once, one a limit stopped, one refused | [page](../mocks/details/activity-open.html) | [dark](../mocks/details/activity-open.dark.png), [light](../mocks/details/activity-open.light.png) |
| `details/permissions-info-open` | Permissions with the (i) of two rows open | [page](../mocks/details/permissions-info-open.html) | [dark](../mocks/details/permissions-info-open.dark.png), [light](../mocks/details/permissions-info-open.light.png) |
| `details/permissions-off` | Permissions with rows switched off (the four of Swarm, one of Files): the rows stay, muted, and the Swarm tile is greyed | [page](../mocks/details/permissions-off.html) | [dark](../mocks/details/permissions-off.dark.png), [light](../mocks/details/permissions-off.light.png) |
| `details/settings-agent-auto` | Settings with Freedom Agent control on and “Auto-approve adding files” ticked | [page](../mocks/details/settings-agent-auto.html) | [dark](../mocks/details/settings-agent-auto.dark.png), [light](../mocks/details/settings-agent-auto.light.png) |
| `details/settings-agent-off` | Settings with Freedom Agent control off: the two Auto-approve boxes are gone | [page](../mocks/details/settings-agent-off.html) | [dark](../mocks/details/settings-agent-off.dark.png), [light](../mocks/details/settings-agent-off.light.png) |
| `details/about-paused` | The About tile of a paused dApp: Resume in place of Pause, and the state’s dot | [page](../mocks/details/about-paused.html) | [dark](../mocks/details/about-paused.dark.png), [light](../mocks/details/about-paused.light.png) |
| `details/tile-safe-locked` | The Safe tile while the identity is locked: its usage, Unlock, and one line in place of the keys | [page](../mocks/details/tile-safe-locked.html) | [dark](../mocks/details/tile-safe-locked.dark.png), [light](../mocks/details/tile-safe-locked.light.png) |
| `details/tile-safe-previous-identity` | The Safe tile after the identity was replaced: the entry “From a previous identity” | [page](../mocks/details/tile-safe-previous-identity.html) | [dark](../mocks/details/tile-safe-previous-identity.dark.png), [light](../mocks/details/tile-safe-previous-identity.light.png) |
| `details/no-data` | A dApp just added, with nothing stored: its tiles without data, one open visit with no calls | [page](../mocks/details/no-data.html) | [dark](../mocks/details/no-data.dark.png), [light](../mocks/details/no-data.light.png) |
| `details/one-permission` | A dApp that holds a single permission: About and the tile of its one provider | [page](../mocks/details/one-permission.html) | [dark](../mocks/details/one-permission.dark.png), [light](../mocks/details/one-permission.light.png) |
| `details/about-needs-newer` | The About tile of a dApp whose build asks for a newer Freedom: the line “Needs spec” | [page](../mocks/details/about-needs-newer.html) | [dark](../mocks/details/about-needs-newer.dark.png), [light](../mocks/details/about-needs-newer.light.png) |
| `details/about-urls-not-opened` | The About tile of a dApp whose manifest gives addresses Freedom does not open: each is text, none a link | [page](../mocks/details/about-urls-not-opened.html) | [dark](../mocks/details/about-urls-not-opened.dark.png), [light](../mocks/details/about-urls-not-opened.light.png) |
| `details/missing` | The details page of a key that is no added dApp’s: “No such dApp” | [page](../mocks/details/missing.html) | [dark](../mocks/details/missing.dark.png), [light](../mocks/details/missing.light.png) |
| `details/activity-empty` | The activity log of a dApp with no visit kept: “No activity yet” | [page](../mocks/details/activity-empty.html) | [dark](../mocks/details/activity-empty.dark.png), [light](../mocks/details/activity-empty.light.png) |
| `details/note-update-waiting` | The note over Permissions while an update waits: the two versions, and where to review it | [page](../mocks/details/note-update-waiting.html) | [dark](../mocks/details/note-update-waiting.dark.png), [light](../mocks/details/note-update-waiting.light.png) |
| `details/note-key-change` | The note over Permissions after the signing key changed | [page](../mocks/details/note-key-change.html) | [dark](../mocks/details/note-key-change.dark.png), [light](../mocks/details/note-key-change.light.png) |
| `details/blocked` | A dApp blocked by a failed update: the note, Permissions and Freedom Agent control greyed and inert, its data still listed | [page](../mocks/details/blocked.html) | [dark](../mocks/details/blocked.dark.png), [light](../mocks/details/blocked.light.png) |
| `details/tile-safe-previous-build` | The Safe tile of a dApp re-added after a key change: the previous build’s safe, set apart | [page](../mocks/details/tile-safe-previous-build.html) | [dark](../mocks/details/tile-safe-previous-build.dark.png), [light](../mocks/details/tile-safe-previous-build.light.png) |
| `details/tile-files-previous-build` | The Files tile of a dApp re-added after a key change: “previous build” and its size | [page](../mocks/details/tile-files-previous-build.html) | [dark](../mocks/details/tile-files-previous-build.dark.png), [light](../mocks/details/tile-files-previous-build.light.png) |
| `details/about-unsigned` | The About tile of an unsigned dApp: the red “unsigned” tag, and no Signed by | [page](../mocks/details/about-unsigned.html) | [dark](../mocks/details/about-unsigned.dark.png), [light](../mocks/details/about-unsigned.light.png) |
| `details/dev` | A dev: dApp: the DEV tag, its key with the port, unsigned; tiles of providers it holds no data under | [page](../mocks/details/dev.html) | [dark](../mocks/details/dev.dark.png), [light](../mocks/details/dev.light.png) |
<!-- /generated:states -->

## 3. Elements

The page as a whole is `dapp-details`. From the top:

1. **Back link** (`dapp-back`): "← All dApps" (`details.back`).
2. **Two columns**, side by side under it.
   - The first (`dapp-tiles`) holds the **tiles**, top to bottom:
     **About** (§3.1), always; then a tile for each provider under which
     the dApp holds a permission or data, in the order of `SPEC.md`
     §12.1, **Safe** (§3.2), **Files** (§3.3), **Swarm** (§3.4) and
     **Radicle** (§3.5); then **Wallet** (§3.6), only while a wallet is
     connected to the dApp.
   - The second holds, top to bottom: the **note** of a waiting notice
     (§3.7), only while one waits; **Permissions** (§3.8); **Activity
     log** (§3.9); **Settings** (§3.10).

A provider under which the dApp holds no permission and no data has no
tile. A permission counts as held while its row of Permissions is
switched on. Data is, under Safe, a key, a previous build's Safe or a
previous identity's values (§3.2); under Files, a file of either mark or
a previous build's file; under Swarm, a feed identity, a feed or a
publish, finished or not; under Radicle, a repository the dApp seeded.
So a provider whose permissions are all switched off keeps its tile,
greyed, only while the dApp has data there. Neither a provider the host
does not have nor a permission the manifest declares and the dApp was
never granted is shown anywhere on the page. No provider of this
revision is experimental; the tile of one that is carries the
"experimental" tag of `SPEC.md` §10.4 and §12.3, which no reference page
holds.

**A tile's head.** Every tile opens with a tag: the tile's name, "About"
(`details.tile.about`), "Safe" (`details.tile.safe`), "Files"
(`details.tile.files`), "Swarm" (`details.tile.swarm`), "Radicle"
(`details.tile.radicle`) or "Wallet" (`details.tile.wallet`). The tags of
Swarm and Radicle carry the provider's icon, which is the file
`registry.json` names and no other (`SPEC.md` §12.2).

**A greyed tile.** A provider's tile is greyed while none of that
provider's permissions is switched on for the dApp: what it shows is
data, and its controls work as they do in any other tile.

**Three forms recur on the tiles.**

- A **copy button** (`dp-copy`) after a long value: a button with no
  words, whose tooltip and accessible name say what it copies.
- A **short value**: a long value drawn as its first 6 and last 4
  characters around "…" (`details.short`), the whole value in its
  tooltip. A value of 11 characters or fewer is drawn whole.
- A **box of lines**: a list in which each line ends with its actions
  between square brackets, a bar between two of them: "[" (`details.term.open`),
  " | " (`details.term.between`), "]" (`details.term.close`). The
  first action of every line is "copy" (`details.term.copy`).

### 3.1 About

The tile `dapp-section-about`. It opens with a head (`dapp-about-head`),
then one line for each fact the dApp's record has.

**The head**, in this order:

1. **The icon**: the dApp's own, or where it has none the first letter
   of its name in upper case ("?" for no name). On its corner a **dot**
   in the colour of the dApp's state away from its tab (`SPEC.md`
   §10.1), with the state's label as its tooltip and accessible name:
   "Connected", "Paused", "Update Freedom", "Error reading this dApp" or
   any other label of that section's table that is true of the dApp. A
   dApp that has no state there (it is open in no tab and no other row
   of the table is true of it) has no dot.
2. **The name**, the page's heading. Its tooltip is the name whole.
3. **The key** (`dapp-key`), with the key whole as its tooltip, then a
   copy button: "Copy the key" (`details.copy.key`).
4. **Tags**, on one line: the version, "v{version}" (`page.version`;
   `dapp-version`), absent when the manifest gives none; then "signed"
   (`details.signed`) or "unsigned" (`details.unsigned`), both
   `dapp-signed`, the second with the tooltip "This dApp is not signed by
   its author." (`details.unsigned.tooltip`; `SPEC.md` §4.6); then, for
   a `dev:` dApp, the **DEV** tag, yellow (`SPEC.md` §10.8).
5. **Pause** (`dapp-pause`), which reads "Resume" while the dApp is
   paused, then **Launch** (`dapp-launch`).

**The lines**, in this order, each present only when the record has the
fact. A label is at the left and its value at the right, except that the
values of Description and Release note are under their labels.

| Label | Value | Present |
|---|---|---|
| "Description" (`details.description`) | the manifest's description (`dapp-description`), as author text (`SPEC.md` §11 N12): its tooltip is "The dApp's own words" | when the manifest gives one |
| "Build" (`details.build`; the line is `dapp-build`) | the recorded root reference as "{scheme}://{start}…{end}" (`details.build.value`): its scheme, then its first 6 and last 4 characters; its tooltip is the reference whole, as the host records it (`ipfs:bafy…`); then a copy button, "Copy the build reference" (`details.copy.build`), which copies the reference as the tooltip has it | when the host has recorded one (a `dev:` dApp has none) |
| "Signed by" (`details.signed-by`; the line is `dapp-signed-by`) | the signing key as a short value; then a copy button, "Copy the signing key" (`details.copy.signed-by`) | on a signed build |
| "Homepage" (`details.homepage`) | the manifest's homepage (`dapp-homepage`), drawn as an author's address (below) | when the manifest gives one |
| "Source" (`details.source`) | the manifest's source (`dapp-source`), drawn as an author's address (below) | when the manifest gives one |
| "Author" (`details.author`; the line is `dapp-author`) | the author's name, a link (`dapp-author-link`) when the manifest gives the author an address the host opens and plain text when it does not. Either way its tooltip is "{url} · the dApp's own words" (`details.author.tooltip`), or "The dApp's own words" alone when the manifest gives no address. Where the manifest gives an address and no name, the address stands in place of the name, drawn as an author's address (below), a link under the same id when the host opens it, with the address whole as its tooltip | when the manifest gives the author a name or an address |
| "Needs spec" (`details.min-spec`; the line is `dapp-min-spec`) | "{version} or newer" (`details.min-spec.value`), the version being the manifest's `minSpecVersion`, then the tag "newer than this Freedom" (`details.min-spec.tag`) | only when the manifest asks for a newer specification than the host has (`SPEC.md` §4.2) |
| "Release note" (`details.release-note`; the line is `dapp-release-note`) | the approved build's release note (`dapp-release-note-text`), as author text with its line breaks kept and the tooltip "The dApp's own words"; under it the note's address, written whole and never cut (`dapp-release-note-url`): a link when the host opens it and plain text when it does not, with the address as its tooltip either way | when the approved build's manifest gives a note (`SPEC.md` §5.3); the address when the note has one |

**An author's address** (the homepage, the source, an author with no
name) is drawn without a leading `https://` or `http://` and without a
closing slash; any other scheme stays, `rad:` among them. When what is
left is longer than 29 characters it is cut to its first 28 and "…"
(`details.link.cut`); a `rad:` source longer than 17 characters is cut
to its first 16 and "…". The address whole is the tooltip. An address
the host opens (`SPEC.md` §4.2) is a link; one it does not open is the
same words as plain text, with the same tooltip, and opens nothing.

### 3.2 Safe

The tile `dapp-section-safe`.

1. **Usage** (`safe-usage`): the size of what the Safe holds
   (`format.size`), then "{count} keys" (`details.safe.keys`; "1 key"
   for one). Its tooltip is "{used} of {limit} · {count} of {max} keys"
   (`details.safe.usage.tooltip`): the limits are `providers/safe.md`'s.
   The figures are shown through a lock too.
2. **Buttons**, on the same line at the right:
   - while the identity is unlocked and the Safe holds a key, **Export**
     (`safe-export`), then **Delete** (`safe-delete-all`), whose tooltip
     and accessible name are "Delete all"
     (`details.safe.delete-all.name`);
   - while the identity is locked, **Unlock** (`safe-unlock`) alone,
     whether or not the Safe holds a key: **Export** and **Delete** are
     both absent through a lock (`providers/safe.md` §9.2);
   - while the identity is unlocked and the Safe holds no key, none.
3. **Damaged line**, present only when the Safe's file cannot be read:
   "This safe is damaged and could not be opened."
   (`details.safe.damaged`).
4. **The box of keys** (`safe-term`), present only while the Safe holds
   a key.
   - While unlocked, one line for each key (`safe-key`), ordered by the
     key's name: the name, with the tooltip "{key} · changed {time}"
     (`details.safe.key.tooltip`), the time written as `format.time`
     gives ("2 Nov 2026 09:30"); the value's kind, `json` or `bytes`
     (`details.safe.kind`); its size; then the actions "copy"
     (`safe-copy`; accessible name "Copy the value of {key}",
     `details.safe.copy.name`) and "delete" (`safe-delete`; accessible
     name "Delete {key}", `details.safe.delete.name`). No value is ever
     drawn. When the keys cannot be read (the damaged line), there is no
     box.
   - While locked, the one line "Unlock to view your Safe."
     (`details.safe.locked`) in place of the keys.
5. **Previous build** (`safe-held`), one row for each Safe a build left
   when the dApp was re-added after a signing-key change (`SPEC.md`
   §5.7), in the order they were set aside: the title "Previous build"
   (`details.safe.held`); under it "{size} · {count} keys · set aside
   {time}" (`details.safe.held.facts`; "1 key" for one), the time
   written as `format.time` gives; at the right **Export**
   (`safe-held-export`), then **Delete** (`safe-held-delete`).
6. **From a previous identity** (`safe-previous`), present only when the
   dApp's Safe holds values another recovery phrase encrypted (`SPEC.md`
   §6.11): the title "From a previous identity"
   (`details.safe.previous`); under it "{size} · unreadable unless that
   recovery phrase is imported again" (`details.safe.previous.facts`),
   the size being all of them together; at the right **Delete**
   (`safe-previous-delete`). It has no Export: nothing can read them.

Rows 5 and 6 are shown whatever the lock's state and whether or not the
Safe itself holds a key (`SPEC.md` §10.7: every narrowing control works
through a lock). The reference pages predate the one way of writing a
time (`SPEC.md` §10): their two times here are as the platform writes
them.

### 3.3 Files

The tile `dapp-section-files`.

1. **Usage** (`files-usage`): the size of the dApp's files of both marks
   together, then "of {size}" (`details.files.of`), the size standing
   in the **allowance field** (`dapp-allowance`): the dApp's storage
   allowance, with two arrows, the upper `dapp-allowance-up` and the
   lower `dapp-allowance-down`. The field's accessible name is "Storage
   allowance" (`details.files.allowance.name`) and its tooltip "Covers
   its files of both marks. Total dApp storage is {size}, set in the
   dApps pane. Lowering it deletes nothing."
   (`details.files.allowance.tooltip`), the size being the pool cap. The
   arrows have no words; their accessible names are in §4.
2. **Meter** (`files-meter`): a bar filled by the share of the allowance
   that is used. Any use at all shows.
3. **Count** (`files-counts`): "{count} files" (`details.files.count`;
   "1 file" for one), the dApp's files of both marks, a link
   (`files-open-explorer`) whose tooltip is where it leads,
   "freedom://files/author/{key}" (`details.files.count.tooltip`), the
   key percent-encoded. After it, only when a build before a signing-key
   change left private files, " · previous build {size}"
   (`details.files.held`): their size, which neither the usage nor the
   count includes.

### 3.4 Swarm

The tile `dapp-section-swarm`. Three lines, each a label at the left and
a value at the right, then a box.

1. "Published" (`details.swarm.published`): a number, a link
   (`swarm-published`) whose tooltip is "freedom://publish"
   (`details.swarm.published.tooltip`). The number is how many of the
   dApp's files carry a publication record of Swarm
   (`providers/files.md` §8.6).
2. "Postage used" (`details.swarm.postage`; the line is `swarm-postage`):
   the size of what the dApp's finished publishes sent, together.
3. "Feed identity" (`details.swarm.identity`; the line is
   `swarm-identity`): the address of the dApp's feed identity as a short
   value, then a copy button, "Copy the feed identity"
   (`details.copy.feed-identity`). Its tooltip is "{address} · {mode}
   ({label})" (`details.swarm.identity.tooltip`): the address whole,
   then how Swarm keeps the identity, when that is known, and after it
   in brackets the label Swarm gives it, when it has one, each in
   Swarm's own words. With no feed identity the value is "-"
   (`details.none`), with no copy button and no tooltip, and so it is,
   while the user's identity is locked, for a feed identity that has no
   feed yet.
4. **The box** (`swarm-term`), present only when it has a line. First a
   line for each feed that has an address (`swarm-feed`): the feed's
   name, with the tooltip "{name} · {reference}"
   (`details.swarm.feed.tooltip`), the reference being the feed's own
   address, its manifest's; the word "feed" (`details.swarm.feed`); then the
   actions "copy" (`swarm-copy`; accessible name "Copy the feed’s
   address", `details.swarm.copy.feed`) and "view" (`swarm-view`). Then
   a line for each of the dApp's finished publishes (`swarm-publish`),
   the newest first: the reference as its first 8 and last 4 characters
   around "…" (`details.swarm.publish`), with the reference whole as its
   tooltip; its size, "-" where the host has none; then "copy"
   (`swarm-copy`; accessible name "Copy the reference",
   `details.swarm.copy.reference`) and "view". The tooltip of every
   "view" is the address it opens, "bzz://{reference}/"
   (`details.swarm.view.tooltip`). A feed with no address yet and a
   publish that failed are not listed.

### 3.5 Radicle

The tile `dapp-section-radicle`.

1. "Seeded" (`details.radicle.seeded`; the line is `radicle-seeded`):
   how many repositories the dApp seeded, "-" (`details.none`) for none.
2. **The box** (`radicle-term`), present only when the dApp seeded a
   repository: one line for each (`radicle-seed`), the repository's id as
   its first 14 and last 4 characters around "…"
   (`details.radicle.seed`), with the id whole as its tooltip; then the
   actions "copy" (`radicle-seed-copy`; accessible name "Copy the
   repository id", `details.radicle.copy.name`) and "unseed"
   (`radicle-seed-unseed`; accessible name "Unseed {rid}",
   `details.radicle.unseed.name`).

### 3.6 Wallet

The tile `dapp-section-wallet`, the last, present only while a wallet is
connected to the dApp (`SPEC.md` §6.14). One line:

1. **The account** (`wallet-account`): the chain's icon, whose
   alternative text is the chain's name (`details.wallet.chain`); the
   account's address as a short value; then a copy button, "Copy the
   account" (`details.copy.account`). The tooltip of the whole is the
   chain's name as the host's list of chains has it, or "chain {id}"
   (`details.wallet.chain.unknown`) for a chain the list does not name;
   the icon is absent where the host has none for the chain. Where the
   connection holds a wallet's number and no address, "Wallet #{number}"
   (`details.wallet.index`) stands in place of the address and there is
   no copy button.
2. **Disconnect** (`wallet-disconnect`), at the right.

### 3.7 The note of a waiting notice

One box over Permissions (`dapp-pending`), present only while a notice
of `SPEC.md` §5 waits on the dApp. It holds one of three sentences and no
control:

| While | Words |
|---|---|
| an update waits (`SPEC.md` §5.3) | "Update waiting: v{from} → v{to}. Review it in the dApps pane on the dApp's tab." (`details.pending.update`), the two versions being the approved build's and the new one's |
| a signing-key change waits (`SPEC.md` §5.7) | "The signing key changed. Re-add or remove the dApp from the dApps pane." (`details.pending.key-change`) |
| the latest build's manifest is missing or invalid (`SPEC.md` §5.6) | "The current build has no valid manifest; calls are blocked until a valid build is approved." (`details.pending.blocked`) |

### 3.8 Permissions

The section `dapp-section-permissions`: the heading "Permissions"
(`details.permissions`), then a list (`dapp-permissions`).

One row (`cap-row-{id}`, the id being the capability's) for each
capability the dApp holds, and for each one the user switched off on this
page that the dApp's recorded manifest still declares, in the order of
`registry.json`. A row, left to right:

| Part | Holds |
|---|---|
| provider | the provider's display name, from `registry.json`, with the provider's icon for Swarm and Radicle (`SPEC.md` §12.2) |
| permission | the capability's consent string, from `registry.json`; after it, on a capability that has an (i) line, the round button "i" (`cap-info`; `details.permission.info`), whose accessible name is "About this permission" (`details.permission.info.name`) |
| Auto-approve | only on a capability eligible for always-allow (in this revision every Swarm and Radicle one): a checkbox with the word "Auto-approve" (`cap-auto`; `details.permission.auto`), ticked while always-allow is set for the capability |
| switch | a switch (`cap-switch`), on while the capability is held; its accessible name is "{permission}: allowed" (`details.permission.switch`), the permission being the consent string |

**The note of a row.** Under a row whose "i" was pressed, the
capability's (i) line (`registry.json`, `info`), a word between
backticks drawn as code. Any number of notes may be open at once, and a
note stays open when its row is switched off or on.

**A row switched off** stays in the list, greyed, for as long as the
recorded manifest declares its capability; its Auto-approve is greyed
and cleared, and switched on again it comes back with Auto-approve
clear (§4).

With no row to show, the list is not drawn and the one line "No
permissions granted" (`details.permissions.none`) stands in its place.

### 3.9 Activity log

The section `dapp-section-activity`: the heading "Activity log"
(`details.activity`) with, at its right, the link "History"
(`dapp-open-log`; `details.activity.history`); then a box
(`dapp-activity`), given to assistive technology as a log.

"History" opens `freedom://dapps/log` in a new tab with the dApp's name
already typed in that page's search field, so the log opens narrowed to
the lines of this dApp ([`log.md`](log.md)). The reference pages predate
this: there the link opens the whole log, with nothing typed.

The box holds the dApp's latest visits since it was last added, the
newest first, one line each (`dapp-visit`), and nothing else: no change,
no session's line, and none of the lines the log keeps of what Freedom
Agent did. How many it lists is the host's (§6); the reference pages
list eight. A visit's line and the lines of its calls are the session
log's, as [`log.md`](log.md) §3.4 describes them (who was using the
dApp, "User" or "Agent", among them), with these differences:

- the line's label is "Visit" (`details.activity.visit`) in place of the
  dApp's name;
- the day comes before the visit's times: "today, ", "yesterday, " or
  the day and month, "2 Nov, " (`log.visit.when`);
- an open visit lists its calls the newest first.

A visit's line is a button (`dlog-row-head`) that opens the visit in
place to its calls and closes it again. An open visit with no call shows
"no actions" (`log.entry.none`). A dApp with no visit kept shows "No
activity yet" (`details.activity.none`) in the box. The page has no
filter, no search and no Clear.

### 3.10 Settings

The section `dapp-section-settings`: the heading "Settings"
(`details.settings`), then three rows, each a title with a line of help
under it at the left and one control at the right.

1. **Freedom Agent** (`dapp-agent-control-row`): "Allow Freedom Agent
   control", with the help "Lets Freedom Agent use this dApp on tabs it
   holds." (both `registry.json`, `custodySettings.control`); at the
   right a switch (`dapp-agent-control`) whose accessible name is the
   title. Under the help, only while the switch is on, two checkboxes
   (`dapp-agent-auto`), each with its words beside it: "Auto-approve
   adding files" (`dapp-agent-auto-add`) and "Auto-approve copying
   files" (`dapp-agent-auto-copy`), the labels of
   `custodySettings.add` and `custodySettings.copy`. On the reference
   pages neither has an (i); a host MAY show each setting's (i) line
   here too (`SPEC.md` §9.2, `providers/files.md` §9.7).
2. **Export** (`dapp-export-row`): "Export this dApp’s data"
   (`details.export.title`), with the help "Its Safe and its files,
   private and shared, in one folder." (`details.export.help`); at the
   right **Export** (`dapp-export`).
3. **Remove** (`dapp-section-remove`): "Remove this dApp"
   (`details.remove.title`), with the help "Deletes its permissions and
   data. Its log entries stay." (`details.remove.help`); at the right
   **Remove** (`dapp-remove`).

### 3.11 In place of the page

When the key in the address is no added dApp's, the back link stays and
the one line "No such dApp" (`dapp-missing`; `details.missing`) stands in
place of the two columns.

Before the first unlock of a session, and while no identity exists, the
page shows the screen `freedom://dapps` shows then and nothing else, not
the back link either (`SPEC.md` §10.7): "Locked" with **Unlock**
(`dapps-page-unlock-btn`), or "Identity needed" with **Create identity**
(`dapps-page-identity-btn`). [`launcher.md`](launcher.md) §3.3 describes
both. Once the identity is unlocked or created the page shows the dApp
its address names.

## 4. Controls

"Unlock" says whether the control first asks for the identity to be
unlocked when it is locked, and with what reason under the unlock
prompt's heading ([`prompts.md`](prompts.md) §3.6); before the first
unlock of a session none of them is on screen (§3.11). When the user
dismisses that prompt nothing is changed, nothing is written to the log
and the page is drawn again as the host holds it. "Log" names the
session log's line by its id in the catalogue; a line is written only
when the thing was done. Every control that changes something redraws
the page.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `dapp-back` | ← All dApps | Shows `freedom://dapps` in this tab | no | none | nothing | |
| `dp-copy` | no words; tooltip and accessible name "Copy the key", "Copy the build reference", "Copy the signing key", "Copy the feed identity" or "Copy the account" | Puts the whole value on the clipboard, never the short form, and shows a check in place of its drawing for a short time. When the clipboard refuses, nothing is said | no | none | nothing | each is absent with the value it follows |
| `dapp-pause` | Pause (`details.pause`); Resume (`details.resume`) while the dApp is paused | Pause: pauses the dApp as a whole (`SPEC.md` §6.9): its calls fail until it is resumed, the wallet's connection to it is ended, and nothing is deleted. Resume: resumes it | Resume: yes, "Resume the dApp" (`unlock.reason.resume-dapp`). Pause: no | none | "Paused {dapp}" (`log.line.dapp-paused`); "Resumed {dapp}" (`log.line.dapp-resumed`) | greyed, whichever it reads, while the dApp is blocked (§5) |
| `dapp-launch` | Launch (`details.launch`) | Opens the dApp in a new tab, at the address the host holds for its key and never one a page supplies (`SPEC.md` §10.4) | no | none | nothing itself; the new tab starts a visit | greyed while the dApp is blocked |
| `dapp-homepage` | the manifest's homepage, as §3.1 draws an author's address | Opens the homepage in a new tab. Nothing is fetched from it before the click | no | none | nothing | absent when the manifest gives no homepage; plain text and no control when the host does not open the address |
| `dapp-source` | the manifest's source, as §3.1 draws an author's address | Opens the source in a new tab; a `rad:` source opens the host's page for the repository (`providers/radicle.md` §9.2) | no | none | nothing | absent when the manifest gives no source; plain text and no control when the host does not open the address |
| `dapp-author-link` | the author's name, or the author's address where the manifest gives no name | Opens the author's address in a new tab | no | none | nothing | present only when the manifest gives the author an address the host opens; the name is plain text otherwise |
| `dapp-release-note-url` | the release note's address, whole | Opens the address in a new tab | no | none | nothing | absent for a note with no address; plain text and no control when the host does not open the address |
| `safe-unlock` | Unlock (`details.safe.unlock`) | Asks the window for the unlock prompt. Once unlocked the tile lists the Safe's keys | it is the unlock, with the reason "Open a safe" (`unlock.reason.open-safe`) | none | "Identity unlocked" (`log.line.session.unlocked`), once the identity is unlocked | present only while the identity is locked |
| `safe-export` | Export (`details.safe.export`) | Writes the Safe's values, decrypted, to a folder the user chooses in the platform's picker, titled "Export a safe to a folder" (`picker.safe`), in the format of `providers/safe.md` §8.6. Nothing on the page changes. When the picker is dismissed nothing is written | yes, "Export a safe" (`unlock.reason.export-safe`); the button is on screen only while unlocked, so the prompt comes only when the lock falls between | none | "{owner} safe exported" (`log.line.data-exported.safe`) | absent while the identity is locked, and while the Safe holds no key |
| `safe-delete-all` | Delete (`details.safe.delete-all`); tooltip and accessible name "Delete all" | Deletes every key of the dApp's Safe and its values; the box of keys goes | no | the platform's confirm (below) | "{owner} safe emptied" (`log.line.safe-deleted.all`) | absent while the identity is locked (`providers/safe.md` §9.2), and while the Safe holds no key |
| `safe-copy` | copy; accessible name "Copy the value of {key}" | Has the host put that key's value on the clipboard: the value never comes to the page. A JSON value goes as JSON text, a JSON string as its own text, bytes as base64. The word then reads "copied" (`details.term.copied`) for a short time. When the key went meanwhile the tile is drawn again and nothing is said | yes, "Copy a safe value" (`unlock.reason.copy-safe-value`) | none | "Value copied from {owner} safe ({size})" (`log.line.safe-copied`): the value's size and never its key | absent while the identity is locked: the keys are not listed |
| `safe-delete` | delete (`details.safe.delete`); accessible name "Delete {key}" | Deletes that key and its value; its line goes | no | the platform's confirm (below) | "Value deleted from {owner} safe" (`log.line.safe-deleted.value`) | absent while the identity is locked |
| `safe-held-export` | Export (`details.safe.held.export`) | Writes the Safe a previous build left, decrypted, to a folder the user chooses in the platform's picker (`picker.safe`), in the same format. Nothing on the page changes | yes, "Export a safe" (`unlock.reason.export-safe`) | none | "{owner} previous-build safe exported" (`log.line.data-exported.held-safe`) | present only in a Previous build row (§3.2) |
| `safe-held-delete` | Delete (`details.safe.held.delete`) | Deletes the Safe a previous build left; its row goes | no | the platform's confirm (below) | "{owner} previous-build safe deleted" (`log.line.safe-deleted.previous-build`) | present only in a Previous build row |
| `safe-previous-delete` | Delete (`details.safe.previous.delete`) | Deletes what the dApp's Safe holds that another recovery phrase encrypted; the row goes | no | the platform's confirm (below) | "{owner} previous-identity safe deleted" (`log.line.safe-deleted.previous-identity`) | present only in the row From a previous identity (§3.2) |
| `dapp-allowance-up` | an arrow up; accessible name "Raise the allowance to {size}" (`details.files.allowance.up`), the size being the figure it would set | Sets the dApp's storage allowance to the next larger of 1 GB, 2 GB, 4 GB and 8 GB (`providers/files.md` §8.8), never above the pool cap. From a figure that is none of the four it goes to the nearest larger one | yes, "Raise the storage allowance" (`unlock.reason.raise-allowance`) | none | "Storage allowance set {from} → {to} for {dapp}" (`log.line.allowance-changed`) | greyed when none of the four is larger and within the pool cap; its accessible name is then "Raise the allowance" (`details.files.allowance.up.none`) |
| `dapp-allowance-down` | an arrow down; accessible name "Lower the allowance to {size}" (`details.files.allowance.down`) | Sets the allowance to the next smaller of those figures. Nothing is deleted: a dApp over its allowance cannot write until it is under again | no | none | the same line | greyed when none of the four is smaller, as at 1 GB; its accessible name is then "Lower the allowance" (`details.files.allowance.down.none`) |
| `files-open-explorer` | "{count} files" | Opens `freedom://files` in a new tab with this dApp chosen as the author in its Filter ([`files.md`](files.md) §5) | no | none | nothing | |
| `swarm-published` | the number after "Published" | Opens the host's publish page, `freedom://publish`, in a new tab | no | none | nothing | |
| `swarm-copy` | copy; accessible name "Copy the feed’s address" on a feed, "Copy the reference" on a publish | Puts the reference on the clipboard, whole: for a feed, the feed's own address (its manifest's reference). The word then reads "copied" for a short time. When the clipboard refuses, nothing is said | no | none | nothing | |
| `swarm-view` | view (`details.swarm.view`); it is given to assistive technology as a link | Opens `bzz://{reference}/` in a new tab: the feed's address, which shows what the feed points at now, or what was published | no | none | nothing | |
| `radicle-seed-copy` | copy; accessible name "Copy the repository id" | Puts the repository's id, whole, on the clipboard. The word then reads "copied" for a short time | no | none | nothing | |
| `radicle-seed-unseed` | unseed (`details.radicle.unseed`); accessible name "Unseed {rid}" | Has the Radicle node stop seeding the repository, at once, whether or not the dApp is paused or a notice waits on it. Its line goes when the node did; when the node did not, the line stays and nothing is said | no | none | "Unseeded {repository} ({provider}) for {dapp}" (`log.line.provider-control.unseed`), only when the node did | |
| `wallet-disconnect` | Disconnect (`details.wallet.disconnect`) | Ends the wallet's connection to the dApp, as the wallet's own disconnect does (`SPEC.md` §6.14); the Wallet tile goes | no | none | "Disconnected the wallet from {dapp}" (`log.line.wallet-disconnected`) | absent with its tile |
| `cap-info` | i; accessible name "About this permission" | Shows the permission's note under its row, or hides it (§3.8). It says to assistive technology whether the note is open | no | none | nothing | absent on a capability with no (i) line; inert while the dApp is blocked |
| `cap-auto` | Auto-approve (a checkbox) | Ticked, sets always-allow for the capability: its calls run without their prompt (`SPEC.md` §6.2, §10.10). Cleared, each asks again | ticking: yes, "Turn on Auto-approve" (`unlock.reason.auto-approve`). Clearing: no | none | "Auto-approve turned on for {permission} in {dapp}" (`log.line.always-allow.on`); "Auto-approve turned off for {permission} in {dapp}" (`log.line.always-allow.off`) | absent on a capability not eligible for always-allow; greyed while the permission is switched off; inert while the dApp is blocked |
| `cap-switch` | a switch; accessible name "{permission}: allowed" | Off: revokes the capability (`SPEC.md` §6.10). The dApp's subscriptions under it end, a shipped provider's own record of it is withdrawn as that provider's disconnect does, and no data is deleted. The row stays (§3.8). Switching "Store files on this device" off also clears the two checkboxes under Allow Freedom Agent control (`SPEC.md` §9.2). On: grants the capability again with no consent sheet, at the scope it had and never wider than the recorded manifest declares, with always-allow off | on: yes, "Turn on a permission" (`unlock.reason.permission`). Off: no | none | off: "Revoked {permissions} from {dapp}" (`log.line.capability-revoked`). On: "Granted {permissions} to {dapp}" (`log.line.capability-granted`); "Resumed {permission} in {dapp}" (`log.line.capability-resumed`) in place of it for a capability that was held and only paused (`SPEC.md` §6.9), which nothing on the reference pages does: they pause no single permission | a row that is off is greyed and cannot be switched on while a notice waits on the dApp (§3.7); every switch is inert while the dApp is blocked |
| `dlog-row-head` | a visit's line ([`log.md`](log.md) §3.4.1) | Opens the visit in place to its calls, or closes it. It says to assistive technology whether the visit is open | no | none | nothing | |
| `dapp-open-log` | History | Opens `freedom://dapps/log` in a new tab with the dApp's name already typed in that page's search field, so the log opens narrowed to the lines of this dApp; no filter is set there, and the user clears the search to see the whole log. The reference pages predate this: there it opens the whole log, with nothing typed | no | none | nothing | |
| `dapp-agent-control` | a switch; accessible name "Allow Freedom Agent control" | Off: on a tab Freedom Agent holds, every call of this dApp that would raise a prompt is refused at once and no prompt is drawn (`SPEC.md` §9.2); the two checkboxes under the row go and both are cleared. On: such calls prompt again | on: yes, with the setting's own label, "Allow Freedom Agent control", as the reason. Off: no | none | "Freedom Agent control turned on for {dapp}" (`log.line.agent-control.on`); "Freedom Agent control turned off for {dapp}" (`log.line.agent-control.off`), and before it a line for each checkbox that was ticked, saying it was turned off (`log.line.agent-auto-approve`) | inert, with its row greyed, while the dApp is blocked |
| `dapp-agent-auto-add` | Auto-approve adding files (a checkbox) | Ticked, files this dApp adds (`files_write`, `files_writeJson`) on a tab Freedom Agent holds are written without their prompt (`SPEC.md` §9.2). Cleared, each asks again | ticking: yes, "Turn on Auto-approve" (`unlock.reason.auto-approve`). Clearing: no | none | "Auto-approve adding files under Freedom Agent turned on for {dapp}" (`log.line.agent-auto-approve`), "off" in place of "on" when cleared | absent while Allow Freedom Agent control is off; greyed and clear while the dApp's "Store files on this device" is not switched on, a dApp that was never granted it included; inert while the dApp is blocked |
| `dapp-agent-auto-copy` | Auto-approve copying files (a checkbox) | Ticked, copies of shared files this dApp makes (`files_copy`) on a tab Freedom Agent holds are written without their prompt. Cleared, each asks again | as the one above | none | the same line with "copying" in place of "adding" | as the one above |
| `dapp-export` | Export (`details.export`) | Writes what the dApp holds, decrypted, to a folder the user chooses in the platform's picker, titled "Export dApp data to a folder" (`picker.dapp`): its Safe, its files private and shared, and the Safe and the files of a previous build (`SPEC.md` §8.4). What a previous identity left cannot be read and is not exported. How the folder is named and laid out is the host's. Nothing on the page changes, and when the picker is dismissed nothing is written | yes, "Export dApp data" (`unlock.reason.export-dapp`), only when the dApp's Safe or a previous build's Safe holds anything; no for a dApp with files alone | none | "Exported the data of {dapp}" (`log.line.data-exported.dapp`) | |
| `dapp-remove` | Remove (`details.remove`) | Asks the window for the Remove dApp sheet, which the dApps pane draws ([`sheets.md`](sheets.md), [`pane.md`](pane.md)). The page stays as it is while the sheet waits. On **Remove** there the page shows `freedom://dapps`; on **Cancel** nothing changes | no | the Remove dApp sheet | nothing itself; the sheet's **Remove** writes the line | |

**The confirms.** Four controls of the page ask first, each in the
platform's own confirm with these words; declined, nothing is deleted.
The reference pages predate the first of them: there one press deletes a
key.

| Control | Words |
|---|---|
| `safe-delete` | "Delete {key}? This cannot be undone." (`details.safe.delete.confirm`) |
| `safe-delete-all` | "Delete everything {name} keeps in its safe? This cannot be undone." (`details.safe.delete-all.confirm`), the name being the dApp's |
| `safe-held-delete` | "Delete the safe of the previous build? This cannot be undone." (`details.safe.held.confirm`) |
| `safe-previous-delete` | "Delete what a previous identity left of this safe? This cannot be undone." (`details.safe.previous.confirm`) |

Nothing else on the page asks: "unseed", **Disconnect**, **Pause**,
lowering the allowance and switching a permission or Allow Freedom
Agent control off act at once. **Remove** asks in its sheet. The page
raises no alert of its own: a control whose action the host could not
carry out leaves the page as the host holds it.

## 5. By state

- **No identity; before the first unlock.** The screens of §3.11 stand
  in place of the page. The reference pages hold them under
  `freedom://dapps` (`launcher/locked`, `launcher/identity-needed`).
- **No such dApp.** The back link and "No such dApp" (§3.11). A page
  whose dApp is removed elsewhere while it is open comes to this.
- **Just added, nothing stored.** The tiles of the providers the dApp
  holds a permission under, each without data: Safe reads "0 B" and "0
  keys" with no button and no box; Files reads "0 B", an empty meter
  and "0 files"; Swarm reads "0", "0 B" and "-" with no box; Radicle
  reads "-" with no box. The activity log has one open visit, "0 calls,"
  with "no actions" under it.
- **A single permission.** About, the tile of the one provider it is
  under, Permissions with one row, the activity log and Settings: no
  tile of a provider the dApp holds neither a permission nor data
  under. On the reference page the permission is "Read Freedom Files",
  so the two checkboxes under Allow Freedom Agent control are greyed
  and clear: the dApp does not hold "Store files on this device".
- **Unsigned.** The tag of About reads "unsigned" and there is no
  Signed by; the rest of the page is as for a signed build.
- **Paused.** The dot is the state's (`SPEC.md` §10.1: yellow,
  "Paused"), the first button reads "Resume", and the Wallet tile is
  gone, since pausing ended the connection. Everything else is as it
  was: the permissions keep their switches.
- **Permissions switched off.** Each such row is greyed with its switch
  off and its Auto-approve greyed and clear; the tile of a provider with
  no permission left on is greyed (§3). When "Store files on this
  device" is off, the two checkboxes under Allow Freedom Agent control
  are greyed and clear.
- **A permission's (i) open.** Its line stands under the row until the
  (i) is pressed again; any number may be open at once (§3.8).
- **Allow Freedom Agent control on.** The two checkboxes stand under its
  help, each ticked or clear as the user left it.
- **Allow Freedom Agent control off.** The two checkboxes under it are
  absent.
- **Visits open.** Each open visit lists its calls under its line, the
  newest first; any number may be open at once (§3.9).
- **No visit kept.** The box holds "No activity yet" alone.
- **Locked after the first unlock.** The page is as it was, except the
  Safe tile: **Unlock** in place of **Export** and **Delete**, whether
  or not the Safe holds a key, and "Unlock to view your Safe." in place
  of the keys, or no box when the Safe holds no key. The rows Previous
  build and From a previous identity keep their buttons (`SPEC.md`
  §10.7). The controls that §4 marks ask for the unlock when pressed;
  the others work.
- **An update waits.** The first sentence of §3.7 is over Permissions. A
  row that is off cannot be switched on; everything else works. The dot
  is orange, "Update waiting", unless an earlier row of `SPEC.md`
  §10.1's table is true of the dApp.
- **A signing-key change waits.** The second sentence of §3.7 is over
  Permissions, and the dot is red, "Signing key changed" (`SPEC.md`
  §10.1). The host has withdrawn every grant (`SPEC.md` §5.7), so
  Permissions holds only rows the user had switched off, which cannot be
  switched on, or "No permissions granted"; the tiles of the providers
  the dApp holds data under stay, greyed. Only the note of this state is
  on a reference page.
- **Blocked** (the latest build's manifest is missing or invalid,
  `SPEC.md` §5.6). The third sentence of §3.7 is over Permissions.
  **Pause** (or **Resume**) and **Launch** are greyed; the Permissions
  list and the row of Allow Freedom Agent control, its two checkboxes
  included, are greyed as a whole and inert. The dot is red, "Error
  reading this dApp". The tiles and their controls, the activity log,
  **Export** and **Remove** work as ever.
- **A previous build's data held.** The Safe tile has its Previous build
  row and the Files tile its " · previous build {size}" (§3.2, §3.3). A
  dApp just re-added holds nothing else: its own figures are zero.
- **A previous identity's values held.** The Safe tile has its row From
  a previous identity.
- **A `dev:` dApp.** The **DEV** tag is the last of the head's tags; the
  key carries the port; the build is unsigned, so the tag reads
  "unsigned" and there is no Signed by; there is no Build line. Its
  figures are the development realm's (`SPEC.md` §10.8).
- **A build that needs a newer specification.** The line "Needs spec" is
  in About and the dot is red, "Update Freedom". Nothing is greyed.
- **Addresses the host does not open.** Each is plain text with the
  address as its tooltip (§3.1).
- **Just after a copy.** A copy button shows a check; a line's "copy"
  reads "copied". No reference page holds this: it lasts a moment.

No reference page holds these either: the damaged line of the Safe
tile; a Wallet tile with a wallet's number in place of the address, or
with a chain the host's list does not name; a Feed identity with no
address to show; an arrow of the allowance greyed at its upper end; "No
permissions granted"; a visit of a tab Freedom Agent held, and visits
folded into one line ([`log.md`](log.md)); a dApp with no icon or no
version; a tile with the "experimental" tag (§3); the rows Previous
build and From a previous identity while the identity is locked; the
log that "History" opens, narrowed to the dApp; and the confirms of §4,
which the platform draws.

## 6. The host's own

Beyond `README.md`'s general list: where the two columns stand and how
wide each is; whether Auto-approve stands beside a permission or under
it; the drawing of a tile, of its tag and of a box of lines; how a long
value is shown whole, where the host has something better than a
tooltip; how a tile and a row are greyed; how long a check or "copied"
stays; how the allowance field is drawn, so long as it steps through the
figures of §4 and names each step; how an exported folder is named and
laid out; the height of the activity log's box and how many of the
latest visits it lists; whether a permission's line is behind an (i) or
set out under the row (`SPEC.md` §10.10); which tab the page opens in
when it is reached from another surface, and whether a page of the
host's that a link here opens takes a new tab or the tab that already
shows it; and how the address carries the key, within `SPEC.md` §10.4.

The reference pages also draw these, which bind no host: glyphs before
the tags of About, Safe, Files and Wallet and before the names of Safe
and Files in Permissions; glyphs on Pause, Resume, Launch, Unlock,
Export, Disconnect, Remove and the tile's Delete, and an arrow after
every link that opens a new tab; two sheets on a copy button; the tags'
names and the three headings in capitals; "signed" in green, "unsigned"
in red, "newer than this Freedom" in amber, Delete, Disconnect and
Remove in red; keys, references, addresses and the lines of a box in a
monospace face, a dot before each line of a box, and its actions
underlined; an author's words in italics between quotation marks with a
rule at their left, and the author's name in italics; an info glyph in
the note of a waiting notice and in a permission's note; the icon as
tall as the four rows beside it; a check and "copied" that stay 1.2
seconds. One string of the catalogue is the reference implementation's
guard and no host need show it: "freedomAPI is unavailable on this
page." (`page.no-api`), drawn when the page's script runs outside
Freedom.

## 7. Words

<!-- generated:strings details; do not edit, run tools/check-surfaces.py . --write -->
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
| `author-words` | The dApp's own words | tooltip | the tooltip of text the dApp’s author wrote: its name in the banner and in a sheet’s header, its description, the reason under a permission, a release note. |
| `tag.dev` | DEV | text | the tag after the name of a dev: dApp (banner, list row, a sheet’s header), and on the header of Developer settings while the development realm is on; among the tags under the key on a tile of freedom://dapps and under the name on a details page; after the name of a file or a folder on freedom://files |
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `format.time` | {day} {month} {year} {hours}:{minutes} | text, tooltip | a date and time, on every surface and in every tooltip: the day, the month’s first three letters, the year and the 24-hour clock (“2 Nov 2026 09:30”), the same on every computer whatever the system’s language. Where the day is plain from the place the time stands alone (“09:33”, `log.row.time`); a line of another day than its session’s has the day and month before the time (“2 Nov, 09:33”); a date alone is the day and month, with the year once it is another year’s (“2 Nov”, `files.added`) |
| `format.monogram` | {letter} | text | in place of the icon of a dApp that has none: the first letter of its name in upper case, “?” for no name |
| `format.count` | {count} | text | a count as digits (the first figure of Summary) |
| `page.version` | v{version} | text | the tag under a tile’s key, and the first tag under the key on the details page: the version the manifest gives; no tag when it gives none |
| `page.no-api` | freedomAPI is unavailable on this page. | text | the reference implementation’s own guard: the whole page, when its script runs where Freedom’s page API is missing (the file opened outside Freedom). No host need show it |
| `details.back` | ← All dApps | text | the link over the page |
| `details.missing` | No such dApp | text | in place of the page, when the key in the address is no added dApp’s |
| `details.tile.about` | About | text | the tag that heads the first tile, always there. A provider’s tile is greyed while none of its permissions is switched on |
| `details.tile.safe` | Safe | text | the tag that heads the tile of a dApp that holds something under Safe. A provider’s tile is greyed while none of its permissions is switched on |
| `details.tile.files` | Files | text | the tag that heads the tile of a dApp that holds something under Files. A provider’s tile is greyed while none of its permissions is switched on |
| `details.tile.swarm` | Swarm | text | the tag that heads the tile of a dApp that holds something under Swarm. A provider’s tile is greyed while none of its permissions is switched on |
| `details.tile.radicle` | Radicle | text | the tag that heads the tile of a dApp that holds something under Radicle. A provider’s tile is greyed while none of its permissions is switched on |
| `details.tile.wallet` | Wallet | text | the tag that heads the last tile, only while a wallet is connected to the dApp. A provider’s tile is greyed while none of its permissions is switched on |
| `details.signed` | signed | text | the tag after the version, in green, when the build is signed by its author |
| `details.unsigned` | unsigned | text | that tag, in red, when it is not |
| `details.unsigned.tooltip` | This dApp is not signed by its author. | tooltip | the tooltip of the unsigned tag |
| `details.copy.key` | Copy the key | tooltip, accessible name | tooltip and accessible name of the button after the key, at the head of About; for 1.2 seconds after a click the button shows a check in place of its icon |
| `details.copy.build` | Copy the build reference | tooltip, accessible name | tooltip and accessible name of the button after Build; for 1.2 seconds after a click the button shows a check in place of its icon |
| `details.copy.signed-by` | Copy the signing key | tooltip, accessible name | tooltip and accessible name of the button after Signed by; for 1.2 seconds after a click the button shows a check in place of its icon |
| `details.copy.feed-identity` | Copy the feed identity | tooltip, accessible name | tooltip and accessible name of the button after Feed identity on the Swarm tile, when the dApp has one; for 1.2 seconds after a click the button shows a check in place of its icon |
| `details.copy.account` | Copy the account | tooltip, accessible name | tooltip and accessible name of the button after the account on the Wallet tile; for 1.2 seconds after a click the button shows a check in place of its icon |
| `details.pause` | Pause | text | the first button of About, while the dApp is not paused; greyed while the dApp is blocked |
| `details.resume` | Resume | text | that button, while the dApp is paused |
| `details.launch` | Launch | text | the second button of About; greyed while the dApp is blocked |
| `details.description` | Description | text | the label of the manifest’s description, when it gives one |
| `details.build` | Build | text | the label of the build’s reference |
| `details.build.value` | {scheme}://{start}…{end} | text | the build’s reference: its scheme, then its first 6 and last 4 characters; whole in the tooltip (as `scheme:reference`) |
| `details.signed-by` | Signed by | text | the label of the author’s signing key, on a signed build |
| `details.short` | {start}…{end} | text | a long value cut short: its first 6 and last 4 characters (the signing key, the wallet’s account, the feed identity), whole in the tooltip |
| `details.homepage` | Homepage | text | the label of the manifest’s homepage |
| `details.source` | Source | text | the label of the manifest’s source |
| `details.link.cut` | {start}… | text | a homepage, a source or an author’s address that, without a leading `http://` or `https://` and a closing slash, is longer than 29 characters (a `rad:` source: 17): its first 28 (16) and “…”, the whole address in the tooltip. An address Freedom does not open (SPEC §4.2: any scheme but https, bzz, ipfs, ipns, web3, rad, and http for a dev: dApp) is the same words as plain text, with the address as its tooltip, and no link |
| `details.author` | Author | text | the label of the manifest’s author |
| `details.author.tooltip` | {url} · the dApp's own words | tooltip | the tooltip of the author’s name, when the manifest gives the author an address (“The dApp’s own words” alone when it gives none) |
| `details.min-spec` | Needs spec | text | the label of a line of About, only when the manifest asks for a newer specification than this Freedom has |
| `details.min-spec.value` | {version} or newer | text | the value of Needs spec |
| `details.min-spec.tag` | newer than this Freedom | text | the tag after that value |
| `details.release-note` | Release note | text | the label of the approved build’s release note, when its manifest gives one (signed or not); the note’s address, when it gives one, is a link under the note, written whole (plain text, and no link, when Freedom does not open it, SPEC §4.2) |
| `details.safe.keys` | {count} keys | text | after the Safe’s size at the head of its tile (“1 key” for one) |
| `details.safe.usage.tooltip` | {used} of {limit} · {count} of {max} keys | tooltip | the tooltip of that figure: the Safe’s size of its limit, and its keys of theirs |
| `details.safe.unlock` | Unlock | text | the button of the Safe tile while the identity is locked, in place of Export, Delete and the keys |
| `details.safe.export` | Export | text | the first button of the Safe tile, while unlocked and the Safe holds a key |
| `details.safe.delete-all` | Delete | text | the button after it, in red |
| `details.safe.delete-all.name` | Delete all | tooltip, accessible name | tooltip and accessible name of that button |
| `details.safe.delete-all.confirm` | Delete everything {name} keeps in its safe? This cannot be undone. | confirm | the system’s confirm box after a click on that button |
| `details.safe.damaged` | This safe is damaged and could not be opened. | text | a line of the Safe tile, when the Safe’s file cannot be read |
| `details.safe.locked` | Unlock to view your Safe. | text | in the box of keys while the identity is locked and the Safe holds a key |
| `details.safe.key.tooltip` | {key} · changed {time} | tooltip | the tooltip of a key’s name: the name whole, and when its value last changed, written as `format.time` gives (“2 Nov 2026 09:30”) |
| `details.safe.kind` | {kind} | text | the second column of a key’s line: what its value is, `json` or `bytes` |
| `details.term.open` | [ | text | before the actions that end a line of a tile’s box |
| `details.term.between` | \| | text | between two of those actions |
| `details.term.close` | ] | text | after them |
| `details.term.copy` | copy | text | the first action of a line: of a Safe key, of a feed or a publish on the Swarm tile, of a repository on the Radicle tile |
| `details.term.copied` | copied | text | in place of “copy” for 1.2 seconds after the value was put on the clipboard |
| `details.safe.copy.name` | Copy the value of {key} | accessible name | the accessible name of a key’s copy |
| `details.safe.delete` | delete | text | the second action of a key’s line |
| `details.safe.delete.name` | Delete {key} | accessible name | the accessible name of a key’s delete |
| `details.safe.delete.confirm` | Delete {key}? This cannot be undone. | confirm | the system’s confirm box after a click on a key’s delete |
| `details.safe.held` | Previous build | text | the title of a row under the Safe’s keys: the Safe a build left when the dApp was re-added after a signing-key change |
| `details.safe.held.facts` | {size} · {count} keys · set aside {time} | text | under that title (“1 key” for one); the time written as `format.time` gives (“2 Nov 2026 09:30”) |
| `details.safe.held.export` | Export | text | the first button of that row |
| `details.safe.held.delete` | Delete | text | the second button of that row, in red |
| `details.safe.held.confirm` | Delete the safe of the previous build? This cannot be undone. | confirm | the system’s confirm box after a click on that Delete |
| `details.safe.previous` | From a previous identity | text | the title of a row under the Safe’s keys: what the dApp’s Safe holds that another recovery phrase encrypted |
| `details.safe.previous.facts` | {size} · unreadable unless that recovery phrase is imported again | text | under that title |
| `details.safe.previous.delete` | Delete | text | the button of that row, in red |
| `details.safe.previous.confirm` | Delete what a previous identity left of this safe? This cannot be undone. | confirm | the system’s confirm box after a click on that Delete |
| `details.files.of` | of {size} | text | after the size of the dApp’s files at the head of the Files tile: its storage allowance, in a field with two arrows |
| `details.files.allowance.name` | Storage allowance | accessible name | the accessible name of that field |
| `details.files.allowance.tooltip` | Covers its files of both marks. Total dApp storage is {size}, set in the dApps pane. Lowering it deletes nothing. | tooltip | the tooltip of that field |
| `details.files.allowance.up` | Raise the allowance to {size} | accessible name | the accessible name of the upper arrow: the next larger of 1, 2, 4 and 8 GB, never above Total dApp storage |
| `details.files.allowance.up.none` | Raise the allowance | accessible name | that name when there is no larger figure (the arrow is greyed) |
| `details.files.allowance.down` | Lower the allowance to {size} | accessible name | the accessible name of the lower arrow: the next smaller of those figures |
| `details.files.allowance.down.none` | Lower the allowance | accessible name | that name when there is no smaller figure (the arrow is greyed) |
| `details.files.count` | {count} files | text | under the meter: the dApp’s files of both marks, a link to freedom://files filtered to them (“1 file” for one) |
| `details.files.count.tooltip` | freedom://files/author/{key} | tooltip | the tooltip of that link: where it goes, the key percent-encoded |
| `details.files.held` | · previous build {size} | text | after that link, when a build before a signing-key change left private files |
| `details.swarm.published` | Published | text | the label of the first line of the Swarm tile: how many of the dApp’s files carry a Swarm publication record, a link to freedom://publish |
| `details.swarm.published.tooltip` | freedom://publish | tooltip | the tooltip of that figure |
| `details.swarm.postage` | Postage used | text | the label of the second line: the size of what the dApp published |
| `details.swarm.identity` | Feed identity | text | the label of the third line |
| `details.none` | - | text | a value there is none of: Feed identity with no identity (or with one that has no feed yet, while the vault is locked), Seeded with no repository, the size of a publish whose size is unknown |
| `details.swarm.identity.tooltip` | {address} · {mode} ({label}) | tooltip | the tooltip of the feed identity: the address whole, then how the identity is kept and, in brackets, its label, each when known |
| `details.swarm.feed` | feed | text | after a feed’s name, on its line of the Swarm tile’s box (a feed is listed once it points at something) |
| `details.swarm.feed.tooltip` | {name} · {reference} | tooltip | the tooltip of a feed’s name: the name, and the feed’s own address (its manifest reference) |
| `details.swarm.publish` | {start}…{end} | text | a publish, on its line of the Swarm tile’s box: the first 8 and last 4 characters of its reference, whole in the tooltip; its size after it |
| `details.swarm.copy.feed` | Copy the feed’s address | accessible name | the accessible name of a feed’s copy |
| `details.swarm.copy.reference` | Copy the reference | accessible name | the accessible name of a publish’s copy |
| `details.swarm.view` | view | text | the second action of a feed’s or a publish’s line |
| `details.swarm.view.tooltip` | bzz://{reference}/ | tooltip | the tooltip of view: the address it opens in a new tab |
| `details.radicle.seeded` | Seeded | text | the label of the first line of the Radicle tile: how many repositories the dApp seeded |
| `details.radicle.seed` | {start}…{end} | text | a repository the dApp seeded, on its line of the Radicle tile’s box: the first 14 and last 4 characters of its id, whole in the tooltip |
| `details.radicle.copy.name` | Copy the repository id | accessible name | the accessible name of a repository’s copy |
| `details.radicle.unseed` | unseed | text | the second action of a repository’s line |
| `details.radicle.unseed.name` | Unseed {rid} | accessible name | the accessible name of unseed |
| `details.wallet.chain` | {chain} | tooltip, alternative text | the tooltip of the account, and the alternative text of the icon before it: the chain’s name as Freedom’s list of chains has it |
| `details.wallet.chain.unknown` | chain {id} | tooltip | that tooltip for a chain the list does not name |
| `details.wallet.index` | Wallet #{number} | text | in place of the account, when the connection holds a wallet’s number and no address |
| `details.wallet.disconnect` | Disconnect | text | the button of the Wallet tile, in red |
| `details.permissions` | Permissions | text | the heading of the first list at the right |
| `details.permissions.none` | No permissions granted | text | in place of the list whenever it has no row: a dApp that was granted no permission, or one whose grants a signing-key change withdrew |
| `details.permission.auto` | Auto-approve | accessible name, text | the checkbox of a permission that can be auto-approved, and its accessible name; greyed while the permission is off |
| `details.permission.switch` | {permission}: allowed | accessible name | the accessible name of a permission’s switch: the permission’s consent string, then “: allowed” |
| `details.permission.info` | i | text | the round button after a permission that has a note |
| `details.permission.info.name` | About this permission | accessible name | the accessible name of that button |
| `details.activity` | Activity log | text | the heading of the second list at the right |
| `details.activity.history` | History | text | the link at the right of that heading |
| `details.activity.visit` | Visit | text | the label of every line of the activity log, in place of the dApp’s name |
| `details.activity.none` | No activity yet | text | in the box, for a dApp with no visit kept |
| `details.pending.update` | Update waiting: v{from} → v{to}. Review it in the dApps pane on the dApp's tab. | text | the note over Permissions while an update waits |
| `details.pending.key-change` | The signing key changed. Re-add or remove the dApp from the dApps pane. | text | that note while Signing key changed waits |
| `details.pending.blocked` | The current build has no valid manifest; calls are blocked until a valid build is approved. | text | that note while the latest build’s manifest is missing or invalid; Pause, Launch, the Permissions list and Agent control are then greyed |
| `details.settings` | Settings | text | the heading of the third list at the right |
| `details.export.title` | Export this dApp’s data | text | the second row of Settings |
| `details.export.help` | Its Safe and its files, private and shared, in one folder. | text | under it |
| `details.export` | Export | text | the button of that row |
| `details.remove.title` | Remove this dApp | text | the last row of Settings |
| `details.remove.help` | Deletes its permissions and data. Its log entries stay. | text | under it |
| `details.remove` | Remove | text | the button of that row, in red |
| `log.line.visit` | {count} calls, | text | a line of the log: a visit of a dApp, labelled with its name: how many calls it made (“1 call,”); visits folded into one line start “{count} more visits, ”. The line opens to its calls |
| `log.time.tooltip` | {time} | tooltip | the tooltip of a time: of a line’s, of “new session”’s date, of a line of what Freedom Agent did: written as `format.time` gives (“2 Nov 2026 09:30”) |
| `log.session.none.filter` | nothing matches | text | under a session’s line, when a filter leaves it none (not drawn on freedom://dapps/log, where a session with no match is left out) |
| `log.row.time` | {hours}:{minutes} | text | the first column of a line: when, by the 24-hour clock |
| `log.row.user` | User | text | the second column of a line the user’s action made, and of a dApp’s visit made while the user used it |
| `log.row.closed` | ▸ | text | before the label of a line that opens (a visit, a conversation of Freedom Agent, a tab it held), while closed |
| `log.row.open` | ▾ | text | that mark while the line is open |
| `log.row.colon` | : | text | after the label |
| `log.visit.when` | {start} to {end} | text | after a visit’s calls, muted: its start, then “ to now” while it is open, “ to {time}” once it ended, nothing when the visit was cut short with no end of its own (one that ended in the minute it started reads “09:30 to 09:30”). On the details page the day comes first: “today, ”, “yesterday, ” or “2 Nov, ” |
| `log.entry.none` | no actions | text | under an open line that has no entry |
| `log.entry.tooltip` | {provider} · {time} | tooltip | the tooltip of a call’s line: its provider’s id and when it was made, written as `format.time` gives (“2 Nov 2026 09:30”); “ to {time}” after it when calls were folded into the line |
| `log.entry.method` | {method} | text | the first word of a call’s line: the method’s name as the dApp called it (`files_write`) |
| `log.entry.count` | ×{count} | text | after the first word, when the entry stands for more than one call |
| `log.entry.fact.mark.shared` | shared | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a file call: the file’s mark |
| `log.entry.fact.mark.private` | private | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a file call: the file’s mark |
| `log.entry.fact.overwritten` | overwritten | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a write that replaced a file |
| `log.entry.fact.created` | created | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a write that made a new file |
| `log.entry.fact.was` | was {name} | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a rename (`files_rename`): the name before |
| `log.entry.fact.from` | from {author}/{name} | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a copy of another dApp’s shared file: its source |
| `log.entry.fact.publication` | {provider} {reference} | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a publication recorded: the provider’s id and the reference |
| `log.entry.fact.any-type` | any type | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a read of a file that has no type |
| `log.entry.fact.files` | {count} files | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: how many distinct files a visit read from a shared folder, or how many `swarm_publishFiles` sent (“1 file”) |
| `log.entry.fact.authors` | {count} authors | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: reads of other authors’ shared files: of how many authors (“1 author”) |
| `log.entry.fact.no-type` | no type named | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a pick or a listing with an empty list of types |
| `log.entry.fact.issue` | issue {id} | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a Radicle call on an issue |
| `log.entry.fact.now` | now {state} | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a Radicle call that changed an issue’s state |
| `log.entry.fact.value` | value {value} | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a wallet call that sends value |
| `log.entry.fact.auto` | auto-approved | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: how the call was answered: under Auto-approve |
| `log.entry.fact.prompt` | you approved | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: how the call was answered: the user approved its prompt |
| `log.entry.fact.wallet` | wallet approval | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: how the call was answered: by the wallet’s own approval |
| `log.entry.outcome.refused` | refused | text | the end of an entry’s line, in red: the user refused the call’s prompt |
| `log.entry.outcome.refused.custody` | refused (Agent tab) | text | the end of an entry’s line, in red: the user refused it on a tab Freedom Agent held, or it was refused there unasked because Freedom Agent’s control of the dApp is off |
| `log.entry.outcome.limited` | stopped by a limit: {reason} | text | the end of an entry’s line, in red: a limit stopped the call: the reason and the code, with a comma, each when known (“stopped by a limit” alone otherwise) |
| `log.entry.outcome.failed` | failed: {reason} | text | the end of an entry’s line, in red: the call failed: the reason and the code (“failed” alone otherwise) |
| `picker.dapp` | Export dApp data to a folder | picker title | the title of the system’s own box after Export in the Settings of a details page |
| `picker.safe` | Export a safe to a folder | picker title | the title of the system’s own box after Export on the Safe tile, and Export of a previous build’s Safe |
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
| `agent-setting.control.label` | Allow Freedom Agent control | text, accessible name | the dApp’s details page, Settings; also the line under “Unlock your identity” on the unlock prompt, when the switch is turned on while the identity is locked |
| `agent-setting.control.help` | Lets Freedom Agent use this dApp on tabs it holds. | text | the dApp’s details page, Settings |
| `agent-setting.add.label` | Auto-approve adding files | accessible name, text | the dApp’s details page, Settings |
| `agent-setting.copy.label` | Auto-approve copying files | accessible name, text | the dApp’s details page, Settings |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached details; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
| `details/confirmations` | What the page asks before it deletes (“Delete {name}? This cannot be undone.”, with a second sentence for a shared file and a third for one the Swarm node holds a copy of; “Delete {name} of the previous build? …”; “Delete {name}? This removes it from your Swarm node. …” for a Swarm entry; “Delete {name}? This unseeds the repository on this node.”) and what it says when something is refused or fails (a publish in a private window, a file gone, a file the Swarm node did not give, a clipboard that takes no file, an address or an id that could not be copied, an entry still on the Swarm node, a repository still seeded, a file of the development realm, the files Add could not take). | Dialogs of the system, outside the page. Their words are in strings.json; the run reads and checks the confirmations it raises. |
<!-- /generated:unreached -->
