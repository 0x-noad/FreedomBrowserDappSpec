# Elsewhere

How to read this: [`README.md`](README.md).

## 1. What it is

What the dApps work shows outside its own surfaces. It is four small
things, each in a part of the host that is otherwise the host's own:

- the **dApps** tab of the sidebar, which opens the dApps pane (§3.1);
- the Wallet tab's **Swarm Permissions** screen, when it is opened for
  an added dApp (§3.2);
- the host's own connect screens for Swarm and Radicle, which a site
  without a record still gets (§3.3);
- Freedom Agent's approval card, when the Agent asks to add or replace a
  file in the shared folder (§3.4).

Each subsection of §3 says how its part is reached. Of everything else
on those screens this description says nothing: it is the host's own, is
not specified, and its words are not in the catalogue.

Ruled by `SPEC.md` §10.2 (where the pane lives) and §10.7 (the tab
before an identity exists), §10.6 (the shipped management screens),
§6.14 (the shipped providers' own screens) and §9.1 (Freedom Agent's
access to shared files); by `providers/swarm.md` §9.3 and §4, by
`providers/radicle.md` §4 (it has no section for the sidebar), and by
`providers/files.md` §9.4 and §9.5. `providers/safe.md` §9.4 says
"None": Safe shows nothing outside the surfaces of `SPEC.md` §10. Those
say why; this says what is shown.

## 2. States

<!-- generated:states elsewhere; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `other/tabs-dapps` | The sidebar’s tabs with dApps chosen: Wallet, Nodes, dApps, Settings | [page](../mocks/other/tabs-dapps.html) | [dark](../mocks/other/tabs-dapps.dark.png), [light](../mocks/other/tabs-dapps.light.png) |
| `other/tabs` | The sidebar’s tabs with Wallet chosen: dApps is the third of four | [page](../mocks/other/tabs.html) | [dark](../mocks/other/tabs.dark.png), [light](../mocks/other/tabs.light.png) |
| `other/swarm-permissions-added` | The Wallet tab’s Swarm Permissions for an added dApp: Managed in dApps and Open dApp details, in place of the switches, the identity and Disconnect | [page](../mocks/other/swarm-permissions-added.html) | [dark](../mocks/other/swarm-permissions-added.dark.png), [light](../mocks/other/swarm-permissions-added.light.png) |
| `other/tabs-no-vault` | The sidebar’s tabs on a profile with no wallet vault: Wallet and dApps alone | [page](../mocks/other/tabs-no-vault.html) | [dark](../mocks/other/tabs-no-vault.dark.png), [light](../mocks/other/tabs-no-vault.light.png) |
| `other/swarm-connect` | Swarm Access, upstream’s connect screen: what a site without a record still gets | [page](../mocks/other/swarm-connect.html) | [dark](../mocks/other/swarm-connect.dark.png), [light](../mocks/other/swarm-connect.light.png) |
| `other/radicle-connect` | Connect Radicle node?, upstream’s consent screen: what a site without a record still gets | [page](../mocks/other/radicle-connect.html) | [dark](../mocks/other/radicle-connect.dark.png), [light](../mocks/other/radicle-connect.light.png) |
| `other/agent-add-file` | Freedom Agent’s approval card: Add “from-agent.txt” to the dApp shared folder? | [page](../mocks/other/agent-add-file.html) | [dark](../mocks/other/agent-add-file.dark.png), [light](../mocks/other/agent-add-file.light.png) |
| `other/agent-replace-file` | Freedom Agent’s approval card: Replace “from-agent.txt” in the dApp shared folder? | [page](../mocks/other/agent-replace-file.html) | [dark](../mocks/other/agent-replace-file.dark.png), [light](../mocks/other/agent-replace-file.light.png) |
<!-- /generated:states -->

## 3. Elements

### 3.1 The sidebar's tabs

The sidebar's tab bar holds one tab of the dApps work, **dApps**
(`sidebar-tab-dapps`), whose word is "dApps" (`pane.tab`). It stands
beside the host's own tabs (`SPEC.md` §10.2). In the reference pages the
bar reads, in order:

| The host has | Tabs |
|---|---|
| a wallet vault | Wallet, Nodes, dApps, Settings |
| no wallet vault | Wallet, dApps |

