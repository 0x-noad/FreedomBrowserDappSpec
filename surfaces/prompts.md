# The prompts

How to read this: [`README.md`](README.md).

## 1. What it is

What the dApps pane shows when one call of a dApp, or one control, has to
wait for the user. There are four prompts and one step:

- the **per-call prompt**, for one use of a `per-call` permission by an
  added dApp (a Swarm publish, feed write, signature or message; a
  Radicle seed, unseed or signed write);
- the **custody prompt**, for a write, or the first Safe read of a
  document, on a tab Freedom Agent holds;
- the **storage prompt**, for a file write or copy over the dApp's
  storage allowance that a higher allowance would let through;
- the **unlock prompt**, for a call or a control that needs the identity
  unlocked;
- the **create identity step**: a dApp's request made while no identity
  exists, which waits on the pane's create identity screen.

A prompt is a sheet of the dApps pane and, as every sheet does, covers
the whole sidebar, its tab bar included: nothing of the pane shows around
it, neither its banner nor its lists. What lies under a prompt, and
shows again when it goes, is [`pane.md`](pane.md)'s (its §3.10). A
prompt for a call is bound to the tab whose page raised it, and so is an
unlock prompt a call raised. An unlock prompt a control raised is the
window's: it stays whichever tab is in front. No control opens the
first three: a call of the page does. When the call comes from the tab
in front, the sidebar opens on the dApps pane with the prompt over it
(`SPEC.md` §10.2); the tab is then in the state **Action required**
(`SPEC.md` §10.1). A prompt hidden with **Back** (`dapp-sheet-back`) is
brought back by the label in the address bar (`dapp-indicator`) and by
**Show** in the pane's banner (`dapps-banner-go`). The unlock prompt is
raised by a call, by a control that needs the identity unlocked (§3.6
lists them), and by **Unlock** on the pane's unlock screen
(`dapps-unlock-screen-btn`).

Ruled by `SPEC.md` §10.10 (prompts for a call), §6.2 (tiers and
always-allow), §9.2 (custody), §6.11 (the vault and the unlock prompt),
§6.4 (a request with no identity), §6.7 (one sheet per window), §10.2
(where a prompt is shown), §10.7 (the screens the prompts are drawn
over), §7.11 (how long a call waits) and §6.12 (the session log); by
`providers/swarm.md` §9.6, `providers/radicle.md` §9.5,
`providers/safe.md` §9.6, and `providers/files.md` §9.7 and §8.8; and by
`registry.json`, whose `promptStrings`, `prompts` and `custodySettings`
hold the words, with the `autoApproveInfo` of each capability. Those say
why; this says what is on each prompt.

The three prompts for a call open with the one header of `SPEC.md`
§10.10, which every sheet of the pane has. The header and its copy
button (`dapp-sheet-copy`) are described in [`sheets.md`](sheets.md)
§3.1; an (i) button and the control that dismisses a standing note
(`dapps-note-dismiss`) in its §3.2; the pane's unlock screen and create
identity screen in [`pane.md`](pane.md) §3.3, and its banner in §3.4.
This description gives each prompt's own words for the header and
everything under it.

## 2. States