The tab is there before any identity exists (`SPEC.md` §10.2, §10.7):
the two tabs of the host that need a vault are absent, not greyed, and
the dApps tab is not among them. Freedom's wallet vault is the identity
vault of `SPEC.md` §6.11, so under the second bar no identity exists and
the dApps tab shows the pane's create identity screen alone (`pane.md`
§3.3). The tab has no tooltip and no accessible name beyond its word,
and nothing marks it for a dApp's state: the address-bar indicator does
that (`pane.md` §3.1).

The reference pages of the pane, of the sheets and of the prompts show
the second bar over a pane at rest. They were captured on a profile with
no wallet vault and an identity that stands in for one in the gallery's
runs alone (`mocks/index.json`, the note of `other/tabs-dapps`); outside
those runs Freedom never shows the two together.

### 3.2 Swarm Permissions, for an added dApp

The host's own screen for one site's Swarm permissions, in the sidebar's
Wallet tab. It is reached from the Wallet tab's Swarm row for the
fronted tab's site, by a click on that row; the row is the host's and is
the same for an added dApp as for any site (`providers/swarm.md` §9.3).

Opened for an added dApp, the screen holds, from the top:

1. the host's own head of the screen: its way back and its title;
2. the site, as the host names it on this screen for any site: for a
   dApp, its key;
3. one section of the dApps work (`swarm-perms-dapp-section`):
   - the heading "Managed in dApps" (`other.swarm.managed`);
   - the line "{name} is an added dApp. Its Swarm access, along with
     everything else it was granted, is managed on its details page."
     (`other.swarm.managed.text`), {name} being the dApp's name, its key
     where it has none;
   - the button "Open dApp details" (`other.swarm.managed.open`,
     `swarm-perms-dapp-open`).

Nothing else is on the screen. Everything the host shows there for a
site that is not an added dApp is absent, not greyed: its switches, what
the site declares, the publisher identity, and its control that
disconnects the site (`SPEC.md` §10.6). The section has no tooltip and
names no state of the dApp.

Radicle has no such screen in the host (`SPEC.md` §10.6), so nothing of
the dApps work is shown for it.

### 3.3 The host's connect screens

A site without a record that asks for the Swarm connection
(`swarm_requestAccess`) or the Radicle connection
(`radicle_requestAccess`) gets the host's own connect screen for that
provider, as it did before the dApps work (`SPEC.md` §6.14,
`providers/swarm.md` §4, `providers/radicle.md` §4). The two reference
pages show the screens as Freedom draws them, headed "Swarm Access" and
"Connect Radicle node?".

Nothing on either screen is the dApps work's, and nothing on it is
specified here. What the dApps work relies on is this:

- **Who gets it.** Only a site with no record. An added dApp never sees
  it: its request opens the consent sheet with the manifest's rows of
  that provider (`SPEC.md` §6.14).
- **It is not a dApp prompt** (`SPEC.md` §10.2). It is not drawn in the
  dApps pane, has none of a sheet's parts, and the host does not switch
  the sidebar to the dApps tab for it.
- **What allowing does.** The host writes the connection in that
  provider's own store. The site gets no record: it is not added, the
  pane's list and `freedom://dapps` do not list it, and its Swarm
  Permissions screen is the host's own (§5). What such a site publishes
  is listed on `freedom://files` under the site's address, "{address}
  (not added)" (`files.author.unknown`; `files.md` §3.3).

### 3.4 Freedom Agent's approval card

Freedom Agent asks before each file it adds to the shared folder
(`providers/files.md` §9.4), on the card it uses for every approval, in
its own panel. The card is shown while an add of the Agent waits, which
needs **Agent can add shared files** switched on in the pane's Settings
(`dapps-toggle-agent-add`). Every add is asked, one card for one file:
no setting of the Agent's own answers it.

On that card three parts are the dApps work's, in this order:

1. **The question** (`agent-approval-action`). "Add “{name}” to the dApp
   shared folder?" (`other.agent.add`); or, when a file of that name by
   the Agent is already in the shared folder, "Replace “{name}” in the
   dApp shared folder?" (`other.agent.replace`). {name} is the file's
   name as the Agent gave it.
2. **The facts** (`agent-approval-origin`), under the question. "{type}
   · {size}. Added as author “agent” to the shared folder in
   freedom://files; every dApp you granted shared read can see it."
   (`other.agent.facts`); when the file replaces one, the same line
   with one sentence more at its end, "{type} · {size}. Added as author
   “agent” to the shared folder in freedom://files; every dApp you
   granted shared read can see it. This replaces a file Agent added
   earlier." (`other.agent.facts.replace`). {type} is the type the Agent
   gave for the file. {size} is the size of what it would write, in B,
   KB, MB, GB or TB in powers of 1024, with up to two decimals
   (`format.size`, as the pane's figures). The address in the line is
   words, not a link.
3. **The button that approves** (`agent-approval-approve`): "Add file"
   (`other.agent.add.button`), or "Replace file"
   (`other.agent.replace.button`) when the file replaces one.

The rest of the card is the host's: its heading, its line of status, the
button that refuses and the button that stops the Agent's task. In the
reference pages they read "Approval needed", "Agent is waiting", "Don’t
allow" and "Stop task", and none has an id. The card offers no way to
approve every later add at once.

## 4. Controls

"Unlock" says whether the control first asks for the identity to be
unlocked when it is locked. "Log" names the session log's line by its id
in the catalogue. The last two rows are the host's own controls, which
have no id in the reference pages; they are here for what they do to an
add.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `sidebar-tab-dapps` | dApps (`pane.tab`) | Shows the dApps pane in the sidebar, in place of what the tab chosen before showed. What the pane then holds is `pane.md`'s | no | none | nothing | present whenever the sidebar shows its tabs, with or without a vault |
| `swarm-perms-dapp-open` | Open dApp details (`other.swarm.managed.open`) | Opens the dApp's details page, `freedom://dapps/<key>`, in a tab, and closes the Swarm Permissions screen: the Wallet tab is as it was before the screen | no | none | nothing | absent, with its section, when the screen is opened for a site that is not an added dApp |
| `agent-approval-approve` | "Add file" (`other.agent.add.button`); "Replace file" (`other.agent.replace.button`) when a file of that name by the Agent is already in the shared folder | Lets the Agent write the file to the shared folder as author `agent`, always shared: a new file, or in place of the Agent's own file of that name and of no one else's. The card goes. When the Files provider then refuses the file (§5), nothing is written and the Agent is told why | no: an add needs no unlock once the session has had its first, and before that no card is shown (§5) | none: the card is the question | an entry "added" (`log.entry.agent.added`) of Freedom Agent's, under its conversation's line (`log.line.agent.conversation`), with the file's author, name, type and size (`SPEC.md` §6.12; `log.md` §3.4.9); nothing when the provider refuses the file | on any other approval of the Agent the button has the host's own label; the card is on screen only while an action of the Agent waits |
| the host's button that refuses ("Don’t allow") | the host's | Refuses the add: nothing is written and the Agent is told the user did not approve. The card goes | no | none | nothing | as the card |
| the host's button that stops the task ("Stop task") | the host's | Stops the Agent's task: the add is not made and nothing is written. The card goes | no | none | nothing | as the card |

## 5. By state

- **No wallet vault.** The tab bar holds Wallet and dApps alone (§3.1).
  The Wallet tab shows the host's own first screen; the dApps tab shows
  the pane's create identity screen (`pane.md` §3.3), since no identity
  exists.
- **Swarm Permissions for a site that is not an added dApp.** The
  section of §3.2 is absent and the screen is the host's own, with all
  the host shows there.
- **Swarm Permissions while the identity is locked.** The reference
  implementation shows the host's own unlock screen first, for an added
  dApp as for any site, and the Swarm Permissions screen once it is
  answered. That step is the host's; no reference page holds it.
- **An added dApp with no Swarm connection.** The Wallet tab has no
  Swarm row for it, so the screen is not reached. No reference page
  holds this.
- **An added dApp asks for a provider's connection.** No connect screen:
  the consent sheet (§3.3).
- **The Agent's file replaces one.** The question, the facts and the
  button of §3.4 take their second wording. Only a file whose author is
  the Agent is replaced; a file of that name by a dApp or by the user is
  no reason for it, and stays.
- **Agent can add shared files switched off.** The Agent has no tool
  that adds, so no such card is shown (`providers/files.md` §9.4).
- **Before the first unlock of a session.** The Agent's tools fail
  `locked` and no card is shown; the Agent cannot raise the unlock
  prompt (`providers/files.md` §9.4). No reference page holds this.
- **Locked after the first unlock.** The card is shown and approving
  adds the file: nothing on the card asks for the unlock.
- **An add the Files provider refuses** (a name or a type it does not
  take, a file too large, a pool that is full; `providers/files.md` §7).
  The card is shown all the same, with the name and the type as the
  Agent gave them. The refusal comes after the card is approved, to the
  Agent, in its conversation; nothing is written and the session log
  gains no entry. No reference page holds this.
- **The add refused, or the task stopped.** Nothing is written, the
  session log gains no entry, and the card goes (§4).
- **Several adds.** Each has its own card, one at a time, in the order
  the Agent asked.

## 6. The host's own

Beyond `README.md`'s general list: which tabs the host's sidebar has
beside dApps, their words, and where among them the dApps tab stands;
how the chosen tab is marked; the whole of the Swarm Permissions screen
but its one section, and how it is reached; the whole of the two connect
screens; the whole of the Agent's approval card but its three parts,
where those parts sit on it, and everything the Agent's panel shows
around it; and which tab a details page opens in.

The reference pages also draw these, which bind no host: a line under
the chosen tab; a button that closes the sidebar after the tabs; "Back"
and the title "Swarm Permissions" at the head of that screen; the
heading "Managed in dApps" in capitals; **Open dApp details** as an
outlined button; the connect screens over the whole sidebar, its tabs
included; a shield glyph on the Agent's card, its two buttons side by
side over the line of status, and the button that approves greyed for a
moment when the card follows another approval. While a confirmation on
a wallet device waits, the reference implementation greys every tab of
the bar, dApps among them, and gives each a tooltip of the host's. In a
private window it shows neither the tab bar nor the dApps pane;
`SPEC.md` §3.5 rules only that `window.dapp` is absent there.

One more of the host's screens carries words the reference
implementation added. A site without a record keeps the host's own
screen for a Radicle unseed (`providers/radicle.md` §9.5); when the
repository is not one that site seeded, its line says so and the screen
is shown whatever the site's auto-approve says, as the prompt of an
added dApp is (`prompts.md` §3.2). The words are not in the catalogue
and no reference page holds the screen: it is the host's, and no host
need show them.

The reference implementation shows nothing of the dApps work in any
other place: no entry in the application's menu or in a page's menu,
nothing on the home page, no toast or system notification, and nothing
on the browser's Settings page. A way in from one of those is not
specified.

## 7. Words

<!-- generated:strings elsewhere; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `pane.tab` | dApps | text | the sidebar’s tab that opens the pane; also the header of the pane’s list section |
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `other.swarm.managed` | Managed in dApps | text | the Wallet tab’s Swarm Permissions screen for an added dApp: the heading of the section that stands in place of the switches, the identity and Disconnect |
| `other.swarm.managed.text` | {name} is an added dApp. Its Swarm access, along with everything else it was granted, is managed on its details page. | text | under that heading |
| `other.swarm.managed.open` | Open dApp details | text | the button under it |
| `other.agent.add` | Add “{name}” to the dApp shared folder? | text | the question on Freedom Agent’s approval card, when the Agent asks to add a file to the shared folder |
| `other.agent.replace` | Replace “{name}” in the dApp shared folder? | text | that question when a file of that name by the Agent is already there |
| `other.agent.facts` | {type} · {size}. Added as author “agent” to the shared folder in freedom://files; every dApp you granted shared read can see it. | text | under the question: the file’s type and size, then what approving does; the size as the pane’s figures are written (`format.size`) |
| `other.agent.facts.replace` | {type} · {size}. Added as author “agent” to the shared folder in freedom://files; every dApp you granted shared read can see it. This replaces a file Agent added earlier. | text | that line when the file replaces one; the size as the pane’s figures are written (`format.size`) |
| `other.agent.add.button` | Add file | text | the button that approves, when the Agent adds a file |
| `other.agent.replace.button` | Replace file | text | that button when the file replaces one |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached elsewhere; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
<!-- /generated:unreached -->