<!-- generated:states prompts; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `prompt-per-call/swarm-publish-file` | Confirm publish: a file with a name | [page](../mocks/prompt-per-call/swarm-publish-file.html) | [dark](../mocks/prompt-per-call/swarm-publish-file.dark.png), [light](../mocks/prompt-per-call/swarm-publish-file.light.png) |
| `prompt-per-call/swarm-publish-file-info` | Confirm publish with the Action’s (i) open | [page](../mocks/prompt-per-call/swarm-publish-file-info.html) | [dark](../mocks/prompt-per-call/swarm-publish-file-info.dark.png), [light](../mocks/prompt-per-call/swarm-publish-file-info.light.png) |
| `prompt-per-call/swarm-publish-file-auto-info` | Confirm publish with the Auto-approve (i) open | [page](../mocks/prompt-per-call/swarm-publish-file-auto-info.html) | [dark](../mocks/prompt-per-call/swarm-publish-file-auto-info.dark.png), [light](../mocks/prompt-per-call/swarm-publish-file-auto-info.light.png) |
| `prompt-per-call/swarm-publish-file-auto-on` | Confirm publish with Auto-approve switched on before Allow | [page](../mocks/prompt-per-call/swarm-publish-file-auto-on.html) | [dark](../mocks/prompt-per-call/swarm-publish-file-auto-on.dark.png), [light](../mocks/prompt-per-call/swarm-publish-file-auto-on.light.png) |
| `prompt-per-call/swarm-publish-data` | Confirm publish: data with no name | [page](../mocks/prompt-per-call/swarm-publish-data.html) | [dark](../mocks/prompt-per-call/swarm-publish-data.dark.png), [light](../mocks/prompt-per-call/swarm-publish-data.light.png) |
| `prompt-per-call/swarm-publish-data-no-type` | Confirm publish: data with no name and no type (“unknown”) | [page](../mocks/prompt-per-call/swarm-publish-data-no-type.html) | [dark](../mocks/prompt-per-call/swarm-publish-data-no-type.dark.png), [light](../mocks/prompt-per-call/swarm-publish-data-no-type.light.png) |
| `prompt-per-call/swarm-publish-files` | Confirm publish: several files (the first three paths, then how many more) | [page](../mocks/prompt-per-call/swarm-publish-files.html) | [dark](../mocks/prompt-per-call/swarm-publish-files.dark.png), [light](../mocks/prompt-per-call/swarm-publish-files.light.png) |
| `prompt-per-call/swarm-publish-chunk` | Confirm publish: a chunk | [page](../mocks/prompt-per-call/swarm-publish-chunk.html) | [dark](../mocks/prompt-per-call/swarm-publish-chunk.dark.png), [light](../mocks/prompt-per-call/swarm-publish-chunk.light.png) |
| `prompt-per-call/swarm-feed-create` | Confirm feed: create a Feed | [page](../mocks/prompt-per-call/swarm-feed-create.html) | [dark](../mocks/prompt-per-call/swarm-feed-create.dark.png), [light](../mocks/prompt-per-call/swarm-feed-create.light.png) |
| `prompt-per-call/swarm-feed-update` | Confirm feed: update a Feed; the reference, a long identifier, cut short with a copy button | [page](../mocks/prompt-per-call/swarm-feed-update.html) | [dark](../mocks/prompt-per-call/swarm-feed-update.dark.png), [light](../mocks/prompt-per-call/swarm-feed-update.light.png) |
| `prompt-per-call/swarm-feed-entry` | Confirm feed: write a Feed entry | [page](../mocks/prompt-per-call/swarm-feed-entry.html) | [dark](../mocks/prompt-per-call/swarm-feed-entry.dark.png), [light](../mocks/prompt-per-call/swarm-feed-entry.light.png) |
| `prompt-per-call/swarm-sign-chunk` | Confirm signing: sign a chunk | [page](../mocks/prompt-per-call/swarm-sign-chunk.html) | [dark](../mocks/prompt-per-call/swarm-sign-chunk.dark.png), [light](../mocks/prompt-per-call/swarm-sign-chunk.light.png) |
| `prompt-per-call/swarm-signing-identity` | Confirm signing: read the signing identity (no facts) | [page](../mocks/prompt-per-call/swarm-signing-identity.html) | [dark](../mocks/prompt-per-call/swarm-signing-identity.dark.png), [light](../mocks/prompt-per-call/swarm-signing-identity.light.png) |
| `prompt-per-call/swarm-send-private` | Confirm message: send a private message | [page](../mocks/prompt-per-call/swarm-send-private.html) | [dark](../mocks/prompt-per-call/swarm-send-private.dark.png), [light](../mocks/prompt-per-call/swarm-send-private.light.png) |
| `prompt-per-call/swarm-broadcast` | Confirm message: broadcast a message | [page](../mocks/prompt-per-call/swarm-broadcast.html) | [dark](../mocks/prompt-per-call/swarm-broadcast.dark.png), [light](../mocks/prompt-per-call/swarm-broadcast.light.png) |
| `prompt-per-call/swarm-publish-file-agent` | Confirm publish on a tab Freedom Agent holds: “*with Freedom Agent in control”, no Auto-approve row | [page](../mocks/prompt-per-call/swarm-publish-file-agent.html) | [dark](../mocks/prompt-per-call/swarm-publish-file-agent.dark.png), [light](../mocks/prompt-per-call/swarm-publish-file-agent.light.png) |
| `prompt-per-call/radicle-seed` | Confirm seeding | [page](../mocks/prompt-per-call/radicle-seed.html) | [dark](../mocks/prompt-per-call/radicle-seed.dark.png), [light](../mocks/prompt-per-call/radicle-seed.light.png) |
| `prompt-per-call/radicle-unseed` | Confirm unseeding a repository this dApp seeded | [page](../mocks/prompt-per-call/radicle-unseed.html) | [dark](../mocks/prompt-per-call/radicle-unseed.dark.png), [light](../mocks/prompt-per-call/radicle-unseed.light.png) |
| `prompt-per-call/radicle-unseed-by-hand` | Confirm unseeding a repository the user seeded by hand: no Auto-approve row | [page](../mocks/prompt-per-call/radicle-unseed-by-hand.html) | [dark](../mocks/prompt-per-call/radicle-unseed-by-hand.dark.png), [light](../mocks/prompt-per-call/radicle-unseed-by-hand.light.png) |
| `prompt-per-call/radicle-unseed-by-hand-info` | The hand-seeded unseed with the Action’s (i) open: why it always asks | [page](../mocks/prompt-per-call/radicle-unseed-by-hand-info.html) | [dark](../mocks/prompt-per-call/radicle-unseed-by-hand-info.dark.png), [light](../mocks/prompt-per-call/radicle-unseed-by-hand-info.light.png) |
| `prompt-per-call/radicle-issue-open` | Confirm issue: open an issue, its description as the content block | [page](../mocks/prompt-per-call/radicle-issue-open.html) | [dark](../mocks/prompt-per-call/radicle-issue-open.dark.png), [light](../mocks/prompt-per-call/radicle-issue-open.light.png) |
| `prompt-per-call/radicle-issue-open-cut` | Confirm issue with a description longer than the prompt shows: cut, with its caption | [page](../mocks/prompt-per-call/radicle-issue-open-cut.html) | [dark](../mocks/prompt-per-call/radicle-issue-open-cut.dark.png), [light](../mocks/prompt-per-call/radicle-issue-open-cut.light.png) |
| `prompt-per-call/radicle-issue-open-cut-whole` | Confirm issue with a description longer than the prompt shows: cut, with its caption (the whole sheet, on a window 900 px tall) | [page](../mocks/prompt-per-call/radicle-issue-open-cut-whole.html) | [dark](../mocks/prompt-per-call/radicle-issue-open-cut-whole.dark.png), [light](../mocks/prompt-per-call/radicle-issue-open-cut-whole.light.png) |
| `prompt-per-call/radicle-issue-comment` | Confirm comment on an issue, in reply to a comment; long identifiers cut short | [page](../mocks/prompt-per-call/radicle-issue-comment.html) | [dark](../mocks/prompt-per-call/radicle-issue-comment.dark.png), [light](../mocks/prompt-per-call/radicle-issue-comment.light.png) |
| `prompt-per-call/radicle-issue-state` | Confirm change: change an issue’s state | [page](../mocks/prompt-per-call/radicle-issue-state.html) | [dark](../mocks/prompt-per-call/radicle-issue-state.dark.png), [light](../mocks/prompt-per-call/radicle-issue-state.light.png) |
| `prompt-per-call/radicle-patch-comment` | Confirm comment on a patch, naming the revision | [page](../mocks/prompt-per-call/radicle-patch-comment.html) | [dark](../mocks/prompt-per-call/radicle-patch-comment.dark.png), [light](../mocks/prompt-per-call/radicle-patch-comment.light.png) |
| `prompt-per-call/radicle-write-other` | Confirm write: a signed write with no entry of its own, its parameters as the content block | [page](../mocks/prompt-per-call/radicle-write-other.html) | [dark](../mocks/prompt-per-call/radicle-write-other.dark.png), [light](../mocks/prompt-per-call/radicle-write-other.light.png) |
| `prompt-custody/safe-write` | Safe write: the action and the size, never the key or the value | [page](../mocks/prompt-custody/safe-write.html) | [dark](../mocks/prompt-custody/safe-write.dark.png), [light](../mocks/prompt-custody/safe-write.light.png) |
| `prompt-custody/safe-write-info` | Safe write with the Action’s (i) open | [page](../mocks/prompt-custody/safe-write-info.html) | [dark](../mocks/prompt-custody/safe-write-info.dark.png), [light](../mocks/prompt-custody/safe-write-info.light.png) |
| `prompt-custody/safe-delete` | Safe delete | [page](../mocks/prompt-custody/safe-delete.html) | [dark](../mocks/prompt-custody/safe-delete.dark.png), [light](../mocks/prompt-custody/safe-delete.light.png) |
| `prompt-custody/safe-read` | Safe read: the first read of a document, with its two warnings | [page](../mocks/prompt-custody/safe-read.html) | [dark](../mocks/prompt-custody/safe-read.dark.png), [light](../mocks/prompt-custody/safe-read.light.png) |
| `prompt-custody/file-write` | Write a file: a new text file, its content shown, the Auto-approve row | [page](../mocks/prompt-custody/file-write.html) | [dark](../mocks/prompt-custody/file-write.dark.png), [light](../mocks/prompt-custody/file-write.light.png) |
| `prompt-custody/file-write-auto-info` | Write a file with the Auto-approve (i) open | [page](../mocks/prompt-custody/file-write-auto-info.html) | [dark](../mocks/prompt-custody/file-write-auto-info.dark.png), [light](../mocks/prompt-custody/file-write-auto-info.light.png) |
| `prompt-custody/file-write-auto-info-whole` | Write a file with the Auto-approve (i) open (the whole sheet, on a window 900 px tall) | [page](../mocks/prompt-custody/file-write-auto-info-whole.html) | [dark](../mocks/prompt-custody/file-write-auto-info-whole.dark.png), [light](../mocks/prompt-custody/file-write-auto-info-whole.light.png) |
| `prompt-custody/file-write-auto-on` | Write a file with Auto-approve switched on before Allow | [page](../mocks/prompt-custody/file-write-auto-on.html) | [dark](../mocks/prompt-custody/file-write-auto-on.dark.png), [light](../mocks/prompt-custody/file-write-auto-on.light.png) |
| `prompt-custody/file-write-replaces` | Write a file over one it already has: the Replaces row, and the new visibility’s mark alone | [page](../mocks/prompt-custody/file-write-replaces.html) | [dark](../mocks/prompt-custody/file-write-replaces.dark.png), [light](../mocks/prompt-custody/file-write-replaces.light.png) |
| `prompt-custody/file-write-cut` | Write a file whose text is longer than the prompt shows: the first 2,000 characters and the caption | [page](../mocks/prompt-custody/file-write-cut.html) | [dark](../mocks/prompt-custody/file-write-cut.dark.png), [light](../mocks/prompt-custody/file-write-cut.light.png) |
| `prompt-custody/file-write-cut-whole` | Write a file whose text is longer than the prompt shows: the first 2,000 characters and the caption (the whole sheet, on a window 1,000 px tall) | [page](../mocks/prompt-custody/file-write-cut-whole.html) | [dark](../mocks/prompt-custody/file-write-cut-whole.dark.png), [light](../mocks/prompt-custody/file-write-cut-whole.light.png) |
| `prompt-custody/file-write-cut-bytes` | Write a long text file handed over as bytes: the caption has no total | [page](../mocks/prompt-custody/file-write-cut-bytes.html) | [dark](../mocks/prompt-custody/file-write-cut-bytes.dark.png), [light](../mocks/prompt-custody/file-write-cut-bytes.light.png) |
| `prompt-custody/file-write-cut-bytes-whole` | Write a long text file handed over as bytes: the caption has no total (the whole sheet, on a window 1,000 px tall) | [page](../mocks/prompt-custody/file-write-cut-bytes-whole.html) | [dark](../mocks/prompt-custody/file-write-cut-bytes-whole.dark.png), [light](../mocks/prompt-custody/file-write-cut-bytes-whole.light.png) |
| `prompt-custody/file-write-binary` | Write a file that is not text: its type and size, no content | [page](../mocks/prompt-custody/file-write-binary.html) | [dark](../mocks/prompt-custody/file-write-binary.dark.png), [light](../mocks/prompt-custody/file-write-binary.light.png) |
| `prompt-custody/file-write-json` | Write a file: JSON written with writeJson | [page](../mocks/prompt-custody/file-write-json.html) | [dark](../mocks/prompt-custody/file-write-json.dark.png), [light](../mocks/prompt-custody/file-write-json.light.png) |
| `prompt-custody/file-delete` | Delete a file | [page](../mocks/prompt-custody/file-delete.html) | [dark](../mocks/prompt-custody/file-delete.dark.png), [light](../mocks/prompt-custody/file-delete.light.png) |
| `prompt-custody/file-rename` | Rename a file | [page](../mocks/prompt-custody/file-rename.html) | [dark](../mocks/prompt-custody/file-rename.dark.png), [light](../mocks/prompt-custody/file-rename.light.png) |
| `prompt-custody/file-copy` | Copy a file: one of its own, to a new name, the Auto-approve row | [page](../mocks/prompt-custody/file-copy.html) | [dark](../mocks/prompt-custody/file-copy.dark.png), [light](../mocks/prompt-custody/file-copy.light.png) |
| `prompt-custody/file-copy-replaces` | Copy a file over one it already has: the Replaces row | [page](../mocks/prompt-custody/file-copy-replaces.html) | [dark](../mocks/prompt-custody/file-copy-replaces.dark.png), [light](../mocks/prompt-custody/file-copy-replaces.light.png) |
| `prompt-custody/file-visibility` | Change visibility: shared → private, with its standing note | [page](../mocks/prompt-custody/file-visibility.html) | [dark](../mocks/prompt-custody/file-visibility.dark.png), [light](../mocks/prompt-custody/file-visibility.light.png) |
| `prompt-custody/file-publication` | Record a publication on a file | [page](../mocks/prompt-custody/file-publication.html) | [dark](../mocks/prompt-custody/file-publication.dark.png), [light](../mocks/prompt-custody/file-publication.light.png) |
| `prompt-storage/several` | More storage: the current allowance (1 GB) first, then the figures to pick, the cap (8 GB) the last; the slider rests on the smallest that lets the write through | [page](../mocks/prompt-storage/several.html) | [dark](../mocks/prompt-storage/several.dark.png), [light](../mocks/prompt-storage/several.light.png) |
| `prompt-storage/at-current` | More storage with the slider moved back to the current allowance: Allow is disabled | [page](../mocks/prompt-storage/at-current.html) | [dark](../mocks/prompt-storage/at-current.dark.png), [light](../mocks/prompt-storage/at-current.light.png) |
| `prompt-storage/info-open` | More storage with the heading’s (i) open, the slider on 4 GB | [page](../mocks/prompt-storage/info-open.html) | [dark](../mocks/prompt-storage/info-open.dark.png), [light](../mocks/prompt-storage/info-open.light.png) |
| `prompt-storage/cap-16` | More storage with Total dApp storage at 16 GB: one more figure, the cap the last | [page](../mocks/prompt-storage/cap-16.html) | [dark](../mocks/prompt-storage/cap-16.dark.png), [light](../mocks/prompt-storage/cap-16.light.png) |
| `prompt-storage/one` | More storage with one figure to pick, which is the cap | [page](../mocks/prompt-storage/one.html) | [dark](../mocks/prompt-storage/one.dark.png), [light](../mocks/prompt-storage/one.light.png) |
| `unlock/for-call` | Unlock for a dApp’s call, password only: the dApp’s icon and “for <key>” | [page](../mocks/unlock/for-call.html) | [dark](../mocks/unlock/for-call.dark.png), [light](../mocks/unlock/for-call.light.png) |
| `unlock/for-call-error` | Unlock with its error line under the field, after a wrong password | [page](../mocks/unlock/for-call-error.html) | [dark](../mocks/unlock/for-call-error.dark.png), [light](../mocks/unlock/for-call-error.light.png) |
| `unlock/for-call-touch-id` | Unlock for a dApp’s call where Touch ID is set up: its button, “or”, the password | [page](../mocks/unlock/for-call-touch-id.html) | [dark](../mocks/unlock/for-call-touch-id.dark.png), [light](../mocks/unlock/for-call-touch-id.light.png) |
| `unlock/for-pane-touch-id` | Unlock raised by the unlock screen’s button, with Touch ID: a lock, no line under the title | [page](../mocks/unlock/for-pane-touch-id.html) | [dark](../mocks/unlock/for-pane-touch-id.dark.png), [light](../mocks/unlock/for-pane-touch-id.light.png) |
| `unlock/for-control` | Unlock for one of the pane’s controls: a lock and what the unlock is for | [page](../mocks/unlock/for-control.html) | [dark](../mocks/unlock/for-control.dark.png), [light](../mocks/unlock/for-control.light.png) |
| `unlock/for-add` | Unlock after Add on a consent sheet: named for the dApp being added | [page](../mocks/unlock/for-add.html) | [dark](../mocks/unlock/for-add.dark.png), [light](../mocks/unlock/for-add.light.png) |
| `unlock/create-identity-step` | The create identity step: a dApp’s request with no identity opens the pane on its create identity screen and waits | [page](../mocks/unlock/create-identity-step.html) | [dark](../mocks/unlock/create-identity-step.dark.png), [light](../mocks/unlock/create-identity-step.light.png) |
<!-- /generated:states -->

## 3. Elements

### 3.1 A prompt for a call

The per-call prompt, the custody prompt and the storage prompt are one
layout, filled in for the method called. From the top:

1. **Title bar.** **Back** (`dapp-sheet-back`), then the prompt's
   **title**.
2. **Header**, as [`sheets.md`](sheets.md) §3.1 describes it: the
   dApp's icon, name, key and tags. Under it the prompt's **line**
   (`dapp-sheet-sub`), followed by "…": "wants to publish…".
3. **The table**, a label and a value to each row, in this order:
   1. **Provider** (`prompt.shared.provider`): the provider's name,
      "Safe", "Files", "Swarm" or "Radicle", after the provider's icon
      for Swarm and Radicle (`SPEC.md` §12.2).
   2. **Action** (`prompt.shared.action`): the action's words and,
      where the action has an (i) line, an (i) button after them. On a
      tab Freedom Agent holds the row also carries, under the action's
      words: "*with Freedom Agent in control"
      (`prompt.shared.agentLine`, `dapp-agent-line`). The (i) line is
      shown inside the row, under all of that, once the button is
      clicked.
   3. **The call's facts**: the rows the tables of §3.2 and §3.3 name
      for the method, in that order. A row is drawn only when the call
      has that value.
   4. **Auto-approve** (`prompt.shared.autoApprove`), on the prompts
      that offer it, the table's last row (`dapp-percall-auto-row` on a
      per-call prompt, `dapp-custody-auto-row` on a custody prompt):
      after the label an (i) button, as the value a switch that is off.
      The (i) line is shown inside the row, under the label and the
      switch.
4. **Content block**, on the prompts that have one: its heading, then
   the text the call carries, from its start, as plain text with its
   line breaks, never as markup (`dapp-percall-content`,
   `dapp-custody-content`). Text shown cut is followed by a caption
   (`dapp-percall-content-cut`, `dapp-custody-content-cut`): "First
   {shown} of {total} characters." (`prompt.shared.cut`), or "First
   {shown} characters." (`prompt.shared.cutUnknownTotal`) where the
   whole length is not known. Both figures have a comma between
   thousands: "First 2,000 of 4,608 characters.". §3.2 and §3.3 say
   when a prompt that has a block shows none.
5. **A standing note or a warning**, on the two custody prompts that
   have one (§3.3).
6. **Buttons**: **Reject** (`dapp-sheet-reject`) at the left, **Allow**
   (`dapp-sheet-approve`) at the right.

The table of a per-call prompt is `dapp-percall-facts`; of a custody
write, `dapp-custody-write`; of the Safe read prompt,
`dapp-custody-read`; of the storage prompt, `dapp-storage-facts`. An
(i) button is as [`sheets.md`](sheets.md) §3.2 describes it: its letter
is "i" (`info.glyph`), its accessible name says what it opens (§4), and
it tells assistive technology whether its line is shown.

A size is written as `format.size` says for a prompt: "48 KB", "1.5 KB",
"300 B".

### 3.2 The per-call prompts

One row for each prompt. The strings of a row are in the catalogue under
the prefix given, as `.title`, `.line`, `.action`, `.info` (the Action's
(i) line), `.row.*` (the fact labels) and `.content` (the content
block's heading). "Auto-approve" names the catalogue entry of the line
that row's (i) shows; every per-call prompt offers the row, with the two
exceptions under the table. The provider is Swarm for the `swarm_`
methods and Radicle for the `radicle_` ones.

| Method | Title | Line | Action | Fact rows, in order | Content block | Catalogue prefix | Auto-approve |
|---|---|---|---|---|---|---|---|
| `swarm_publishData`, the call gives a `name` | Confirm publish | wants to publish | Publish a file | Name, Type, Size | none | `prompt.per-call.swarm.publishData` | `capability.swarm:publish.autoApproveInfo` |
| `swarm_publishData`, no `name` | Confirm publish | wants to publish | Publish data | Type, Size | none | `prompt.per-call.swarm.publishData.11` | `capability.swarm:publish.autoApproveInfo` |
| `swarm_publishFiles` | Confirm publish | wants to publish | Publish files | Files, Paths, Index, Size | none | `prompt.per-call.swarm.publishFiles` | `capability.swarm:publish.autoApproveInfo` |
| `swarm_publishChunk` | Confirm publish | wants to publish | Publish a chunk | Type, Size | none | `prompt.per-call.swarm.publishChunk` | `capability.swarm:publish.autoApproveInfo` |
| `swarm_createFeed` | Confirm feed | wants to create a Feed | Create a Feed | Feed | none | `prompt.per-call.swarm.createFeed` | `capability.swarm:feeds.autoApproveInfo` |
| `swarm_updateFeed` | Confirm feed | wants to update a Feed | Update a Feed | Feed, Reference | none | `prompt.per-call.swarm.updateFeed` | `capability.swarm:feeds.autoApproveInfo` |
| `swarm_writeFeedEntry` | Confirm feed | wants to write to a Feed | Write a Feed entry | Feed, Index, Size | none | `prompt.per-call.swarm.writeFeedEntry` | `capability.swarm:feeds.autoApproveInfo` |
| `swarm_writeSingleOwnerChunk` | Confirm signing | wants to sign a chunk | Sign a chunk | Identifier, Size | none | `prompt.per-call.swarm.writeSingleOwnerChunk` | `capability.swarm:signing.autoApproveInfo` |
| `swarm_getSigningIdentity` | Confirm signing | wants to read its signing identity | Read the signing identity | none | none | `prompt.per-call.swarm.getSigningIdentity` | `capability.swarm:signing.autoApproveInfo` |
| `swarm_sendPss` | Confirm message | wants to send a message | Send a private message | Topic, Recipient, Targets, Size | none | `prompt.per-call.swarm.sendPss` | `capability.swarm:messaging.autoApproveInfo` |
| `swarm_sendGsoc` | Confirm message | wants to send a message | Broadcast a message | Topic, Size | none | `prompt.per-call.swarm.sendGsoc` | `capability.swarm:messaging.autoApproveInfo` |
| `radicle_seed` | Confirm seeding | wants to seed a repository | Seed a repository | Repository | none | `prompt.per-call.radicle.seed` | `capability.radicle:node.autoApproveInfo` |
| `radicle_unseed` | Confirm unseeding | wants to unseed a repository | Unseed a repository | Repository | none | `prompt.per-call.radicle.unseed` | `capability.radicle:node.autoApproveInfo`; none for a repository the dApp did not seed |
| `radicle_createIssue` | Confirm issue | wants to open an issue as you | Open an issue | Repository, Title, Labels | Description | `prompt.per-call.radicle.createIssue` | `capability.radicle:signing.autoApproveInfo` |
| `radicle_commentIssue` | Confirm comment | wants to comment as you | Comment on an issue | Repository, Issue, In reply to | Comment | `prompt.per-call.radicle.commentIssue` | `capability.radicle:signing.autoApproveInfo` |
| `radicle_editIssueState` | Confirm change | wants to change an issue as you | Change an issue's state | Repository, Issue, New state | none | `prompt.per-call.radicle.editIssueState` | `capability.radicle:signing.autoApproveInfo` |
| `radicle_commentPatch` | Confirm comment | wants to comment as you | Comment on a patch | Repository, Patch, Revision | Comment | `prompt.per-call.radicle.commentPatch` | `capability.radicle:signing.autoApproveInfo` |
| a Radicle signed write the registry has no entry for | Confirm write | wants to write as you | the method's name, as the dApp called it | Repository | Parameters | `prompt.per-call.radicle:signing.other` | `capability.radicle:signing.autoApproveInfo` |

Every Action but the last row's has an (i) line. The Auto-approve row is
absent from all of them on a tab Freedom Agent holds, and from the
prompt for unseeding a repository the dApp did not seed, whether the
user seeded it by hand or another dApp did (`providers/radicle.md`
§3). On that prompt the Action's (i) line is the two sentences of
`prompt.per-call.radicle.unseed.info.seededByHand`.

**The values.**

| Row | Value |
|---|---|
| Name | the call's `name` |
| Type | the call's `contentType`, or "unknown" (`prompt.fact.type-unknown`) when it gives none; "Swarm chunk" (`prompt.fact.type-chunk`) for a chunk |
| Size | the size of the call's payload, absent when the call carries none; for `swarm_publishFiles`, of all its files together, and always drawn |
| Files | "{count} files" (`prompt.fact.files.many`), "0 files" included; "1 file" for one (`prompt.fact.files.one`). Always drawn |
| Paths | the paths of the first three files, with a comma and a space between them; for more than three, "{paths} …and {count} more" (`prompt.fact.paths.more`): those three paths, then the count of the rest |
| Index (`swarm_publishFiles`) | the call's `indexDocument` |
| Feed | the feed's name, or its id where the call gives no name (`providers/swarm.md` §9.6) |
| Index (`swarm_writeFeedEntry`) | the call's `index` |
| Reference, Identifier, Topic, Recipient | the call's own value |
| Targets | the call's targets, with a comma and a space between them |
| Repository | the repository's RID |
| Title | the issue's title |
| Labels | the labels, with a comma and a space between them |
| Issue, In reply to, Patch, Revision | the id the call gives |
| New state | the state asked for |

A long identifier, reference or address may be shown cut short in its
middle (`SPEC.md` §10.10). Its value is then two things together
(`dapp-percall-short`): the words "{start}…{end}" (`format.hex`), with
the whole value as their tooltip, and after them a copy button
(`dapp-percall-copy`). §6 says which values the reference pages cut.

The content block of an issue or a comment holds the description or the
body the user is putting their name to. The block of the last row holds
the call's parameters as JSON on one line. Heading and block are both
absent when the call carries no text for them: an issue opened with no
description has none.

### 3.3 The custody prompts

Raised only on a tab Freedom Agent holds, so every Action carries the
line "*with Freedom Agent in control" (§3.1). The strings of a row are
in the catalogue under the prefix given, as in §3.2; `.note` is the
standing note and `.warning.1`, `.warning.2` the warning's lines.

| Call | Provider | Title | Line | Action | Action's (i) line | Fact rows, in order | Content block | Catalogue prefix | Auto-approve |
|---|---|---|---|---|---|---|---|---|---|
| `safe_set` | Safe | Safe write | wants to write to its Safe | Write a value | yes | Size | none | `prompt.custody.safe.set` | none |
| `safe_delete` | Safe | Safe delete | wants to delete from its Safe | Delete a value | yes | none | none | `prompt.custody.safe.delete` | none |
| the first `safe_get` or `safe_keys` of a document | Safe | Safe read | wants to read its Safe | Read values | yes | none | none | `prompt.custody.safe.get` | none |
| `files_write`, `files_writeJson` | Files | Write a file | wants to write a file | Write a file | none | File, Replaces, Type, Size, Visibility | Content | `prompt.custody.files.write` | `agent-setting.add.info` |
| `files_delete` | Files | Delete a file | wants to delete a file | Delete a file | none | File, Size, Visibility | none | `prompt.custody.files.delete` | none |
| `files_rename` | Files | Rename a file | wants to rename one of its files | Rename a file | none | From, To | none | `prompt.custody.files.rename` | none |
| `files_copy` | Files | Copy a file | wants to copy a file | Copy a file | none | From, File, Replaces, Type, Size, Visibility | none | `prompt.custody.files.copy` | `agent-setting.copy.info` |
| `files_setVisibility` | Files | Change visibility | wants to change who can read a file | Change a file's visibility | none | File, Visibility | none | `prompt.custody.files.setVisibility` | none |
| `files_setPublication` | Files | Record a publication | wants to record a publication | Record a publication on a file | none | File, Publication | none | `prompt.custody.files.setPublication` | none |

A Swarm or Radicle call made on such a tab has its per-call prompt of
§3.2, with the line under its Action and no Auto-approve row
(`SPEC.md` §9.2). No custody prompt shows a key or a value of the Safe.

**The values.**

| Row | Value |
|---|---|
| Size | the size of what is written; on a delete, of the file deleted; on a copy, of the source |
| File | the name the file has or will have; on a copy, the name of the copy |
| From, To (rename) | the file's name now, and the name asked for |
| From (copy) | the source's name, with its author before it, "{author}/{name}", when the source is another author's file |
| Replaces | "Existing file ({size})" (`prompt.custody.files.write.replaces`, `prompt.custody.files.copy.replaces`), the size being that of the file the dApp already has under the name. The row is `dapp-custody-replaces`. Absent when the name is free, and for a call that carries `ifNoneMatch` (`providers/files.md` §9.7) |
| Type | the type the call gives, absent when it gives none; `application/json` for `files_writeJson`; the source's type on a copy |
| Visibility | the mark the file will carry, drawn as code: `shared` or `private` (`prompt.custody.mark.shared`, `prompt.custody.mark.private`); on a delete, the mark the file carries. On *Change a file's visibility* the change, the mark the file carries now first: "`shared` → `private`" (`prompt.custody.mark-change`); the one mark alone where the call asks for the mark the file already carries |
| Publication | "{provider}: {reference}" (`prompt.custody.publication`): the provider's id and the reference, both as the call gives them, whole |

**Content** (`dapp-custody-content`). A write of text, or of bytes
whose type is `text/…` or ends in `/json` or `+json`, shows its text as
§3.1 says, with the caption (`dapp-custody-content-cut`) when it is
cut. The caption is the short one where the whole length is not known;
§6 says when the reference pages do not know it. A write of text that
is empty has the heading and an empty block, which no reference page
holds. A write of any other bytes has neither heading nor block: Type
and Size speak for it. A copy has none.

**The standing note** of *Change a file's visibility*
(`dapps-note-visibility-own-files`), between the table and the buttons:
"A dApp can only change the visibility of its own files." It carries
the control that dismisses it (`dapps-note-dismiss`), as every standing
note does ([`sheets.md`](sheets.md) §3.2); once dismissed it is absent
from this prompt until **Restore** in the pane's Settings
(`dapps-restore-notes`, [`pane.md`](pane.md) §3.9) brings it back.

**The warning** of the Safe read prompt (`dapp-custody-warning`),
between the table and the buttons, each sentence on a line of its own:
"If a dApp reads and displays data from its Safe **while the tab is
under Freedom Agent control**, Freedom Agent may be able to view the
data." and "If this dApp displays sensitive data on-screen, it is
recommended that you reject this request." A warning is never dismissed
(`SPEC.md` §10.10).

### 3.4 The storage prompt

Raised for `files_write`, `files_writeJson` and `files_copy`. The layout
of §3.1 as far as the table, then the allowance in place of facts:

1. **Title bar**: **Back**, "More storage".
2. **Header**, with the line "needs more storage…".
3. **The table**, two rows: **Provider**, "Files"; **Action**, "Increase
   storage". The Action has no (i).
4. **Heading**: "Storage allowance"
   (`prompt.storage.files.write.heading`), then an (i) button
   (`dapp-storage-info`). Its line, shown under the heading once the
   button is clicked: "Total dApp storage is {cap}. Raise it in the
   dApps pane, under Settings."
   (`prompt.storage.files.write.headingInfo`), with Total dApp storage
   as the figure.
5. **The allowance** (`dapp-storage-slider`):
   - the figure chosen (`dapp-storage-value`), and beside it "needs
     {size}" (`prompt.storage.files.write.needs`): what the dApp's
     files come to once the write is done;
   - a slider (`dapp-storage-range`) with one stop for each figure
     below, and no place to rest between two stops;
   - under it the figures, one at each stop, in rising order: first the
     current allowance, with "current" under it
     (`prompt.storage.files.write.mark.current`); then each figure the
     user may pick (`providers/files.md` §8.8: the presets above the
     allowance that are enough for the write, up to Total dApp storage,
     and Total dApp storage itself). The figure that equals Total dApp
     storage has "max" under it
     (`prompt.storage.files.write.mark.cap`).
6. **Buttons**: **Reject**, **Allow**.

There is no Auto-approve row, no content block and no note.

### 3.5 The unlock prompt

It has the title bar and the two buttons of a sheet and no header: no
name, key, tags or line, and so no `dapp-sheet-copy`. From the top:

1. **Title bar**: **Back**, "Unlock" (`unlock.title`).
2. **The dApp's icon**, when the unlock is for a dApp: its icon, or the
   letter that stands in an icon's place (`format.monogram`), as in a
   sheet's header ([`sheets.md`](sheets.md) §3.1). It has no accessible
   name. Absent when the unlock is for no dApp (§6).
3. **Heading**: "Unlock your identity" (`unlock.heading`).
4. **What it is for** (`dapp-unlock-for`), one line, as §3.6 says.
   Absent when §3.6 gives no line.
5. **Unlock with Touch ID** (`dapp-unlock-touchid`), a button, then the
   word "or" (`unlock.or`). Both are present only where the device has
   Touch ID and it is set up for the identity.
6. **The password field** (`dapp-unlock-password`): its placeholder and
   accessible name are "Password" (`unlock.password`). What is typed in
   it is not shown.
7. **The error line** (`dapp-unlock-error`), under the field, absent
   until an unlock is refused (§5).
8. **Buttons**: **Cancel** (`dapp-sheet-reject`), **Unlock**
   (`dapp-sheet-approve`).

### 3.6 What the unlock is for

The line is under the heading. A control asks only while the identity
is locked; the control's own row, in the description named, says what
follows the unlock and what a dismissal leaves.

| Raised by | The line |
|---|---|
| a call of an added dApp: before the first unlock of a session, every call beyond the public tier; after it, a call that needs the identity unlocked (`SPEC.md` §6.11) | "for {key}" (`unlock.for`): the dApp's key, written as a sheet's header writes it (`format.key`, [`sheets.md`](sheets.md) §3.1), with the whole key as the line's tooltip. The dApp's icon is over the heading |
| **Add** on a consent sheet, when it grants more than the dApp holds ([`sheets.md`](sheets.md) §4) | the same, for the dApp being added |
| **Allow** on a per-call or custody prompt with Auto-approve switched on; **Allow** on the storage prompt (§4) | the same |
| **Unlock** on the pane's unlock screen (`dapps-unlock-screen-btn`) | no line, and no icon of a dApp |
| the Development realm switched on in the pane (`dapps-toggle-dev`) | "Turn on the developer setting" (`unlock.reason.developer-setting`) |
| **Resume** in the banner (`dapps-banner-pause`) or on the details page (`dapp-pause`) | "Resume the dApp" (`unlock.reason.resume-dapp`) |
| either Freedom Agent switch of the pane switched on (`dapps-toggle-agent-read`, `dapps-toggle-agent-add`) | "Freedom Agent shared access" (`unlock.reason.agent-access`) |
| Total dApp storage set to a larger figure in the pane (`dapps-pool-cap`) | "Raise total dApp storage" (`unlock.reason.raise-pool`) |
| **OK** on Update and on Update failed, **Re-add…** on Signing key changed (`dapp-sheet-approve`, [`sheets.md`](sheets.md) §4) | "Approve the update" (`unlock.reason.approve-update`) |
| on the details page ([`details.md`](details.md) §4): a permission switched on (`cap-switch`) | "Turn on a permission" (`unlock.reason.permission`) |
| there: Auto-approve ticked, for a permission (`cap-auto`) or for Freedom Agent's file adds or copies (`dapp-agent-auto-add`, `dapp-agent-auto-copy`) | "Turn on Auto-approve" (`unlock.reason.auto-approve`) |
| there: the storage allowance raised (`dapp-allowance-up`) | "Raise the storage allowance" (`unlock.reason.raise-allowance`) |
| there: a Safe value copied (`safe-copy`) | "Copy a safe value" (`unlock.reason.copy-safe-value`) |
| there: a Safe exported, the dApp's (`safe-export`) or a previous build's (`safe-held-export`) | "Export a safe" (`unlock.reason.export-safe`) |
| there: **Unlock** on the Safe tile (`safe-unlock`) | "Open a safe" (`unlock.reason.open-safe`) |
| there: **Export** of the dApp's data (`dapp-export`), when its Safe or a previous build's Safe holds anything | "Export dApp data" (`unlock.reason.export-dapp`) |
| there: **Allow Freedom Agent control** switched on (`dapp-agent-control`) | "Allow Freedom Agent control" (`agent-setting.control.label`), the setting's own label |
| **Unlock** on the locked screen of `freedom://dapps`, of a details page and of `freedom://dapps/log` (`dapps-page-unlock-btn`) | "dApps" (`unlock.reason.dapps-page`) |
| **Unlock** on the locked screen of `freedom://files` (`files-unlock`) | "Open your dApp files" (`unlock.reason.open-files`) |
| **Copy to Shared** on a private file or a previous build's file there (`files-row-to-shared`) | "Copy a file to Shared" (`unlock.reason.copy-to-shared`) |

Four more lines are worded and reached by no control. "Resume a
capability" (`unlock.reason.resume-capability`) has no control that
asks it: a permission switched back on asks "Turn on a permission".
"Export files" (`unlock.reason.export-files`), "Publish a file"
(`unlock.reason.publish-file`) and "Copy a file"
(`unlock.reason.copy-file`) would be asked only before the first unlock
of a session, when `freedom://files` shows its locked screen in place
of their controls.

### 3.7 The create identity step

It is no sheet. While no identity exists, a dApp's
`dapp_requestCapabilities` opens the sidebar on the dApps pane, which
shows its create identity screen and nothing else ([`pane.md`](pane.md)
§3.3): "Identity needed" (`pane.identity.title`), "Create an identity to
use dApps" (`pane.identity.text`), **Create identity**
(`dapps-identity-screen-btn`) and **Import a recovery phrase**
(`dapps-identity-import`). No prompt is drawn over the screen and
nothing on it names the dApp. The request waits there as it would on a
sheet (§5).

## 4. Controls

"Unlock" says whether the control asks for the identity to be unlocked.
A call that itself needs the identity unlocked has asked before its
prompt is drawn (`SPEC.md` §6.11); the column gives what a control asks
beyond that. "Log" names what the session log gains, by its id in the
catalogue; a call's own entry is a line of the dApp's visit there
(`SPEC.md` §6.12, [`log.md`](log.md) §3.4). No control here has a
confirm: a prompt is the confirmation.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `dapp-sheet-back` | Back (`sheet.back`) | On a prompt for a call: hides the prompt and answers nothing. The call goes on waiting, and `dapp-indicator` and **Show** (`dapps-banner-go`) bring the prompt back. On the unlock prompt it does what **Cancel** does | no | none | nothing | |
| `dapp-percall-action-info` | "i"; accessible name "About this action" (`prompt.action.info-name`) | Shows the Action's (i) line under the row, or hides it again | no | none | nothing | absent on the prompt of a signed write the registry has no entry for, which has no line |
| `dapp-percall-auto-info` | "i"; accessible name "About auto-approve" (`prompt.auto-approve.info-name`) | Shows the Auto-approve line under the row, or hides it again | no | none | nothing | absent with the Auto-approve row |
| `dapp-percall-auto` | a switch; accessible name "Auto-approve" | Chooses whether **Allow** also sets Auto-approve for this permission of this dApp. It is off each time a prompt opens, and nothing happens until **Allow** | no | none | nothing itself | absent on a tab Freedom Agent holds, and on the prompt for unseeding a repository the dApp did not seed |
| `dapp-percall-copy` | an icon; tooltip and accessible name "Copy the {label}" (`prompt.fact.copy`), the label being the row's, in lower case: "Copy the reference", "Copy the in reply to" | Copies the row's whole value. Its tooltip then reads "Copied" (`copied`) for a short time | no | none | nothing | present only after a value shown cut short |
| `dapp-custody-action-info` | "i"; accessible name "What this prompt shows" (`prompt.custody.info-name`) on Safe write and Safe delete, "How long the answer holds" (`prompt.custody.read.info-name`) on Safe read | Shows the Action's (i) line under the row, or hides it again | no | none | nothing | absent on every Files prompt: no Files action has a line |
| `dapp-custody-auto-info` | "i"; accessible name "About auto-approve" (`prompt.auto-approve.info-name`) | Shows the Auto-approve line under the row, or hides it again | no | none | nothing | absent with the Auto-approve row |
| `dapp-custody-auto` | a switch; accessible name "Auto-approve" | Chooses whether **Allow** also turns on the dApp's setting **Auto-approve adding files** (on *Write a file*) or **Auto-approve copying files** (on *Copy a file*). It is off each time a prompt opens, and nothing happens until **Allow** | no | none | nothing itself | present only on *Write a file* and *Copy a file* |
| `dapps-note-dismiss` | as [`sheets.md`](sheets.md) §3.2 gives it | Hides the standing note of *Change a file's visibility*, for this profile, until **Restore** in the pane's Settings (`dapps-restore-notes`) | no | none | nothing | present only on that prompt |
| `dapp-storage-info` | "i"; accessible name "About total storage" (`prompt.storage.info-name`) | Shows the line under the heading, or hides it again | no | none | nothing | |
| `dapp-storage-range` | a slider; accessible name "Storage allowance" (`prompt.storage.range-name`); its value is given to assistive technology as the figure chosen | Chooses the allowance **Allow** will set, among the stops of §3.4. It opens on the second stop: the smallest figure that lets the write through | no | none | nothing itself | |
| `dapp-unlock-touchid` | Unlock with Touch ID (`unlock.touch-id`) | Asks the platform for Touch ID and, when it answers, unlocks the identity: the prompt closes and what waited for it goes on. A failure shows the error line (§5); a Touch ID the user cancels shows nothing | it is the unlock | none | as **Unlock** (below) | absent where the device has no Touch ID, or it is not set up for the identity |
| `dapp-unlock-password` | a field; placeholder and accessible name "Password" (`unlock.password`) | Takes the password. Enter does what **Unlock** does | it is the unlock | none | as **Unlock** | |
| `dapps-unlock-screen-btn` | Unlock (`pane.unlock.button`) | On the pane's unlock screen ([`pane.md`](pane.md) §3.3): shows the unlock prompt with no line under its heading. When a prompt already waits for an answer, shows that one | it is the unlock | none | nothing itself | as [`pane.md`](pane.md) §4 says |
| `dapps-identity-screen-btn` | Create identity (`pane.identity.create`) | On the pane's create identity screen: opens the host's identity onboarding. Finishing it answers a request that waits on the create identity step (§5) | no | none | nothing | as [`pane.md`](pane.md) §4 says |
| `dapps-identity-import` | Import a recovery phrase (`pane.identity.import`) | The same onboarding, opened at importing a recovery phrase | no | none | nothing | as [`pane.md`](pane.md) §4 says |

The two buttons at the foot are one pair of controls on every sheet of
the pane. On the prompts:

| Prompt | Control | Label | What it does | Unlock | Log |
|---|---|---|---|---|---|
| per-call | `dapp-sheet-reject` | Reject (`prompt.shared.reject`) | Refuses this one call, which is rejected as `SPEC.md` §10.10 says. The prompt closes | no | the call's entry, ending "refused" (`log.entry.outcome.refused`); on a tab Freedom Agent holds, "refused (Agent tab)" (`log.entry.outcome.refused.custody`) |
| per-call | `dapp-sheet-approve` | Allow (`prompt.shared.allow`) | Lets this one call through. With Auto-approve switched on it also sets Auto-approve for the permission, so that the dApp's later calls under it are not asked about | with Auto-approve on while the identity is locked, the unlock prompt follows the click, named for the dApp (§3.6); when that is dismissed the call still runs and nothing is set (`SPEC.md` §10.10) | the call's entry, with "you approved" (`log.entry.fact.prompt`), or "you approved (Agent tab)" (`log.entry.fact.custody`); and "Auto-approve turned on for {permission} in {dapp}" (`log.line.always-allow.on`) when it was set |
| custody, a write | `dapp-sheet-reject` | Reject | Refuses this one write | no | the call's entry, ending "refused (Agent tab)" |
| custody, a write | `dapp-sheet-approve` | Allow | Lets this one write through. With Auto-approve switched on it also turns on that setting of the dApp, so that its later file writes (or copies) on a tab Freedom Agent holds are not asked about | as for a per-call prompt | the call's entry, with "you approved (Agent tab)"; and "Auto-approve adding files under Freedom Agent turned on for {dapp}" (`log.line.agent-auto-approve`), "copying" for a copy, when it was set |
| custody, Safe read | `dapp-sheet-reject` | Reject | Refuses every Safe read of the document, without asking again, until the document unloads or Freedom Agent lets go of the tab (`SPEC.md` §9.2) | no | the entry "safe" (`log.entry.agent.safe`), followed by "you refused safe reads on this tab" (`log.entry.safe-read.refused`) |
| custody, Safe read | `dapp-sheet-approve` | Allow | Lets the document's Safe reads run for as long | no | the entry "safe", followed by "you allowed safe reads on this tab" (`log.entry.safe-read.allowed`) |
| storage | `dapp-sheet-reject` | Reject | Leaves the allowance as it is: the write is rejected for want of room, and the answer is kept for the document: its later writes over the allowance are rejected at once, with no prompt, until it is reloaded (`providers/files.md` §8.8). Closing the sidebar while the prompt is on screen does the same | no | the write's entry, ending "stopped by a limit: {reason}" (`log.entry.outcome.limited`) |
| storage | `dapp-sheet-approve` | Allow | Sets the dApp's storage allowance to the figure chosen, and the write goes on | yes, while the identity is locked: the unlock prompt follows, and when that is dismissed the write is rejected as by **Reject** (`providers/files.md` §8.8) | "Storage allowance set {from} → {to} for {dapp}", then ", from the storage prompt" (`log.line.allowance-changed`); then the write's own entry |
| unlock | `dapp-sheet-reject` | Cancel (`remove.cancel`) | Closes the prompt. The identity stays locked and what asked for the unlock does not happen: a call is rejected as `SPEC.md` §6.11 says, an **Add** grants nothing, a control stays as it was. After a call's prompt is dismissed, the document's later calls that need the unlock are rejected at once, with no prompt, until the identity is unlocked or the document is reloaded (`SPEC.md` §6.11) | no | nothing |
| unlock | `dapp-sheet-approve` | Unlock (`unlock.title`) | Unlocks the identity with the password typed: the prompt closes and what waited for it goes on. With the field empty it does nothing. A password that is refused shows the error line and leaves the field as typed | it is the unlock | "Identity unlocked" (`log.line.session.unlocked`) for an unlock after the session's first. The first has no such line: it starts the session in the log, "new session" (`log.session.new`, [`log.md`](log.md) §3.1) |

Both buttons are greyed for a short time each time a prompt is drawn,
the unlock prompt and a prompt brought back included, so that a click
meant for the page cannot answer it (`SPEC.md` §10.10, which recommends
half a second; [`sheets.md`](sheets.md) §4). **Allow** on the storage
prompt is also greyed while the slider rests on its first stop, the
current allowance: there is nothing to allow. Every answer given on a
tab Freedom Agent holds is one of the prompts counted in that tab's line
of the session log, "Held the tab, {count} prompts answered"
(`log.line.agent.custody`).

## 5. By state

- **As a prompt is drawn.** Every (i) line is hidden, the Auto-approve
  switch is off, the storage prompt's slider rests on its second stop,
  and the two buttons are greyed for a moment (§4). On the unlock prompt
  the field is empty and the error line is absent.
- **A prompt brought back**, by **Show**, by the label in the address
  bar or by its tab coming to the front again. It is drawn afresh, as
  above: what was opened, switched, moved or typed before is not kept.
  No reference page holds this.
- **An (i) clicked.** Its line is shown under its row, or under the
  storage prompt's heading, until the button is clicked again. Each (i)
  opens and closes alone.
- **Auto-approve switched on.** Nothing else changes until **Allow**.
- **A call that lacks a fact.** The row is absent: data published with
  no name has the Action "Publish data" and no Name row; with no type,
  Type reads "unknown".
- **Content longer than the prompt shows.** The text is cut and the
  caption follows it (§3.1). A host shows at least 2 000 characters
  (`SPEC.md` §10.10).
- **On a tab Freedom Agent holds.** Every prompt has the line under its
  Action. A per-call prompt has no Auto-approve row. No storage prompt
  is raised there (`providers/files.md` §8.8).
- **Unseeding a repository the dApp did not seed**
  (`prompt-per-call/radicle-unseed-by-hand`). No Auto-approve row, and
  the second sentence in the Action's (i) line, the same whether the
  user seeded the repository by hand or another dApp did. The reference
  pages predate the sentence: theirs reads "You seeded this repository
  yourself, so unseeding it always asks."
- **A signed write the registry has no entry for.** The last row of
  §3.2. No method of the registry raises it (`providers/radicle.md`
  §9.5); the reference page was made by asking for the prompt directly.
- **The storage prompt, one figure to pick.** The slider has two stops,
  the current allowance and Total dApp storage, which is both the figure
  chosen and "max".
- **The storage prompt, the slider moved back to the first stop.** The
  figure chosen is the current allowance and **Allow** is greyed.
- **The unlock prompt after an unlock that was refused.** The error
  line is under the field: "Incorrect password"
  (`unlock.error.password`) after a wrong password; "No vault found.
  Create one first." (`unlock.error.no-vault`) when the identity's file
  is gone, which is the line the reference page holds; "Failed to
  unlock" (`unlock.error.other`) when the refusal has no words of its
  own. After Touch ID fails the line is the platform's own words, or
  "Touch ID failed" (`unlock.error.touch-id`) where it gives none; no
  reference page holds that. The field keeps what was typed. A later
  refusal puts its own words in the line, which stays until the prompt
  closes.
- **Before the first unlock of a session.** The unlock prompt is drawn
  over the pane's unlock screen (`SPEC.md` §10.7, [`pane.md`](pane.md)
  §3.3), raised by that screen's **Unlock** or by a call of an added
  dApp. Dismissed, it leaves the screen.
- **A call's prompt arriving over the pane's own unlock prompt.** The
  unlock prompt that the unlock screen's **Unlock** raised gives way, as
  if dismissed, and the call's prompt is shown: before the first unlock
  that is the call's own unlock prompt, with its line. No reference
  page holds this.
- **Unlocked from elsewhere.** An unlock prompt that waits closes as if
  **Unlock** had been pressed when the identity is unlocked by any
  other means: another window, the host's own unlock. No reference page
  holds this.
- **A standing note dismissed.** *Change a file's visibility* has no
  note between its table and its buttons. No reference page holds this
  for a prompt.

What becomes of a prompt that is not answered, which no reference page
holds:

- **Hidden with Back.** The pane shows again, its banner in **Action
  required** with **Show** ([`pane.md`](pane.md) §3.5, §3.10). The call
  waits.
- **Another tab in front.** The prompt is hidden and its tab keeps it:
  it is drawn again when the tab is in front again. A prompt raised from
  a tab that is not in front does not open the sidebar; it waits for
  its tab. An unlock prompt a control raised is the window's and stays
  (§1).
- **The sidebar closed.** A per-call, custody or unlock prompt goes on
  waiting: the label in the address bar opens the sidebar on it again.
  The storage prompt, when it was on screen, is answered as by
  **Reject**.
- **Another screen of the sidebar shown over the unlock prompt.** The
  prompt is dismissed, as by **Cancel**.
- **The page navigated or its tab closed.** The prompt goes with it.
- **The wait over.** A prompt closes unanswered when its call's wait
  ends (`SPEC.md` §7.11).
- **Several calls that ask.** Prompts are shown one at a time, each in
  its turn (`SPEC.md` §6.7). Safe reads made while the Safe read prompt
  is up wait for its one answer. The reference raises no storage prompt
  while another sheet or prompt of the window waits, and rejects the
  write for want of room; `providers/files.md` §8.8 does not say what a
  host does then.
- **No prompt at all.** A call under a permission with Auto-approve on
  runs unasked, except on a tab Freedom Agent holds; there a file write
  or copy runs unasked while its setting is on. While **Allow Freedom
  Agent control** is off for the dApp, a call that would raise a prompt
  on such a tab is rejected at once and nothing is drawn (`SPEC.md`
  §9.2).
- **No storage prompt.** A write over the allowance is rejected for
  want of room, with nothing drawn, when no figure up to Total dApp
  storage is enough for it; when it would also take the files of all
  dApps over Total dApp storage; on a tab Freedom Agent holds; when the
  user has not acted on the page in the last 60 seconds; and after a
  storage prompt of the same document was rejected, until the document
  is reloaded (`providers/files.md` §8.8).

**The create identity step.** The pane shows its create identity screen
(§3.7) and the request waits as it would on a sheet. The host's
onboarding opens only when the user presses **Create identity** or
**Import a recovery phrase**. When the onboarding is finished the
request goes on and the dApp's consent sheet follows
([`sheets.md`](sheets.md) §3.3). When an onboarding the user opened is closed
with no identity made, or the wait ends, the request is rejected as
`SPEC.md` §6.4 says. An identity made by other means (an import in
another window) answers the step as the onboarding does. A
capability-gated call of an added dApp, made while no identity exists,
is rejected at once, and the first such call of a document also opens
the sidebar on the screen. **Create identity** on the create identity
screen of a `freedom://` page is the same step with the onboarding
opened at once.

## 6. The host's own

Beyond `README.md`'s general list: how a long value among a call's
facts is cut and which values are (`SPEC.md` §10.10 lets a host cut
one); how much of a content block is shown, above 2 000 characters; how
long the two buttons stay greyed each time a prompt is drawn (`SPEC.md`
§10.10 recommends half a second); how long a copy button reads
"Copied"; the drawing of the slider, within what §3.4 says of its
stops; the size of a heading and of the Touch ID button; the mark over
the heading of an unlock prompt that is for no dApp; where the
keyboard's focus rests when a prompt opens.

The reference pages also draw these, which bind no host: a padlock
before "Safe" and a folder before "Files" in the Provider row; the
provider's name in capitals, in a colour of its own; the Action's words
in bold; the line under the Action and the line under the header in
italics; names, references and ids in a monospace face; the content
block in a monospace face, in a box that scrolls; the content block's
heading and the storage prompt's heading in small capitals; the
standing note in a blue box and the warning in an amber one, a warning
sign before each of its lines; "current" and "max" in small capitals;
the figure chosen in large type, and its stop's figure in bold; the
slider's stops evenly spaced; a padlock over "Unlock your identity"
where the unlock is for no dApp; the Touch ID button the width of the
prompt, a fingerprint on it; a rule either side of "or"; the error line
in red; **Allow** and **Unlock** filled, **Reject** and
**Cancel** in outline.

The reference pages cut a fact's value when it is 40 or more hexadecimal
digits, with or without `0x` before them, to its first six characters
and its last four; no custody prompt cuts a value. They show the first
100,000 characters of a per-call prompt's content block and the first
2,000 of a custody prompt's; of a per-call prompt's fact they show the
first 2,000 characters, and of its facts the first 16. Of text handed
over as bytes they read the first 8,000 bytes and no more: whenever
such text is shown cut they do not know its whole length, and the
caption is the short one. The buttons are greyed for half a second, a
copy button reads "Copied" for one second, and the password field has
the focus when the unlock prompt opens.

One string of the catalogue is the reference implementation's guard and
no host need show it: "(unreadable parameters)"
(`prompt.content.unreadable`), drawn as the content block of the last
row of §3.2 when the call's parameters cannot be written as JSON, which
parameters that reached the host cannot fail to be.

## 7. Words

<!-- generated:strings prompts; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `state.action-required.label` | Action required | tooltip, accessible name, text | a tab in the state action-required: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.action-required.helper` | Answer this dApp’s request. | text | the banner’s second line in the state action-required |
| `state.agent.label` | Agent in control | tooltip, accessible name, text | a tab in the state agent: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.connected.label` | Connected | tooltip, accessible name, text | a tab in the state connected: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.action.show` | Show | tooltip, accessible name | the tooltip and accessible name of the banner’s button (an arrow) in the state action-required |
| `pane.tab` | dApps | text | the sidebar’s tab that opens the pane; also the header of the pane’s list section |
| `pane.identity.title` | Identity needed | text | the pane while no identity exists: the title of the screen that stands in place of everything else |
| `pane.identity.text` | Create an identity to use dApps | text | under pane.identity.title |
| `pane.identity.create` | Create identity | text | the button of the create identity screen |
| `pane.identity.import` | Import a recovery phrase | text | the link under that button |
| `pane.unlock.title` | Locked | text | the pane before the first unlock of a session: the title of the screen that stands in place of everything else |
| `pane.unlock.text` | Unlock your identity to use dApps | text | under pane.unlock.title |
| `pane.unlock.button` | Unlock | text | the button of the unlock screen |
| `pane.banner.name` | This tab | accessible name | the accessible name of the banner |
| `pane.banner.details` | Details | tooltip, accessible name | tooltip and accessible name of the banner’s first button, on a dApp tab |
| `pane.banner.pause` | Pause | tooltip, accessible name | tooltip and accessible name of the banner’s second button, while the dApp is not paused (and before it is added, when the button is disabled) |
| `pane.banner.files` | Files | tooltip, accessible name | tooltip and accessible name of the banner’s third button, on a dApp tab |
| `author-words` | The dApp's own words | tooltip | the tooltip of text the dApp’s author wrote: its name in the banner and in a sheet’s header, its description, the reason under a permission, a release note. |
| `pane.summary.header` | Summary | text | the header of the pane’s first section |
| `pane.summary.added` | Added dApps | text | the label of the first figure |
| `pane.summary.added.tooltip` | Open freedom://dapps | tooltip | the tooltip of the first figure |
| `pane.summary.safe` | Safe storage | text | the label of the second figure |
| `pane.summary.files` | Files storage | text | the label of the third figure |
| `pane.summary.files.tooltip` | Open freedom://files | tooltip | the tooltip of the third figure |
| `pane.summary.files.cap` | of {size} | text | after the third figure: the total dApp storage |
| `pane.list.row.tooltip` | {key}: {state} | tooltip | the tooltip of a row of the list whose dApp has a state to show; the key alone otherwise |
| `pane.list.row.name` | {name}, {state} | accessible name | the accessible name of a row of the list whose dApp has a state to show; the name alone otherwise |
| `pane.log.header` | Activity log | text, accessible name | the header of the pane’s third section, and the accessible name of the box under it |
| `pane.log.earlier` | › view previous session logs | text | the first line of the Activity log, when an earlier session is kept |
| `pane.settings.header` | Settings | text | the header of the pane’s fourth section |
| `pane.dev.header` | Developer settings | text | the header of the pane’s fifth section |
| `pane.dev.realm` | Development realm | text, accessible name | the row of Developer settings, and the accessible name of its switch |
| `pane.dev.realm.info-name` | About the development realm | accessible name | the accessible name of that row’s (i) |
| `sheet.back` | Back | text | the button at the top left of every sheet, notice and prompt |
| `sheet.copy-key.name` | Copy key | accessible name | the accessible name of the copy button after the dApp’s key in the header |
| `sheet.copy-key.tooltip` | Copy the full key | tooltip | the tooltip of that button |
| `copied` | Copied | tooltip | the tooltip of any copy button for a short time after a click |
| `sheet.tag.version` | v{version} | text | the first tag under the key in the header, for a dApp whose manifest has a version |
| `sheet.tag.signed` | signed | text | the second tag in the header, for a signed dApp |
| `info.glyph` | i | text | the letter in every (i) button; the button’s accessible name says what it opens |
| `note.dismiss` | Dismiss | tooltip | the tooltip of the X on a standing note |
| `note.dismiss.name` | Dismiss this message | accessible name | the accessible name of that X |
| `remove.cancel` | Cancel | text | the left button of Remove dApp and of the unlock prompt |
| `prompt.action.info-name` | About this action | accessible name | the accessible name of the Action’s (i) on a per-call prompt |
| `prompt.auto-approve.info-name` | About auto-approve | accessible name | the accessible name of the (i) on the Auto-approve row of a prompt |
| `prompt.custody.info-name` | What this prompt shows | accessible name | the accessible name of the Action’s (i) on the prompts for a Safe write and a Safe delete of a tab Freedom Agent holds (no Files prompt has one) |
| `prompt.custody.read.info-name` | How long the answer holds | accessible name | the accessible name of the Action’s (i) on the Safe read prompt of a tab Freedom Agent holds |
| `prompt.custody.mark-change` | `{from}` → `{to}` | text | the value of Visibility on a prompt that changes a file’s mark |
| `prompt.custody.mark.shared` | `shared` | text | the value of Visibility on a file prompt of a tab Freedom Agent holds, when the call marks the file shared |
| `prompt.custody.mark.private` | `private` | text | the value of Visibility on such a prompt, when the call marks the file private |
| `prompt.custody.publication` | {provider}: {reference} | text | the value of Publication on the prompt that records where a file was published |
| `prompt.storage.info-name` | About total storage | accessible name | the accessible name of the (i) after the heading of the storage prompt |
| `prompt.storage.range-name` | Storage allowance | accessible name | the accessible name of the slider of the storage prompt |
| `prompt.fact.copy` | Copy the {label} | tooltip, accessible name | tooltip and accessible name of the copy button after a long hexadecimal value of a per-call prompt; {label} is the row’s label in lower case |
| `prompt.fact.type-unknown` | unknown | text | the value of Type on the prompt for swarm_publishData, when the call gives no content type |
| `prompt.fact.files.one` | {count} file | text | the value of Files on the prompt for swarm_publishFiles, for one file |
| `prompt.fact.files.many` | {count} files | text | the value of Files on the prompt for swarm_publishFiles, for none or several |
| `prompt.fact.paths.more` | {paths} …and {count} more | text | the value of Paths on that prompt when the call has more than three files: the first three paths, then the count of the rest |
| `prompt.fact.type-chunk` | Swarm chunk | text | the value of Type on the prompt for swarm_publishChunk |
| `prompt.content.unreadable` | (unreadable parameters) | text | the content block of the prompt for a Radicle write with no entry of its own, when its parameters cannot be written as JSON |
| `unlock.title` | Unlock | text | the title of the unlock prompt, and its right button |
| `unlock.heading` | Unlock your identity | text | the heading of the unlock prompt |
| `unlock.for` | for {key} | text | under the heading, when a dApp’s call asked for the unlock: the dApp’s key, cut in the middle when long; also after Add on a consent sheet, after Allow on a prompt with Auto-approve ticked and after Allow on the storage prompt, for the dApp concerned |
| `unlock.reason.developer-setting` | Turn on the developer setting | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Development realm is switched on in the pane |
| `unlock.reason.approve-update` | Approve the update | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and OK on an update notice or on Update failed, or Re-add… on Signing key changed, is pressed |
| `unlock.reason.resume-dapp` | Resume the dApp | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Resume, in the banner or on the details page |
| `unlock.reason.resume-capability` | Resume a capability | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and a paused permission is resumed on the details page. Nothing in the reference raises it now |
| `unlock.reason.auto-approve` | Turn on Auto-approve | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Auto-approve is switched on on the details page |
| `unlock.reason.permission` | Turn on a permission | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and a permission is switched on on the details page |
| `unlock.reason.copy-safe-value` | Copy a safe value | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and a Safe value is copied on the details page |
| `unlock.reason.export-safe` | Export a safe | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and a Safe is exported on the details page |
| `unlock.reason.agent-access` | Freedom Agent shared access | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Agent can read shared files or Agent can add shared files is switched on |
| `unlock.reason.copy-to-shared` | Copy a file to Shared | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Copy to Shared on a dApp’s private file, or on a previous build’s file, on freedom://files |
| `unlock.reason.raise-pool` | Raise total dApp storage | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Total dApp storage is set to a larger figure |
| `unlock.reason.raise-allowance` | Raise the storage allowance | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and a dApp’s storage allowance is raised on its details page |
| `unlock.reason.open-files` | Open your dApp files | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Unlock on the locked screen of freedom://files |
| `unlock.reason.open-safe` | Open a safe | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Unlock is pressed on the Safe tile of a details page |
| `unlock.reason.dapps-page` | dApps | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Unlock is pressed on the locked screen of freedom://dapps, of a details page or of freedom://dapps/log |
| `unlock.reason.export-dapp` | Export dApp data | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Export is pressed in the Settings of a details page for a dApp whose Safe, or a previous build’s, holds anything |
| `unlock.reason.export-files` | Export files | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and files are exported on freedom://files (asked only before the first unlock of a session, when freedom://files shows its locked screen in place of the control: no control reaches it) |
| `unlock.reason.publish-file` | Publish a file | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Publish to Swarm is chosen on freedom://files (asked only before the first unlock of a session, when freedom://files shows its locked screen in place of the control: no control reaches it) |
| `unlock.reason.copy-file` | Copy a file | text | the line under “Unlock your identity” on the unlock prompt, when the identity is locked and Copy is chosen on freedom://files (asked only before the first unlock of a session, when freedom://files shows its locked screen in place of the control: no control reaches it) |
| `unlock.touch-id` | Unlock with Touch ID | text | the wide button of the unlock prompt, where the device has Touch ID and it is set up for the vault |
| `unlock.or` | or | text | between that button and the password field |
| `unlock.password` | Password | accessible name, placeholder | the placeholder and accessible name of the password field |
| `unlock.error.password` | Incorrect password | text | the red line under the field after a wrong password |
| `unlock.error.no-vault` | No vault found. Create one first. | text | the red line when the vault’s file is gone (the vault’s own words) |
| `unlock.error.other` | Failed to unlock | text | the red line when the unlock fails with no words of its own |
| `unlock.error.touch-id` | Touch ID failed | text | the red line when Touch ID fails with no words of its own; the system’s words otherwise |
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `format.key` | {start}…{end} | text | a key longer than 42 characters: its first 24 and its last 12, whole in the tooltip |
| `format.hex` | {start}…{end} | text | a long hexadecimal value among a call’s facts, where the host cuts it (SPEC §10.10): the reference cuts one of 40 characters or more to its first 6 and its last 4; whole in the tooltip |
| `format.monogram` | {letter} | text | in place of the icon of a dApp that has none: the first letter of its name in upper case, “?” for no name |
| `format.count` | {count} | text | a count as digits (the first figure of Summary) |
| `provider.safe.name` | Safe | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `provider.files.name` | Files | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `provider.swarm.name` | Swarm | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `provider.radicle.name` | Radicle | text | the provider’s tag, wherever a row, a prompt or a tile names its provider |
| `capability.swarm:publish.autoApproveInfo` | Allows this dApp to upload to the Swarm network without asking each time. Turn it off in this dApp's settings. | text | under Auto-approve on a prompt for swarm:publish, once its (i) is clicked; and the (i) of its switch on the details page |
| `capability.swarm:feeds.autoApproveInfo` | Allows this dApp to create and update its Feeds without asking each time. Turn it off in this dApp's settings. | text | under Auto-approve on a prompt for swarm:feeds, once its (i) is clicked; and the (i) of its switch on the details page |
| `capability.swarm:signing.autoApproveInfo` | Allows this dApp to sign and publish data without asking each time. Turn it off in this dApp's settings. | text | under Auto-approve on a prompt for swarm:signing, once its (i) is clicked; and the (i) of its switch on the details page |
| `capability.swarm:messaging.autoApproveInfo` | Allows this dApp to send messages over Swarm without asking each time. Turn it off in this dApp's settings. | text | under Auto-approve on a prompt for swarm:messaging, once its (i) is clicked; and the (i) of its switch on the details page |
| `capability.radicle:node.autoApproveInfo` | Allows this dApp to seed and unseed repositories without asking each time. Turn it off in this dApp's settings. | text | under Auto-approve on a prompt for radicle:node, once its (i) is clicked; and the (i) of its switch on the details page |
| `capability.radicle:signing.autoApproveInfo` | Allows this dApp to create or update issues and comments as you without asking each time. Turn it off in this dApp's settings. | text | under Auto-approve on a prompt for radicle:signing, once its (i) is clicked; and the (i) of its switch on the details page |
| `prompt.shared.provider` | Provider | text | every prompt for a call |
| `prompt.shared.action` | Action | text | every prompt for a call |
| `prompt.shared.autoApprove` | Auto-approve | text, accessible name | every prompt for a call (only on a prompt that offers the row) |
| `prompt.shared.reject` | Reject | text | every prompt for a call |
| `prompt.shared.allow` | Allow | text | every prompt for a call |
| `prompt.shared.agentLine` | *with Freedom Agent in control | text | every prompt for a call (only on a tab Freedom Agent holds) |
| `prompt.shared.cut` | First {shown} of {total} characters. | text | every prompt for a call (under content shown cut, when its whole length is known) |
| `prompt.shared.cutUnknownTotal` | First {shown} characters. | text | every prompt for a call (under content shown cut, when its whole length is not known) |
| `agent-setting.control.label` | Allow Freedom Agent control | text, accessible name | the dApp’s details page, Settings; also the line under “Unlock your identity” on the unlock prompt, when the switch is turned on while the identity is locked |
| `agent-setting.add.info` | Allows this dApp to add files without asking while Freedom Agent is in control. Turn it off in this dApp's settings. | text | under Auto-approve on a file prompt of a tab Freedom Agent holds, once its (i) is clicked |
| `agent-setting.copy.info` | Allows this dApp to copy files without asking while Freedom Agent is in control. Turn it off in this dApp's settings. | text | under Auto-approve on a file prompt of a tab Freedom Agent holds, once its (i) is clicked |
| `prompt.custody.safe.set.title` | Safe write | text | the title of the custody prompt for safe_set |
| `prompt.custody.safe.set.line` | wants to write to its Safe | text | the line under the header (drawn with “…” after it) of the custody prompt for safe_set |
| `prompt.custody.safe.set.action` | Write a value | text | the Action of the custody prompt for safe_set |
| `prompt.custody.safe.set.info` | Freedom Agent can't see the key or the value being written, only the size. | text | under the Action, once its (i) is clicked, on the custody prompt for safe_set |
| `prompt.custody.safe.set.row.size` | Size | text | a row’s label on the custody prompt for safe_set |
| `prompt.custody.safe.delete.title` | Safe delete | text | the title of the custody prompt for safe_delete |
| `prompt.custody.safe.delete.line` | wants to delete from its Safe | text | the line under the header (drawn with “…” after it) of the custody prompt for safe_delete |
| `prompt.custody.safe.delete.action` | Delete a value | text | the Action of the custody prompt for safe_delete |
| `prompt.custody.safe.delete.info` | Freedom Agent can't see the key of the value being deleted. | text | under the Action, once its (i) is clicked, on the custody prompt for safe_delete |
| `prompt.custody.safe.get.title` | Safe read | text | the title of the custody prompt for safe_get, safe_keys (the first safe read of a document) |
| `prompt.custody.safe.get.line` | wants to read its Safe | text | the line under the header (drawn with “…” after it) of the custody prompt for safe_get, safe_keys (the first safe read of a document) |
| `prompt.custody.safe.get.action` | Read values | text | the Action of the custody prompt for safe_get, safe_keys (the first safe read of a document) |
| `prompt.custody.safe.get.info` | If granted, reads are allowed until this page is closed or Freedom Agent lets go of the tab. | text | under the Action, once its (i) is clicked, on the custody prompt for safe_get, safe_keys (the first safe read of a document) |
| `prompt.custody.safe.get.warning.1` | If a dApp reads and displays data from its Safe **while the tab is under Freedom Agent control**, Freedom Agent may be able to view the data. | text | a line of the warning of the custody prompt for safe_get, safe_keys (the first safe read of a document) |
| `prompt.custody.safe.get.warning.2` | If this dApp displays sensitive data on-screen, it is recommended that you reject this request. | text | a line of the warning of the custody prompt for safe_get, safe_keys (the first safe read of a document) |
| `prompt.custody.files.write.title` | Write a file | text | the title of the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.line` | wants to write a file | text | the line under the header (drawn with “…” after it) of the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.action` | Write a file | text | the Action of the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.row.file` | File | text | a row’s label on the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.row.replaces` | Replaces | text | a row’s label on the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.row.type` | Type | text | a row’s label on the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.row.size` | Size | text | a row’s label on the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.row.visibility` | Visibility | text | a row’s label on the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.content` | Content | text | the heading of the content block of the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.write.replaces` | Existing file ({size}) | text | the value of the Replaces row, when the call overwrites a file, on the custody prompt for files_write, files_writeJson |
| `prompt.custody.files.delete.title` | Delete a file | text | the title of the custody prompt for files_delete |
| `prompt.custody.files.delete.line` | wants to delete a file | text | the line under the header (drawn with “…” after it) of the custody prompt for files_delete |
| `prompt.custody.files.delete.action` | Delete a file | text | the Action of the custody prompt for files_delete |
| `prompt.custody.files.delete.row.file` | File | text | a row’s label on the custody prompt for files_delete |
| `prompt.custody.files.delete.row.size` | Size | text | a row’s label on the custody prompt for files_delete |
| `prompt.custody.files.delete.row.visibility` | Visibility | text | a row’s label on the custody prompt for files_delete |
| `prompt.custody.files.rename.title` | Rename a file | text | the title of the custody prompt for files_rename |
| `prompt.custody.files.rename.line` | wants to rename one of its files | text | the line under the header (drawn with “…” after it) of the custody prompt for files_rename |
| `prompt.custody.files.rename.action` | Rename a file | text | the Action of the custody prompt for files_rename |
| `prompt.custody.files.rename.row.from` | From | text | a row’s label on the custody prompt for files_rename |
| `prompt.custody.files.rename.row.to` | To | text | a row’s label on the custody prompt for files_rename |
| `prompt.custody.files.copy.title` | Copy a file | text | the title of the custody prompt for files_copy |
| `prompt.custody.files.copy.line` | wants to copy a file | text | the line under the header (drawn with “…” after it) of the custody prompt for files_copy |
| `prompt.custody.files.copy.action` | Copy a file | text | the Action of the custody prompt for files_copy |
| `prompt.custody.files.copy.row.from` | From | text | a row’s label on the custody prompt for files_copy |
| `prompt.custody.files.copy.row.file` | File | text | a row’s label on the custody prompt for files_copy |
| `prompt.custody.files.copy.row.replaces` | Replaces | text | a row’s label on the custody prompt for files_copy |
| `prompt.custody.files.copy.row.type` | Type | text | a row’s label on the custody prompt for files_copy |
| `prompt.custody.files.copy.row.size` | Size | text | a row’s label on the custody prompt for files_copy |
| `prompt.custody.files.copy.row.visibility` | Visibility | text | a row’s label on the custody prompt for files_copy |
| `prompt.custody.files.copy.replaces` | Existing file ({size}) | text | the value of the Replaces row, when the call overwrites a file, on the custody prompt for files_copy |
| `prompt.custody.files.setVisibility.title` | Change visibility | text | the title of the custody prompt for files_setVisibility |
| `prompt.custody.files.setVisibility.line` | wants to change who can read a file | text | the line under the header (drawn with “…” after it) of the custody prompt for files_setVisibility |
| `prompt.custody.files.setVisibility.action` | Change a file's visibility | text | the Action of the custody prompt for files_setVisibility |
| `prompt.custody.files.setVisibility.row.file` | File | text | a row’s label on the custody prompt for files_setVisibility |
| `prompt.custody.files.setVisibility.row.visibility` | Visibility | text | a row’s label on the custody prompt for files_setVisibility |
| `prompt.custody.files.setVisibility.note` | A dApp can only change the visibility of its own files. | text | the standing note of the custody prompt for files_setVisibility |
| `prompt.custody.files.setPublication.title` | Record a publication | text | the title of the custody prompt for files_setPublication |
| `prompt.custody.files.setPublication.line` | wants to record a publication | text | the line under the header (drawn with “…” after it) of the custody prompt for files_setPublication |
| `prompt.custody.files.setPublication.action` | Record a publication on a file | text | the Action of the custody prompt for files_setPublication |
| `prompt.custody.files.setPublication.row.file` | File | text | a row’s label on the custody prompt for files_setPublication |
| `prompt.custody.files.setPublication.row.publication` | Publication | text | a row’s label on the custody prompt for files_setPublication |
| `prompt.storage.files.write.title` | More storage | text | the title of the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.line` | needs more storage | text | the line under the header (drawn with “…” after it) of the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.action` | Increase storage | text | the Action of the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.heading` | Storage allowance | text | the heading over the slider of the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.headingInfo` | Total dApp storage is {cap}. Raise it in the dApps pane, under Settings. | text | under the heading, once its (i) is clicked, on the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.needs` | needs {size} | text | beside the figure chosen, on the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.mark.current` | current | text | under a stop of the slider of the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.storage.files.write.mark.cap` | max | text | under a stop of the slider of the storage prompt for files_write, files_writeJson, files_copy (a write over the dapp's allowance that a higher allowance would let through (providers/files.md §8.8)) |
| `prompt.per-call.swarm.publishData.title` | Confirm publish | text | the title of the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.line` | wants to publish | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.action` | Publish a file | text | the Action of the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.info` | Uploads data to the Swarm network through your node. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.row.name` | Name | text | a row’s label on the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.row.type` | Type | text | a row’s label on the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.row.size` | Size | text | a row’s label on the per-call prompt for swarm_publishData (the call gives a name) |
| `prompt.per-call.swarm.publishData.11.title` | Confirm publish | text | the title of the per-call prompt for swarm_publishData (the call gives no name) |
| `prompt.per-call.swarm.publishData.11.line` | wants to publish | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_publishData (the call gives no name) |
| `prompt.per-call.swarm.publishData.11.action` | Publish data | text | the Action of the per-call prompt for swarm_publishData (the call gives no name) |
| `prompt.per-call.swarm.publishData.11.info` | Uploads data to the Swarm network through your node. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_publishData (the call gives no name) |
| `prompt.per-call.swarm.publishData.11.row.type` | Type | text | a row’s label on the per-call prompt for swarm_publishData (the call gives no name) |
| `prompt.per-call.swarm.publishData.11.row.size` | Size | text | a row’s label on the per-call prompt for swarm_publishData (the call gives no name) |
| `prompt.per-call.swarm.publishFiles.title` | Confirm publish | text | the title of the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.line` | wants to publish | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.action` | Publish files | text | the Action of the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.info` | Uploads these files to the Swarm network through your node. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.row.files` | Files | text | a row’s label on the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.row.paths` | Paths | text | a row’s label on the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.row.index` | Index | text | a row’s label on the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishFiles.row.size` | Size | text | a row’s label on the per-call prompt for swarm_publishFiles |
| `prompt.per-call.swarm.publishChunk.title` | Confirm publish | text | the title of the per-call prompt for swarm_publishChunk |
| `prompt.per-call.swarm.publishChunk.line` | wants to publish | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_publishChunk |
| `prompt.per-call.swarm.publishChunk.action` | Publish a chunk | text | the Action of the per-call prompt for swarm_publishChunk |
| `prompt.per-call.swarm.publishChunk.info` | Uploads data to the Swarm network through your node. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_publishChunk |
| `prompt.per-call.swarm.publishChunk.row.type` | Type | text | a row’s label on the per-call prompt for swarm_publishChunk |
| `prompt.per-call.swarm.publishChunk.row.size` | Size | text | a row’s label on the per-call prompt for swarm_publishChunk |
| `prompt.per-call.swarm.createFeed.title` | Confirm feed | text | the title of the per-call prompt for swarm_createFeed |
| `prompt.per-call.swarm.createFeed.line` | wants to create a Feed | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_createFeed |
| `prompt.per-call.swarm.createFeed.action` | Create a Feed | text | the Action of the per-call prompt for swarm_createFeed |
| `prompt.per-call.swarm.createFeed.info` | Creates a static address that points to this dApp's latest content. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_createFeed |
| `prompt.per-call.swarm.createFeed.row.feed` | Feed | text | a row’s label on the per-call prompt for swarm_createFeed |
| `prompt.per-call.swarm.updateFeed.title` | Confirm feed | text | the title of the per-call prompt for swarm_updateFeed |
| `prompt.per-call.swarm.updateFeed.line` | wants to update a Feed | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_updateFeed |
| `prompt.per-call.swarm.updateFeed.action` | Update a Feed | text | the Action of the per-call prompt for swarm_updateFeed |
| `prompt.per-call.swarm.updateFeed.info` | Points the Feed at this reference, so the Feed's address shows the new content. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_updateFeed |
| `prompt.per-call.swarm.updateFeed.row.feed` | Feed | text | a row’s label on the per-call prompt for swarm_updateFeed |
| `prompt.per-call.swarm.updateFeed.row.reference` | Reference | text | a row’s label on the per-call prompt for swarm_updateFeed |
| `prompt.per-call.swarm.writeFeedEntry.title` | Confirm feed | text | the title of the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeFeedEntry.line` | wants to write to a Feed | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeFeedEntry.action` | Write a Feed entry | text | the Action of the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeFeedEntry.info` | Adds this data to the Feed as a new entry. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeFeedEntry.row.feed` | Feed | text | a row’s label on the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeFeedEntry.row.index` | Index | text | a row’s label on the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeFeedEntry.row.size` | Size | text | a row’s label on the per-call prompt for swarm_writeFeedEntry |
| `prompt.per-call.swarm.writeSingleOwnerChunk.title` | Confirm signing | text | the title of the per-call prompt for swarm_writeSingleOwnerChunk |
| `prompt.per-call.swarm.writeSingleOwnerChunk.line` | wants to sign a chunk | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_writeSingleOwnerChunk |
| `prompt.per-call.swarm.writeSingleOwnerChunk.action` | Sign a chunk | text | the Action of the per-call prompt for swarm_writeSingleOwnerChunk |
| `prompt.per-call.swarm.writeSingleOwnerChunk.info` | Signs data with this dApp's signing identity and publishes it, so others can verify who published it. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_writeSingleOwnerChunk |
| `prompt.per-call.swarm.writeSingleOwnerChunk.row.identifier` | Identifier | text | a row’s label on the per-call prompt for swarm_writeSingleOwnerChunk |
| `prompt.per-call.swarm.writeSingleOwnerChunk.row.size` | Size | text | a row’s label on the per-call prompt for swarm_writeSingleOwnerChunk |
| `prompt.per-call.swarm.getSigningIdentity.title` | Confirm signing | text | the title of the per-call prompt for swarm_getSigningIdentity |
| `prompt.per-call.swarm.getSigningIdentity.line` | wants to read its signing identity | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_getSigningIdentity |
| `prompt.per-call.swarm.getSigningIdentity.action` | Read the signing identity | text | the Action of the per-call prompt for swarm_getSigningIdentity |
| `prompt.per-call.swarm.getSigningIdentity.info` | Tells the dApp the public address of its own signing identity. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_getSigningIdentity |
| `prompt.per-call.swarm.sendPss.title` | Confirm message | text | the title of the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.line` | wants to send a message | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.action` | Send a private message | text | the Action of the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.info` | Sends this data over Swarm to one recipient, encrypted for them. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.row.topic` | Topic | text | a row’s label on the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.row.recipient` | Recipient | text | a row’s label on the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.row.targets` | Targets | text | a row’s label on the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendPss.row.size` | Size | text | a row’s label on the per-call prompt for swarm_sendPss |
| `prompt.per-call.swarm.sendGsoc.title` | Confirm message | text | the title of the per-call prompt for swarm_sendGsoc |
| `prompt.per-call.swarm.sendGsoc.line` | wants to send a message | text | the line under the header (drawn with “…” after it) of the per-call prompt for swarm_sendGsoc |
| `prompt.per-call.swarm.sendGsoc.action` | Broadcast a message | text | the Action of the per-call prompt for swarm_sendGsoc |
| `prompt.per-call.swarm.sendGsoc.info` | Sends this data over Swarm to everyone listening on the topic. Spends your Swarm postage. | text | under the Action, once its (i) is clicked, on the per-call prompt for swarm_sendGsoc |
| `prompt.per-call.swarm.sendGsoc.row.topic` | Topic | text | a row’s label on the per-call prompt for swarm_sendGsoc |
| `prompt.per-call.swarm.sendGsoc.row.size` | Size | text | a row’s label on the per-call prompt for swarm_sendGsoc |
| `prompt.per-call.radicle.seed.title` | Confirm seeding | text | the title of the per-call prompt for radicle_seed |
| `prompt.per-call.radicle.seed.line` | wants to seed a repository | text | the line under the header (drawn with “…” after it) of the per-call prompt for radicle_seed |
| `prompt.per-call.radicle.seed.action` | Seed a repository | text | the Action of the per-call prompt for radicle_seed |
| `prompt.per-call.radicle.seed.info` | Keeps a copy of this repository on your node, shares it with other peers and fetches its updates. Uses your device's storage and bandwidth. | text | under the Action, once its (i) is clicked, on the per-call prompt for radicle_seed |
| `prompt.per-call.radicle.seed.row.repository` | Repository | text | a row’s label on the per-call prompt for radicle_seed |
| `prompt.per-call.radicle.unseed.title` | Confirm unseeding | text | the title of the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.unseed.line` | wants to unseed a repository | text | the line under the header (drawn with “…” after it) of the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.unseed.action` | Unseed a repository | text | the Action of the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.unseed.info` | Your node stops sharing this repository and stops fetching its updates. | text | under the Action, once its (i) is clicked, on the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.unseed.row.repository` | Repository | text | a row’s label on the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.unseed.infoWhenSeededByHand` | This dApp did not seed this repository, so unseeding it always asks. |  | added to the Action’s (i) when the dApp did not seed the repository (the user seeded it by hand, or another dApp did), on the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.unseed.info.seededByHand` | Your node stops sharing this repository and stops fetching its updates. This dApp did not seed this repository, so unseeding it always asks. | text | under the Action, once its (i) is clicked, when the dApp did not seed the repository (the user seeded it by hand, or another dApp did): the two joined by a space, on the per-call prompt for radicle_unseed |
| `prompt.per-call.radicle.createIssue.title` | Confirm issue | text | the title of the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.line` | wants to open an issue as you | text | the line under the header (drawn with “…” after it) of the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.action` | Open an issue | text | the Action of the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.info` | Opens an issue on the repository, signed with your Radicle identity. It can't be recalled once announced. | text | under the Action, once its (i) is clicked, on the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.row.repository` | Repository | text | a row’s label on the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.row.title` | Title | text | a row’s label on the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.row.labels` | Labels | text | a row’s label on the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.createIssue.content` | Description | text | the heading of the content block of the per-call prompt for radicle_createIssue |
| `prompt.per-call.radicle.commentIssue.title` | Confirm comment | text | the title of the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.line` | wants to comment as you | text | the line under the header (drawn with “…” after it) of the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.action` | Comment on an issue | text | the Action of the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.info` | Posts a comment on the issue, signed with your Radicle identity. It can't be recalled once announced. | text | under the Action, once its (i) is clicked, on the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.row.repository` | Repository | text | a row’s label on the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.row.issue` | Issue | text | a row’s label on the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.row.in-reply-to` | In reply to | text | a row’s label on the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.commentIssue.content` | Comment | text | the heading of the content block of the per-call prompt for radicle_commentIssue |
| `prompt.per-call.radicle.editIssueState.title` | Confirm change | text | the title of the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.editIssueState.line` | wants to change an issue as you | text | the line under the header (drawn with “…” after it) of the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.editIssueState.action` | Change an issue's state | text | the Action of the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.editIssueState.info` | Changes an issue's state, signed with your Radicle identity. The change can't be recalled once announced. | text | under the Action, once its (i) is clicked, on the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.editIssueState.row.repository` | Repository | text | a row’s label on the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.editIssueState.row.issue` | Issue | text | a row’s label on the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.editIssueState.row.new-state` | New state | text | a row’s label on the per-call prompt for radicle_editIssueState |
| `prompt.per-call.radicle.commentPatch.title` | Confirm comment | text | the title of the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.line` | wants to comment as you | text | the line under the header (drawn with “…” after it) of the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.action` | Comment on a patch | text | the Action of the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.info` | Posts a comment on a patch, signed with your Radicle identity. It can't be recalled once announced. | text | under the Action, once its (i) is clicked, on the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.row.repository` | Repository | text | a row’s label on the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.row.patch` | Patch | text | a row’s label on the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.row.revision` | Revision | text | a row’s label on the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle.commentPatch.content` | Comment | text | the heading of the content block of the per-call prompt for radicle_commentPatch |
| `prompt.per-call.radicle:signing.other.title` | Confirm write | text | the title of the per-call prompt for a radicle:signing method with no entry of its own (a signed write the host's provider has and this registry does not list) |
| `prompt.per-call.radicle:signing.other.line` | wants to write as you | text | the line under the header (drawn with “…” after it) of the per-call prompt for a radicle:signing method with no entry of its own (a signed write the host's provider has and this registry does not list) |
| `prompt.per-call.radicle:signing.other.action` | {method} | text | the Action of the per-call prompt for a radicle:signing method with no entry of its own (a signed write the host's provider has and this registry does not list) |
| `prompt.per-call.radicle:signing.other.row.repository` | Repository | text | a row’s label on the per-call prompt for a radicle:signing method with no entry of its own (a signed write the host's provider has and this registry does not list) |
| `prompt.per-call.radicle:signing.other.content` | Parameters | text | the heading of the content block of the per-call prompt for a radicle:signing method with no entry of its own (a signed write the host's provider has and this registry does not list) |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached prompts; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
| `unlock/touch-id-failed` | The unlock prompt’s error line after Touch ID fails (“Touch ID failed”, or the system’s own words). | It needs the system’s Touch ID sheet, which the harness cannot answer. The same line is captured after a wrong password (unlock/for-call-error). |
<!-- /generated:unreached -->
