# The indicator and the dApps pane

How to read this: [`README.md`](README.md).

## 1. What it is

Two surfaces that show one thing: the **state** of the tab in front
(`SPEC.md` §10.1).

The **indicator** is the label "dApp" in the address bar of every tab
whose page is on a dapp scheme (`SPEC.md` §3.1) or, while the developer
setting is on, on a `dev:` origin (§3.6). No other tab has it. It is
drawn in the colour of the tab's state, and a click on it opens the pane.

The **dApps pane** is a tab of the host's sidebar. It holds the
**banner**, which gives the state of the tab in front in words and
carries that dApp's own buttons, and under it five sections: Summary,
dApps, Activity log, Settings and Developer settings. While no identity
exists, and before the first unlock of a session, one screen stands in
place of all of it (§3.3). The pane is reached:

- by the sidebar's tab **dApps** (`sidebar-tab-dapps`);
- by the indicator (`dapp-indicator`), which opens the sidebar on that
  tab;
- by itself: the host opens the sidebar on that tab when a sheet or a
  prompt arrives for the tab in front (a consent sheet, a prompt for a
  call, the unlock prompt, Remove dApp), and when the dApp in that tab
  asks for permissions while no identity exists. A notice never opens
  it: a notice is opened by the indicator or by the banner (§4).

It opens as it was left: the banner for the tab in front, and each
section open or collapsed as the profile keeps it (§4).

Every sheet, notice and prompt of a dApp is drawn in the sidebar with
this tab chosen. Their contents are other descriptions' (`sheets.md`,
`prompts.md`); §3.10 says where they sit and what they leave of the
pane. The lines of the Activity log are described in `log.md` (its
§3.4); §3.8 says what the pane's section holds. The sidebar's tab bar
is described in `elsewhere.md` (its §3.1). The other descriptions rest
on this one for the indicator, the banner, the five headers and their
controls.

Ruled by `SPEC.md` §10.1 (the indicator, the states and their colours),
§10.2 (the pane), §10.7 (no identity, sealed and locked), §10.8 (the
development realm and the **DEV** tag), §3.6 (the developer setting),
§6.9 (pausing), §6.11 (the identity vault and what its lock gates),
§6.12 (the session log), §9.1 (Freedom Agent's two switches), §12.2
(wording) and §12.4 (a provider that is unavailable); and by
`providers/files.md` §8.1 (the pool and its cap). Those say why; this
says what is on the two surfaces.

## 2. States

<!-- generated:states pane; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `indicator/hidden` | Indicator: no label on a site that is on no dapp scheme | [page](../mocks/indicator/hidden.html) | [dark](../mocks/indicator/hidden.dark.png), [light](../mocks/indicator/hidden.light.png) |
| `indicator/not-a-dapp` | Indicator: grey, Not a dApp: a dapp-scheme site with no manifest | [page](../mocks/indicator/not-a-dapp.html) | [dark](../mocks/indicator/not-a-dapp.dark.png), [light](../mocks/indicator/not-a-dapp.light.png) |
| `indicator/not-connected` | Indicator: yellow, Not connected: a dApp that is not added | [page](../mocks/indicator/not-connected.html) | [dark](../mocks/indicator/not-connected.dark.png), [light](../mocks/indicator/not-connected.light.png) |
| `indicator/action-required` | Indicator: orange, Action required: a request of this tab waits | [page](../mocks/indicator/action-required.html) | [dark](../mocks/indicator/action-required.dark.png), [light](../mocks/indicator/action-required.light.png) |
| `indicator/connected` | Indicator: purple, Connected | [page](../mocks/indicator/connected.html) | [dark](../mocks/indicator/connected.dark.png), [light](../mocks/indicator/connected.light.png) |
| `indicator/paused` | Indicator: yellow, Paused | [page](../mocks/indicator/paused.html) | [dark](../mocks/indicator/paused.dark.png), [light](../mocks/indicator/paused.light.png) |
| `indicator/agent` | Indicator: blue, Agent in control | [page](../mocks/indicator/agent.html) | [dark](../mocks/indicator/agent.dark.png), [light](../mocks/indicator/agent.light.png) |
| `indicator/provider-unavailable` | Indicator: red, Provider unavailable | [page](../mocks/indicator/provider-unavailable.html) | [dark](../mocks/indicator/provider-unavailable.dark.png), [light](../mocks/indicator/provider-unavailable.light.png) |
| `indicator/update-waiting` | Indicator: orange, Update waiting | [page](../mocks/indicator/update-waiting.html) | [dark](../mocks/indicator/update-waiting.dark.png), [light](../mocks/indicator/update-waiting.light.png) |
| `indicator/key-change` | Indicator: red, Signing key changed | [page](../mocks/indicator/key-change.html) | [dark](../mocks/indicator/key-change.dark.png), [light](../mocks/indicator/key-change.light.png) |
| `indicator/error-reading` | Indicator: red, Error reading this dApp | [page](../mocks/indicator/error-reading.html) | [dark](../mocks/indicator/error-reading.dark.png), [light](../mocks/indicator/error-reading.light.png) |
| `indicator/update-freedom` | Indicator: red, Update Freedom: the manifest asks for a newer specification | [page](../mocks/indicator/update-freedom.html) | [dark](../mocks/indicator/update-freedom.dark.png), [light](../mocks/indicator/update-freedom.light.png) |
| `indicator/locked` | Indicator: orange, Locked: an added dApp before the first unlock of the session | [page](../mocks/indicator/locked.html) | [dark](../mocks/indicator/locked.dark.png), [light](../mocks/indicator/locked.light.png) |
| `indicator/identity-needed` | Indicator: orange, Identity needed: a dApp, and no identity exists | [page](../mocks/indicator/identity-needed.html) | [dark](../mocks/indicator/identity-needed.dark.png), [light](../mocks/indicator/identity-needed.light.png) |
| `indicator/dev-connected` | Indicator: a dev: tab, Connected (the label is the same as on any dApp) | [page](../mocks/indicator/dev-connected.html) | [dark](../mocks/indicator/dev-connected.dark.png), [light](../mocks/indicator/dev-connected.light.png) |
| `indicator/narrow` | Indicator: the letter d alone, on a window 720 px wide or less | [page](../mocks/indicator/narrow.html) | [dark](../mocks/indicator/narrow.dark.png), [light](../mocks/indicator/narrow.light.png) |
| `pane/banner-not-a-dapp-web` | Banner: Not a dApp, on an ordinary web page (the state row alone) | [page](../mocks/pane/banner-not-a-dapp-web.html) | [dark](../mocks/pane/banner-not-a-dapp-web.dark.png), [light](../mocks/pane/banner-not-a-dapp-web.light.png) |
| `pane/banner-not-a-dapp` | Banner: Not a dApp: the state row alone, no dApp named and no buttons | [page](../mocks/pane/banner-not-a-dapp.html) | [dark](../mocks/pane/banner-not-a-dapp.dark.png), [light](../mocks/pane/banner-not-a-dapp.light.png) |
| `pane/banner-not-connected` | Banner: Not connected: Add; Details, Pause and Files disabled | [page](../mocks/pane/banner-not-connected.html) | [dark](../mocks/pane/banner-not-connected.dark.png), [light](../mocks/pane/banner-not-connected.light.png) |
| `pane/banner-action-required` | Banner: Action required: Show brings the sheet back | [page](../mocks/pane/banner-action-required.html) | [dark](../mocks/pane/banner-action-required.dark.png), [light](../mocks/pane/banner-action-required.light.png) |
| `pane/banner-connected` | Banner: Connected: no helper line and no action; Details, Pause and Files enabled | [page](../mocks/pane/banner-connected.html) | [dark](../mocks/pane/banner-connected.dark.png), [light](../mocks/pane/banner-connected.light.png) |
| `pane/banner-paused` | Banner: Paused: the Pause button is now Resume (a play icon) | [page](../mocks/pane/banner-paused.html) | [dark](../mocks/pane/banner-paused.dark.png), [light](../mocks/pane/banner-paused.light.png) |
| `pane/banner-agent` | Banner: Agent in control: no helper line and no action | [page](../mocks/pane/banner-agent.html) | [dark](../mocks/pane/banner-agent.dark.png), [light](../mocks/pane/banner-agent.light.png) |
| `pane/banner-provider-unavailable` | Banner: Provider unavailable: the helper line names the provider | [page](../mocks/pane/banner-provider-unavailable.html) | [dark](../mocks/pane/banner-provider-unavailable.dark.png), [light](../mocks/pane/banner-provider-unavailable.light.png) |
| `pane/banner-update-waiting` | Banner: Update waiting: Review opens the notice | [page](../mocks/pane/banner-update-waiting.html) | [dark](../mocks/pane/banner-update-waiting.dark.png), [light](../mocks/pane/banner-update-waiting.light.png) |
| `pane/banner-key-change` | Banner: Signing key changed: Review opens the warning | [page](../mocks/pane/banner-key-change.html) | [dark](../mocks/pane/banner-key-change.dark.png), [light](../mocks/pane/banner-key-change.light.png) |
| `pane/banner-error-reading` | Banner: Error reading this dApp: the helper line, and Review opens Update failed | [page](../mocks/pane/banner-error-reading.html) | [dark](../mocks/pane/banner-error-reading.dark.png), [light](../mocks/pane/banner-error-reading.light.png) |
| `pane/banner-update-freedom` | Banner: Update Freedom, on a dApp that is not added: no Add | [page](../mocks/pane/banner-update-freedom.html) | [dark](../mocks/pane/banner-update-freedom.dark.png), [light](../mocks/pane/banner-update-freedom.light.png) |
| `pane/banner-dev-connected` | Banner: a dev: dApp, Connected: the DEV tag beside its name, and on the Developer settings header | [page](../mocks/pane/banner-dev-connected.html) | [dark](../mocks/pane/banner-dev-connected.dark.png), [light](../mocks/pane/banner-dev-connected.light.png) |
| `pane/rest-empty` | At rest on a new profile: no dApps, an empty Activity log, Settings and Developer settings collapsed | [page](../mocks/pane/rest-empty.html) | [dark](../mocks/pane/rest-empty.dark.png), [light](../mocks/pane/rest-empty.light.png) |
| `pane/sections-collapsed` | Every section collapsed: five headers under the banner | [page](../mocks/pane/sections-collapsed.html) | [dark](../mocks/pane/sections-collapsed.dark.png), [light](../mocks/pane/sections-collapsed.light.png) |
| `pane/settings` | Settings: both Agent switches off, Total dApp storage at 8 GB, Dismissed messages | [page](../mocks/pane/settings.html) | [dark](../mocks/pane/settings.dark.png), [light](../mocks/pane/settings.light.png) |
| `pane/settings-info` | Settings: the (i) of each Agent switch open | [page](../mocks/pane/settings-info.html) | [dark](../mocks/pane/settings-info.dark.png), [light](../mocks/pane/settings-info.light.png) |
| `pane/settings-on` | Settings: both Agent switches on, Total dApp storage set to 16 GB | [page](../mocks/pane/settings-on.html) | [dark](../mocks/pane/settings-on.dark.png), [light](../mocks/pane/settings-on.light.png) |
| `pane/developer-off` | Developer settings: Development realm off | [page](../mocks/pane/developer-off.html) | [dark](../mocks/pane/developer-off.dark.png), [light](../mocks/pane/developer-off.light.png) |
| `pane/developer-info` | Developer settings: the (i) of Development realm open | [page](../mocks/pane/developer-info.html) | [dark](../mocks/pane/developer-info.dark.png), [light](../mocks/pane/developer-info.light.png) |
| `pane/developer-on` | Developer settings: Development realm on: the DEV tag on the header, the dev figures and Wipe dev data | [page](../mocks/pane/developer-on.html) | [dark](../mocks/pane/developer-on.dark.png), [light](../mocks/pane/developer-on.light.png) |
| `pane/sections-collapsed-dev` | Every section collapsed, the developer setting on: the DEV tag stays on its header | [page](../mocks/pane/sections-collapsed-dev.html) | [dark](../mocks/pane/sections-collapsed-dev.dark.png), [light](../mocks/pane/sections-collapsed-dev.light.png) |
| `pane/identity-screen` | The create identity screen, alone: no banner, list, figure or control | [page](../mocks/pane/identity-screen.html) | [dark](../mocks/pane/identity-screen.dark.png), [light](../mocks/pane/identity-screen.light.png) |
| `pane/unlock-screen` | The unlock screen, alone, before the first unlock of a session | [page](../mocks/pane/unlock-screen.html) | [dark](../mocks/pane/unlock-screen.dark.png), [light](../mocks/pane/unlock-screen.light.png) |
| `pane/rest-locked` | At rest while locked, after the first unlock of the session: the pane stays open | [page](../mocks/pane/rest-locked.html) | [dark](../mocks/pane/rest-locked.dark.png), [light](../mocks/pane/rest-locked.light.png) |
| `pane/summary-list-few` | Summary with figures, and the dApps list with three dApps: the one open in the tab has a purple dot | [page](../mocks/pane/summary-list-few.html) | [dark](../mocks/pane/summary-list-few.dark.png), [light](../mocks/pane/summary-list-few.light.png) |
| `pane/list-dots` | The dApps list: a dot in each state’s colour over the icon, none on an idle dApp, a monogram for a dApp with no icon, a DEV row | [page](../mocks/pane/list-dots.html) | [dark](../mocks/pane/list-dots.dark.png), [light](../mocks/pane/list-dots.light.png) |
| `pane/list-dots-agent` | The dApps list: a blue dot on the dApp whose tab Freedom Agent holds | [page](../mocks/pane/list-dots-agent.html) | [dark](../mocks/pane/list-dots-agent.dark.png), [light](../mocks/pane/list-dots-agent.light.png) |
| `pane/list-scroll` | The dApps list with eleven dApps: the list scrolls in its own box | [page](../mocks/pane/list-scroll.html) | [dark](../mocks/pane/list-scroll.dark.png), [light](../mocks/pane/list-scroll.light.png) |
| `pane/everything` | The whole pane in one piece: every section open, on a window 1,500 px tall | [page](../mocks/pane/everything.html) | [dark](../mocks/pane/everything.dark.png), [light](../mocks/pane/everything.light.png) |
| `pane/log-rows` | The Activity log with rows of each kind, the newest at the bottom | [page](../mocks/pane/log-rows.html) | [dark](../mocks/pane/log-rows.dark.png), [light](../mocks/pane/log-rows.light.png) |
| `pane/log-rows-open` | The Activity log with every row that opens open: a visit, an Agent conversation, an Agent-held stretch | [page](../mocks/pane/log-rows-open.html) | [dark](../mocks/pane/log-rows-open.dark.png), [light](../mocks/pane/log-rows-open.light.png) |
| `pane/log-rows-open-top` | The same log, scrolled to its first lines | [page](../mocks/pane/log-rows-open-top.html) | [dark](../mocks/pane/log-rows-open-top.dark.png), [light](../mocks/pane/log-rows-open-top.light.png) |
| `pane/log-earlier` | The Activity log of a later session: “› view previous session logs” above the new session’s first line | [page](../mocks/pane/log-earlier.html) | [dark](../mocks/pane/log-earlier.dark.png), [light](../mocks/pane/log-earlier.light.png) |
<!-- /generated:states -->

## 3. Elements

### 3.1 The indicator

One element (`dapp-indicator`), a button in the address bar.

- Its text is "dApp" (`indicator.label`). Where the bar is too narrow
  for the word a host may show the letter "d" alone, in the same
  colours and with the same behaviour (`SPEC.md` §10.1); the reference
  pages do.
- Its colour is the colour of the tab's state (§3.5; the six values are
  `SPEC.md` §10.1's).
- Its tooltip and its accessible name are the state's label, since the
  colour alone does not say it.
- It has no dot, no count and no menu.

It is present on every tab on a dapp scheme or a `dev:` origin, whatever
the tab's state: a site there with no manifest has it too, grey. It is
absent on every other tab. A `dev:` dApp's tab has the same label as any
dApp's: the indicator carries no **DEV** tag. No setting hides it.

### 3.2 The tab and what the pane shows

The sidebar's tab bar is the host's. One of its tabs is "dApps"
(`pane.tab`, `sidebar-tab-dapps`). In the reference implementation it
is third of four, after Wallet and Nodes and before Settings, and
second of two on a profile with no wallet vault, where the host shows
Wallet and dApps alone (`elsewhere.md` §3.1). Freedom's wallet vault is
the identity vault, so under the two-tab bar no identity exists and the
pane shows its create identity screen (§3.3). Every reference page of
the pane was captured on such a profile, with an identity that stands in
for one in the gallery's runs alone, and so shows the two tabs over a
pane at rest; outside those runs Freedom never shows that together.

The pane as a whole is `tab-dapps`. Under the tab bar it shows exactly
one of three things:

1. the **create identity screen** (§3.3), while no identity exists;
2. the **unlock screen** (§3.3), once an identity exists and until the
   first unlock of the session;
3. the pane **at rest**, from then on. From the top: the banner (§3.4),
   then the five sections in this order: Summary (§3.6), dApps (§3.7),
   Activity log (§3.8), Settings (§3.9), Developer settings (§3.9).

Each section is a **header** and, while the section is open, its body
under it. A header is a button the width of the pane that carries the
section's title: "Summary" (`pane.summary.header`,
`dapps-header-summary`), "dApps" (`pane.tab`, `dapps-header-dapps`),
"Activity log" (`pane.log.header`, `dapps-header-log`), "Settings"
(`pane.settings.header`, `dapps-header-settings`) and "Developer
settings" (`pane.dev.header`, `dapps-dev-group`). Each is given to
assistive technology as expanded or collapsed. The header of Developer
settings carries the **DEV** tag after its title (`dapps-dev-on-tag`)
while the developer setting is on, whether the section is open or not;
the tag's tooltip is "The development realm is on" (`pane.dev.on`). The
tag is yellow (`SPEC.md` §10.8).

### 3.3 The screens in place of the pane

**The create identity screen** (`dapps-identity-screen`), top to bottom:

1. the title "Identity needed" (`pane.identity.title`);
2. the line "Create an identity to use dApps" (`pane.identity.text`);
3. the button "Create identity" (`dapps-identity-screen-btn`);
4. the link "Import a recovery phrase" (`dapps-identity-import`).

**The unlock screen** (`dapps-unlock-screen`), top to bottom:

1. the title "Locked" (`pane.unlock.title`);
2. the line "Unlock your identity to use dApps" (`pane.unlock.text`);
3. the button "Unlock" (`dapps-unlock-screen-btn`).

Either stands alone under the tab bar: no banner, no header, no list, no
figure and no control beside its own (`SPEC.md` §10.7).

### 3.4 The banner

The banner (`dapps-banner`) is the first thing of the pane at rest. Its
accessible name is "This tab" (`pane.banner.name`). It speaks for the tab
in front and follows it: another tab chosen, or another page loaded in
this one, and the banner is that tab's. It has two rows.

**The dApp's row** is present when the tab's page is a dApp (it has a
valid manifest, or it is added) and absent on every other page. Left to
right:

1. the dApp's icon. A dApp with none has the first letter of its name in
   its place, in upper case (`format.monogram`);
2. the dApp's key and, under it, its name. A key longer than 42
   characters is cut in the middle (`format.key`); the key's tooltip is
   the whole key, cut or not. The name's tooltip is "The dApp's own
   words" (`author-words`). After the name of a `dev:` dApp is the
   **DEV** tag (`dapps-banner-dev`), yellow (`SPEC.md` §10.8). The
   banner shows no version;
3. the dApp's three buttons, in this order: **Details**
   (`dapps-banner-details`), **Pause** or, while the dApp is paused,
   **Resume** (`dapps-banner-pause`), and **Files**
   (`dapps-banner-files`). A host may draw each as an icon with no word
   beside it (`SPEC.md` §10.2), as the reference pages do; its word is
   then its tooltip and its accessible name. The second button's word
   is "Pause" until the dApp is added. The three are present for every
   dApp: greyed until it is added, enabled from then on whatever its
   state.

**The state's row** is always present. Left to right:

1. a dot in the colour of the state (`SPEC.md` §10.1);
2. the state's **label** (`dapps-banner-label`) and, under it, the
   state's **helper line** (`dapps-banner-help`), which is absent where
   the state has none;
3. at the right, the state's **action** (`dapps-banner-go`), one button,
   absent where the state has none. It carries no word: the action's
   word is its tooltip and its accessible name.

On a page that is not a dApp the banner is the state's row alone, and
that row is the dot and the label "Not a dApp".

### 3.5 The states

A tab is in exactly one state: the first row of this table that is true
of it (`SPEC.md` §10.1, whose table this repeats with the words as
built). The colour is the indicator's, the banner's dot's and, away from
the tab, a list row's dot's (§3.7); the six colours, their values and
what each means are `SPEC.md` §10.1's. The label is the indicator's
tooltip and accessible name and the banner's label. The helper line and
the action are the banner's.

| State | True of | Colour | Label | Helper line | Action |
|---|---|---|---|---|---|
| identity-needed | a dApp, while no identity exists | orange | "Identity needed" (`state.identity-needed.label`) | none: the create identity screen stands in place of the banner (§3.3) | none |
| locked | an added dApp, before the first unlock of the session | orange | "Locked" (`state.locked.label`) | none: the unlock screen stands in place of the banner (§3.3) | none |
| key-change | a signing-key warning is unanswered | red | "Signing key changed" (`state.key-change.label`) | "Review the change to its signing key." (`state.key-change.helper`) | **Review** (`state.action.review`) |
| error-reading | an added dApp whose latest build has a missing or an invalid manifest | red | "Error reading this dApp" (`state.error-reading.label`) | "Review the update that failed." (`state.error-reading.helper`) | **Review** (`state.action.review`) |
| update-freedom | a dApp, added or not, whose manifest asks for a newer specification than the host has | red | "Update Freedom" (`state.update-freedom.label`) | "Requires Freedom BrowserSpec v{version}." (`state.update-freedom.helper`); its two other forms are in §5 | none |
| provider-unavailable | connected, and a provider under which the dApp holds a permission is unavailable | red | "Provider unavailable" (`state.provider-unavailable.label`) | "{provider} isn’t running." (`state.provider-unavailable.helper`) | none |
| action-required | a prompt of this tab waits for an answer: a consent sheet, a prompt for a call, an unlock a call of the tab asked for | orange | "Action required" (`state.action-required.label`) | "Answer this dApp’s request." (`state.action-required.helper`) | **Show** (`state.action.show`) |
| update-waiting | an update notice is unanswered | orange | "Update waiting" (`state.update-waiting.label`) | "Review changes to the dApp." (`state.update-waiting.helper`) | **Review** (`state.action.review`) |
| agent | connected, on a tab Freedom Agent holds | blue | "Agent in control" (`state.agent.label`) | none | none |
| paused | an added dApp that is paused | yellow | "Paused" (`state.paused.label`) | "Click the play button to resume." (`state.paused.helper`) | none |
| not-connected | a dApp that is not added | yellow | "Not connected" (`state.not-connected.label`) | "Add this dApp to connect it." (`state.not-connected.helper`) | **Add** (`state.action.add`) |
| connected | an added dApp, connected | purple | "Connected" (`state.connected.label`) | none | none |
| not-a-dapp | anything else | grey | "Not a dApp" (`state.not-a-dapp.label`) | none | none |

What the table's words mean:

- **A dApp** is a page with a valid manifest, or one that is added.
  **Connected** is added, not paused, with no notice unanswered, and the
  identity unlocked once this session.
- **{version}** is the manifest's `minSpecVersion`. **{provider}** is
  the provider's display name in `registry.json` ("Swarm", "Radicle"):
  the first of the registry's providers under which the dApp holds a
  permission and which is unavailable (`SPEC.md` §12.4).
- **not-a-dapp** covers a site on a dapp scheme with no valid manifest,
  such a site whose manifest has not been read yet, and every other
  site. Only the first two have the indicator (§3.1); the banner says
  "Not a dApp" for all three.
- **update-freedom** comes before **not-connected**: a dApp that is not
  added and asks for a newer specification is red, its three buttons
  greyed, and its banner has no **Add**.
- **paused** has no action: the helper line points at the banner's own
  **Resume**.
- **error-reading** has **Review**, which opens the notice of the build
  that cannot be read, Update failed (`sheets.md` §3.5), as it opens the
  notice in **update-waiting** and the warning in **key-change**; the
  indicator opens it too (§4).
- **identity-needed** and **locked** are shown by the indicator and by
  the screen that stands in place of the pane (§3.3), whose title is
  the state's label; no banner is drawn in either (§5).
- The first true row hides the rows under it. While a prompt waits on a
  tab whose dApp is in one of the four red states, the banner keeps the
  red state and has no **Show**; the indicator still shows the prompt
  (§4).

What each action does is in §4.

### 3.6 Summary

Three figures (`dapps-summary`) and nothing else. Each is a label over
its figure.

1. "Added dApps" (`pane.summary.added`) over the number of added dApps
   (`dapps-figure-added`), as digits. The label and the figure together
   are one button (`dapps-open-launcher`) with the tooltip "Open
   freedom://dapps" (`pane.summary.added.tooltip`).
2. "Safe storage" (`pane.summary.safe`) over the size all dApps' safes
   hold together (`dapps-figure-safe`). It is not a control.
3. "Files storage" (`pane.summary.files`) over the size the files pool
   holds, followed by "of {size}" (`pane.summary.files.cap`), the pool
   cap (`dapps-figure-files`). The label and the figure together are one
   button (`dapps-open-files`) with the tooltip "Open freedom://files"
   (`pane.summary.files.tooltip`).

`dev:` dApps, their safes and the development pool are counted in none
of the three (`SPEC.md` §10.8). A size is written as `format.size` says,
here with up to two decimals ("1.76 KB", "398 KB").

### 3.7 dApps

The list (`dapps-list`) of every added dApp, one row each
(`dapps-list-row`), ordered by name and, for equal names, by key. `dev:`
dApps sit among the rest. A row, left to right:

1. the dApp's icon, or the first letter of its name where it has none
   (`format.monogram`);
2. over the icon, a **dot** (`dapps-list-dot`) in the colour of the
   dApp's state (`SPEC.md` §10.1), whose accessible name is the
   state's label. The state is taken away from the tab (`SPEC.md` §10.1):
   the first row of §3.5's table that is true of the dApp or of any open
   tab of it. An added dApp that is open in no tab, and of which no
   other row is true, has no dot;
3. the dApp's name;
4. for a `dev:` dApp, the **DEV** tag (`dapps-list-dev`) after the
   name, yellow (`SPEC.md` §10.8).

The rows that can have a dot are the added dApps', so its states are
nine: key-change, error-reading, update-freedom, provider-unavailable,
action-required, update-waiting, agent, paused and connected.

The row's tooltip is "{key}: {state}" (`pane.list.row.tooltip`), {state}
being the label, and the key alone where the row has no dot. Its
accessible name is "{name}, {state}" (`pane.list.row.name`), and the name
alone where it has no dot.

With no dApp added the list is the one line "No dApps added yet"
(`pane.list.empty`). The list scrolls inside a box of bounded height, so
that the headers under it stay in reach (`SPEC.md` §10.2).

### 3.8 Activity log

A box that scrolls inside a bounded height, given to assistive technology
as a log with the name "Activity log" (`pane.log.header`). It holds the
current session (`dapps-log`, the session itself `dlog-session`) and no
other. Top to bottom:

1. the line "› view previous session logs" (`pane.log.earlier`,
   `dapps-log-earlier`), a button, present only when the host keeps an
   earlier session;
2. the session's own line (`dlog-new-session`), which is no button: "──"
   (`log.session.rule`), "new session" (`log.session.new`), then when
   the session started, "{day} {month} {year} {time}"
   (`log.session.start`; "2 Nov 2026 09:30"), whose tooltip is the same
   date and time written the same way (`log.time.tooltip`,
   `format.time`);
3. the session's lines (`dlog-row`), oldest first, the newest at the
   bottom; or, while the session has none, the one line "nothing has
   happened yet" (`log.session.none`).

The first unlock of a session starts it and is its "new session" line:
it has no line of its own among the lines (`log.md` §3.1).

A line is its time, who acted ("User", "Agent" or "Browser"), then a
label, a colon and what was done. A line that opens (a visit of a dApp,
a conversation of Freedom Agent, a stretch Freedom Agent held a tab) is
a button and has "▸" before its label, "▾" while open (`dlog-row-head`);
its entries follow it in place (`dlog-entry`), or the line "no actions"
(`log.entry.none`). The name of a `dev:` dApp in a line is followed by
"(DEV)" (`log.mark.dev`), yellow as the **DEV** tag is (`SPEC.md`
§10.8). What each line and each entry says, its tooltips and its colour
by type, is in `log.md` (its §3.4): the pane's lines are the log
page's.

The pane's section differs from the log page in this: it shows the
current session alone, it has no search, no filter, no **Export** and no
**Clear**, and its earlier sessions are one click away, on that page.

### 3.9 Settings and Developer settings

A row here is a label at the left and its control at the right.

**Settings**, top to bottom:

1. "Agent can read shared files" (`pane.settings.agent-read`), then an
   (i) (`dapps-info-agent`), and at the right a switch
   (`dapps-toggle-agent-read`) whose accessible name is the label's
   words. Under the row, once the (i) is pressed, a note
   (`dapps-note-agent`): "If allowed, Freedom Agent can list and read all
   dApp files marked `shared`. It can never directly access a dApp’s
   private files or Safe. Whatever actions it performs are recorded in
   the activity log." (`pane.settings.agent-read.info`).
2. "Agent can add shared files" (`pane.settings.agent-add`), then an (i)
   (`dapps-info-agent-add`), and a switch (`dapps-toggle-agent-add`)
   whose accessible name is the label's words. Under the row, once the
   (i) is pressed, a note (`dapps-note-agent-add`): "Files added by the
   agent are given the `agent` author tag, and can be managed on the
   freedom://files page." (`pane.settings.agent-add.info`), in which
   "freedom://files" is a link (`dapps-note-files-link`).
3. "Total dApp storage" (`pane.settings.storage`) and a list to choose
   from (`dapps-pool-cap`), whose accessible name is the row's words:
   "4 GB", "8 GB", "16 GB" and "32 GB", with the figure in force
   chosen. When the figure in force is none of the
   four it is a fifth line, "{size} (custom)"
   (`pane.settings.storage.custom`), in its place by size.
4. "Dismissed messages" (`pane.settings.dismissed`) and the button
   "Restore" (`dapps-restore-notes`).

**Developer settings**, top to bottom:

1. "Development realm" (`pane.dev.realm`), then an (i)
   (`dapps-info-dev`), and a switch (`dapps-toggle-dev`) whose
   accessible name is the label's words. Under the row, once the (i) is
   pressed, a note (`dapps-note-dev`): "Admits
   `http://<label>.localhost:<port>` pages as dApps, keyed
   `dev:<label>:<port>`, with their own data." (`pane.dev.realm.info`).
2. Present only while the switch is on (`dapps-dev-row`): at the left
   "{count} dev dApps · {size}" (`dapps-dev-figures`;
   `pane.dev.figures.many`, and "{count} dev dApp · {size}",
   `pane.dev.figures.one`, for one), the number of `dev:` dApps and the
   size the development pool and their safes hold together, written as
   Summary's sizes are; with none it reads "0 dev dApps · 0 B". At the
   right, the button "Wipe dev data" (`dapps-wipe-dev`), present with
   no `dev:` dApp too.

Each (i) is the letter "i" (`info.glyph`). Its accessible name says what
it opens: "About Freedom Agent and shared files"
(`pane.settings.agent-read.info-name`), "About files Freedom Agent adds"
(`pane.settings.agent-add.info-name`), "About the development realm"
(`pane.dev.realm.info-name`). It is given to assistive technology as
expanded while its note shows. These three notes are opened by their
(i) and are not the standing notes **Restore** brings back: the pane at
rest has no standing note.

### 3.10 Sheets, notices and prompts

A consent sheet, an update notice, a signing-key warning, the notice of
a build that cannot be read, a prompt for a call, the unlock prompt and
Remove dApp are each drawn over the whole sidebar, its tab bar included,
under a title bar of their own (`sheets.md` and `prompts.md` describe
them). While one is on screen nothing of the pane shows beside it. The
pane is under it as it was, and keeps following the tab:

- while a prompt of the tab waits, the tab's state is **Action
  required**, unless a row above that one is true of it (§3.5), on the
  indicator at once and on the banner once the pane shows again;
- **Back** on a consent sheet or on a prompt for a call shows the pane
  and leaves the request waiting: the banner's **Show** and the
  indicator bring it back (§4). **Back** on a notice shows the pane and
  leaves the notice unanswered: the banner's **Review** and the
  indicator open it again. **Back** on the unlock prompt and on Remove
  dApp is their **Cancel** (`prompts.md` §4, `sheets.md` §4);
- a sheet, a notice or a prompt belongs to its tab (`SPEC.md` §6.7).
  With another tab in front the pane shows, with that tab's banner; back
  on the first tab, what waited is drawn again.

Over the unlock screen the unlock prompt is drawn the same way, and so
is the consent sheet of a site that is not added (`SPEC.md` §10.7). Over
the create identity screen none of them is drawn (`SPEC.md` §10.7): the
host's identity onboarding, which the screen's own controls open, is the
host's.

## 4. Controls

"Unlock" says whether the control first asks for the identity to be
unlocked when it is locked. Before the first unlock of a session only
the indicator, the tab and the unlock screen's button are on screen; and
while no identity exists only the indicator, the tab and the create
identity screen's two controls. "Log" names the session log's line by
its id in the catalogue. A page a control opens is opened in a tab: the
one that already shows that page, if there is one, else a new one.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `dapp-indicator` | "dApp", or "d" alone on a narrow bar (`indicator.label`); tooltip and accessible name: the state's label | Opens the sidebar on the dApps pane; it never closes it. When a prompt of this tab waits, that prompt is shown. Otherwise, when a notice of the tab's dApp is unanswered (an update, a build that cannot be read, a changed signing key), the notice is opened, unless the pane shows its create identity screen or its unlock screen | no | none | nothing | absent on every tab that is on no dapp scheme and no `dev:` origin; never greyed |
| `sidebar-tab-dapps` | dApps (`pane.tab`) | Shows the dApps pane in the sidebar | no | none | nothing | covered, with the whole tab bar, while a sheet, a notice or a prompt is on screen (§3.10) |
| `dapps-identity-screen-btn` | Create identity (`pane.identity.create`) | Opens the host's identity onboarding. Finishing it leaves the identity unlocked, shows the pane at rest and answers a dApp's request that waited for an identity | no | none | nothing | present only while no identity exists |
| `dapps-identity-import` | Import a recovery phrase (`pane.identity.import`) | Opens the same onboarding at its step for importing a recovery phrase | no | none | nothing | present only while no identity exists |
| `dapps-unlock-screen-btn` | Unlock (`pane.unlock.button`) | Shows the unlock prompt over the screen, with no line under its heading (`prompts.md` §3.5, §3.6). When a prompt already waits for an answer, that prompt is shown instead. Once the identity is unlocked the pane shows at rest | it is the unlock | none | nothing itself: the first unlock of a session starts the session, and the log opens with its "new session" line and no "Identity unlocked" (§3.8) | present only before the first unlock of a session, and absent while no identity exists |
| `dapps-banner-details` | an icon; tooltip and accessible name "Details" (`pane.banner.details`) | Opens the dApp's details page, `freedom://dapps/<key>` | no | none | nothing | absent on a page that is not a dApp; greyed until the dApp is added |
| `dapps-banner-pause` | an icon; tooltip and accessible name "Pause" (`pane.banner.pause`), and "Resume" (`pane.banner.resume`) while the dApp is paused | **Pause** switches the whole dApp off without removing anything: its calls are refused and its wallet connection ends (`SPEC.md` §6.9). **Resume** switches it on again. The banner, the indicator and the dApp's row in the list change at once | Resume: yes, with the reason "Resume the dApp" (`unlock.reason.resume-dapp`). Pause: no | none | "Paused {dapp}" (`log.line.dapp-paused`); "Resumed {dapp}" (`log.line.dapp-resumed`) | absent on a page that is not a dApp; greyed until the dApp is added |
| `dapps-banner-files` | an icon; tooltip and accessible name "Files" (`pane.banner.files`) | Opens `freedom://files` with this dApp chosen as the author in its Filter (`files.md` §1) | no | none | nothing | absent on a page that is not a dApp; greyed until the dApp is added |
| `dapps-banner-go` | an icon; tooltip and accessible name: the state's action, "Add" (`state.action.add`), "Show" (`state.action.show`) or "Review" (`state.action.review`) | **Add** (Not connected): asks the host for the Add dApp sheet with every permission the manifest names. **Show** (Action required): shows the prompt that waits. **Review** (Update waiting, Signing key changed, Error reading this dApp): opens the notice that is unanswered, which is the update notice, the signing-key warning or Update failed (`sheets.md` §3.4 to §3.6). | no. The sheet that **Add** opens asks on its own **Add**, and a notice that **Review** opens on its own answer, as `sheets.md` §4 says | none | nothing itself: the answer to what it opens is what is logged | absent in the states with no action (§3.5); greyed from a click on **Add** until the sheet it opened is answered |
| `dapps-header-summary` | Summary (`pane.summary.header`) | Collapses its section, or opens it. The host keeps each section's state for the profile. Open at first use | no | none | nothing | |
| `dapps-header-dapps` | dApps (`pane.tab`) | The same. Open at first use | no | none | nothing | |
| `dapps-header-log` | Activity log (`pane.log.header`) | The same. Open at first use | no | none | nothing | |
| `dapps-header-settings` | Settings (`pane.settings.header`) | The same. Collapsed at first use | no | none | nothing | |
| `dapps-dev-group` | Developer settings (`pane.dev.header`), and the **DEV** tag while the developer setting is on | The same. Collapsed at first use | no | none | nothing | |
| `dapps-open-launcher` | Added dApps and its figure; tooltip "Open freedom://dapps" | Opens `freedom://dapps` | no | none | nothing | |
| `dapps-open-files` | Files storage and its figure; tooltip "Open freedom://files" | Opens `freedom://files` as it is at rest. (The **Files** button of `freedom://dapps` has the same id; `launcher.md` describes that one) | no | none | nothing | |
| `dapps-list-row` | the dApp's icon and name, **DEV** for a `dev:` dApp; tooltip and accessible name as §3.7 | Opens that dApp's details page | no | none | nothing | no rows while no dApp is added |
| `dapps-log-earlier` | › view previous session logs (`pane.log.earlier`) | Opens `freedom://dapps/log` | no | none | nothing | absent while the host keeps no earlier session |
| `dlog-row-head` | a line of the log that opens: its time, who acted, "▸" or "▾", its label and what was done | Opens the line in place to its entries, or closes it. A line stays open while the log is redrawn, until the next session. A line with nothing to open carries the same id and is no button | no | none | nothing | |
| `dapps-info-agent` | i; accessible name "About Freedom Agent and shared files" | Shows the note under its row, or hides it | no | none | nothing | |
| `dapps-toggle-agent-read` | Agent can read shared files (a switch) | On: Freedom Agent may list and read every file marked shared (`SPEC.md` §9.1). Off: it may not | on: yes, with the reason "Freedom Agent shared access" (`unlock.reason.agent-access`). Off: no | none | the switch's words between quotation marks, then "turned on" or "turned off" (`log.line.agent.switch`) | |
| `dapps-info-agent-add` | i; accessible name "About files Freedom Agent adds" | Shows the note under its row, or hides it | no | none | nothing | |
| `dapps-toggle-agent-add` | Agent can add shared files (a switch) | On: Freedom Agent may add shared files, which carry it as their author (`SPEC.md` §9.1). Off: it may not | on: yes, with the reason "Freedom Agent shared access" (`unlock.reason.agent-access`). Off: no | none | the same line with this switch's words (`log.line.agent.switch`) | |
| `dapps-note-files-link` | freedom://files | Opens `freedom://files` as it is at rest | no | none | nothing | absent until the (i) of **Agent can add shared files** is pressed |
| `dapps-pool-cap` | Total dApp storage (a list: 4 GB, 8 GB, 16 GB, 32 GB, and a custom figure as §3.9) | Sets the pool cap, the storage all dApps' files share (`providers/files.md` §8.1). The Summary's third figure follows | a larger figure: yes, with the reason "Raise total dApp storage" (`unlock.reason.raise-pool`). A smaller one: no | none | "Total dApp storage set {from} → {to}" (`log.line.pool-cap-changed`) | |
| `dapps-restore-notes` | Restore (`pane.settings.dismissed.restore`); "Restored" (`pane.settings.dismissed.restored`) for a short time after a click | Brings back every standing note the user dismissed, on every surface | no | none | nothing | |
| `dapps-info-dev` | i; accessible name "About the development realm" | Shows the note under its row, or hides it | no | none | nothing | |
| `dapps-toggle-dev` | Development realm (a switch) | On: `http://<label>.localhost:<port>` pages are admitted as dApps (`SPEC.md` §3.6); the **DEV** tag shows on the header and the section gains its second row. Off: they are ordinary pages again, at once | on: yes, with the reason "Turn on the developer setting" (`unlock.reason.developer-setting`). Off: no | none | "Development realm turned on" (`log.line.developer-setting.on`); "Development realm turned off" (`log.line.developer-setting.off`) | |
| `dapps-wipe-dev` | Wipe dev data (`pane.dev.wipe`) | Removes every `dev:` dApp with its permissions, its safe and its files, and the development realm's entries from the log (`SPEC.md` §10.8) | no | the platform's confirm: "Wipe every development-realm dApp, its grants and its files?" (`pane.dev.wipe.confirm`) | "Wiped development data" (`log.line.dev-wiped`) | absent while the developer setting is off |

**When the unlock is given.** The control does what it was pressed for
with no second press, and the log has "Identity unlocked"
(`log.line.session.unlocked`) before the control's own line.

**When the unlock is refused.** A control that asks for the unlock and
does not get it changes nothing: a switch is off again, **Total dApp
storage** shows the figure in force, a paused dApp stays paused. Nothing
is said and nothing is logged.

**What the pane does not ask.** No control of the pane at rest is gated
by the lock but the ones the table names: every header, figure, row and
(i), **Pause**, a switch turned off, a smaller figure, **Restore** and
**Wipe dev data** work while the identity is locked (`SPEC.md` §6.11).

## 5. By state

- **No identity.** The pane is the create identity screen (§3.3). The
  indicator is orange, "Identity needed", on every dApp, and grey on a
  site on a dapp scheme that is no dApp. It opens the pane on the screen
  and opens no notice. A dApp's request for permissions opens the pane on
  the screen and waits; no sheet is drawn until an identity exists.
- **Before the first unlock of a session.** The pane is the unlock
  screen (§3.3). The indicator is orange, "Locked", on an added dApp and
  in its usual colour on any other tab; it opens the pane on the screen
  and opens no notice. A call of an added dApp that needs the unlock
  draws the unlock prompt over the screen, and a site that is not added
  can have its consent sheet drawn over it (§3.10).
- **Locked after the first unlock.** The pane is at rest. The indicator
  and the banner keep the state they had, "Connected" for a connected
  dApp: neither says the identity is locked. The Activity log has the
  lock as a line. The controls §4 names ask for the unlock when pressed.
- **The banner in "Identity needed" and in "Locked".** Never drawn: in
  both states a screen stands in place of the banner, and the two rows
  have no helper line and no action (`SPEC.md` §10.1). The reference
  implementation works out a helper line and an action for each all the
  same, and the saved pages `pane/identity-screen` and
  `pane/unlock-screen` have them in the markup under the screen, where
  nothing shows them. They are not in the catalogue and bind no host.
- **A tab that is no dApp's.** A tab on no dapp scheme has no indicator
  (`indicator/hidden`). A site on a dapp scheme with no valid manifest,
  or whose manifest is not read yet, has it, grey, "Not a dApp"
  (`indicator/not-a-dapp`). In both the banner is the state's row
  alone: the dot and "Not a dApp", no helper line, no action
  (`pane/banner-not-a-dapp-web`, `pane/banner-not-a-dapp`).
- **Each other state of §3.5.** The indicator's colour, tooltip and
  accessible name, and the banner's dot, label, helper line and action,
  are that row's. Nothing else on the pane changes with the state but
  the dApp's row in the list (§3.7).
- **Error reading this dApp.** The banner has the helper line "Review
  the update that failed." and **Review** (§3.5):
  `pane/banner-error-reading`.
- **A prompt waits on a dApp in a red state.** The indicator and the
  banner keep the red state (§3.5); the banner has that state's action
  or none, and the indicator shows the prompt. No reference page holds
  this.
- **Update Freedom, the helper line's other forms.** When the host knows
  a release of itself that has the specification the manifest asks for,
  the line is "Requires Freedom Browser v{release}^"
  (`state.update-freedom.helper.release`), {release} being the earliest
  such release. A host knows no release newer than itself, so the
  reference implementation always shows the first form. The catalogue's
  third form, "Requires a newer Freedom."
  (`state.update-freedom.helper.unknown`), is for a `minSpecVersion`
  that is no number; the state does not hold for such a manifest. No
  reference page holds either.
- **A dApp that is not added.** The three buttons are greyed. So they
  are in "Action required" while the dApp's first sheet waits, and in
  "Update Freedom" on a dApp that is not added.
- **A paused dApp.** The second button is **Resume**; the dot is yellow
  and the helper line names the button.
- **A `dev:` dApp.** The **DEV** tag is after its name in the banner and
  in its row of the list; "(DEV)" follows its name in the log's lines.
  The indicator is as on any dApp. It is counted in no figure of
  Summary.
- **A long key; a dApp with no icon.** A key longer than 42 characters
  is cut in the banner, and a dApp with no icon has its letter there and
  in the list (§3.4, §3.7). No reference page of the pane holds a cut
  key or a letter in the banner; `pane/list-dots` has a letter in the
  list.
- **The developer setting on.** The **DEV** tag is on the header of
  Developer settings, open or collapsed, and the section has its second
  row. Switched off, the tag and the row are absent, and a `dev:` tab
  has no indicator: its page is an ordinary one.
- **No dApp added.** "Added dApps" reads 0 and the list is its one line.
- **Nothing logged yet.** The Activity log is its session's line and
  "nothing has happened yet".
- **An earlier session kept.** The Activity log's first line is "› view
  previous session logs".
- **Sections collapsed.** A collapsed section is its header alone. With
  all five collapsed the pane is the banner and five headers.
- **More dApps than the list's box holds; more lines than the log's.**
  Each scrolls inside its own box. The log is scrolled to its newest
  line when it is drawn, and follows new lines unless the user has
  scrolled up to read.
- **A sheet, a notice or a prompt on screen.** §3.10.
- **Freedom Agent holds the tab.** The indicator and the banner's dot
  are blue (§3.5), "Agent in control", with no helper line and no
  action; the three buttons stay enabled. The dApp's row in the list has
  a blue dot.
- **A prompt waits on another tab.** The banner is the front tab's own.
  The other dApp's row in the list has an orange dot, "Action required";
  its own tab's indicator and banner say so once it is in front.
- **A narrow window.** The indicator is the letter "d" alone. Nothing
  else changes.
- **A private window.** No tab of a private window is a dApp: none has
  the indicator, and the banner reads "Not a dApp". No reference page
  holds this.
- **A cap that is none of the four.** **Total dApp storage** has a
  fifth line (§3.9). No reference page holds this.
- **The (i) notes.** Each is hidden when the pane is first shown and
  stays as the user left it until the window closes.
- **An unlock asked by a control of the pane.** The unlock prompt covers
  the sidebar (§3.10) with the control's reason under its heading (§4;
  `prompts.md` §3.6). What follows is in §4. The page that holds it is
  `unlock/for-control`, among those of `prompts.md`.

## 6. The host's own

Beyond `README.md`'s general list: where in the address bar the
indicator sits, and at what width of the bar the word gives way to the
letter; the sidebar, its tab bar, its other tabs and its close button;
the drawing of the banner's three icons and of the action's arrow,
whose words are their accessible names; the heights of the list's box
and of the log's; how a section's header shows that it is open; how the
list of **Total dApp storage** is drawn, which the reference pages leave
to the platform; where in its row the **DEV** tag of a list row sits,
after the name; how long **Restore** reads "Restored"; and how the
identity onboarding looks, which is the host's existing one (`SPEC.md`
§10.2).

The reference pages also draw these, which bind no host: the indicator
in a bold monospace face, at the right of the address field before the
host's own buttons there, the letter alone on a window 720 px wide or
less; the banner as a box tinted in its state's colour; the key in a
monospace face over the name; an arrow out of a box for Details, two
bars for Pause, a triangle for Resume and a sheet of paper for Files;
the action as an arrow pointing up and right in a square; the five
headers in capitals with an arrow at the right that points down while
the section is open; the three figures as tiles, the third the width of
the pane with a bar under its figure, filled by the share of the cap in
use, a sliver for anything stored at all; a list row's **DEV** tag at
the row's right edge; the list's box at most 168 px high and the log's
at most 400 px; the log in a monospace face; each (i) as
a letter in a ring and its note as a tinted box with a glyph; a key over
"Identity needed" and a padlock over "Locked"; "Wipe dev data" in red;
"Restored" for 1.2 seconds.

## 7. Words

<!-- generated:strings pane; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `state.identity-needed.label` | Identity needed | tooltip, accessible name | a tab in the state identity-needed: the tooltip and accessible name of the label in the address bar. The pane shows its own screen in this state, so no banner carries the label |
| `state.locked.label` | Locked | tooltip, accessible name | a tab in the state locked: the tooltip and accessible name of the label in the address bar. The pane shows its own screen in this state, so no banner carries the label |
| `state.key-change.label` | Signing key changed | tooltip, accessible name, text | a tab in the state key-change: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.key-change.helper` | Review the change to its signing key. | text | the banner’s second line in the state key-change |
| `state.error-reading.label` | Error reading this dApp | tooltip, accessible name, text | a tab in the state error-reading: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.error-reading.helper` | Review the update that failed. | text | the banner’s second line in the state error-reading |
| `state.update-freedom.label` | Update Freedom | tooltip, accessible name, text | a tab in the state update-freedom: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.provider-unavailable.label` | Provider unavailable | tooltip, accessible name, text | a tab in the state provider-unavailable: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.provider-unavailable.helper` | {provider} isn’t running. | text | the banner’s second line in the state provider-unavailable |
| `state.action-required.label` | Action required | tooltip, accessible name, text | a tab in the state action-required: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.action-required.helper` | Answer this dApp’s request. | text | the banner’s second line in the state action-required |
| `state.update-waiting.label` | Update waiting | tooltip, accessible name, text | a tab in the state update-waiting: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.update-waiting.helper` | Review changes to the dApp. | text | the banner’s second line in the state update-waiting |
| `state.agent.label` | Agent in control | tooltip, accessible name, text | a tab in the state agent: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.paused.label` | Paused | tooltip, accessible name, text | a tab in the state paused: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.paused.helper` | Click the play button to resume. | text | the banner’s second line in the state paused |
| `state.not-connected.label` | Not connected | tooltip, accessible name, text | a tab in the state not-connected: the banner’s label, and the tooltip and accessible name of the label in the address bar |
| `state.not-connected.helper` | Add this dApp to connect it. | text | the banner’s second line in the state not-connected |
| `state.connected.label` | Connected | tooltip, accessible name, text | a tab in the state connected: the banner’s label, and the tooltip and accessible name of the label in the address bar. For an added dApp in that state: after its key in the tooltip of its row in the pane’s list, after its name in the row’s accessible name, and as the accessible name of the row’s dot; on freedom://dapps, the tooltip and accessible name of the dot on its tile’s icon and on the icon at the head of its details page |
| `state.not-a-dapp.label` | Not a dApp | tooltip, accessible name, text | a tab in the state not-a-dapp: the banner’s label, and the tooltip and accessible name of the label in the address bar |
| `state.action.review` | Review | tooltip, accessible name | the tooltip and accessible name of the banner’s button (an arrow) in the states key-change, error-reading and update-waiting |
| `state.action.show` | Show | tooltip, accessible name | the tooltip and accessible name of the banner’s button (an arrow) in the state action-required |
| `state.action.add` | Add | tooltip, accessible name | the tooltip and accessible name of the banner’s button (an arrow) in the state not-connected |
| `state.update-freedom.helper` | Requires Freedom BrowserSpec v{version}. | text | the banner’s second line in the state update-freedom, and a line of the warning box on a sheet or notice of such a dApp: the specification the manifest asks for, when Freedom has no release to name for it |
| `state.update-freedom.helper.release` | Requires Freedom Browser v{release}^ | text | in place of state.update-freedom.helper, when Freedom knows the release that has the specification the manifest asks for |
| `state.update-freedom.helper.unknown` | Requires a newer Freedom. | text | in place of state.update-freedom.helper, when the figure the manifest gives is not a specification’s number (not reached in the reference: the state holds only for a figure that is a number) |
| `indicator.label` | dApp | text | the label in the address bar of every dApp tab, in the colour of the tab’s state; on a narrow window the letter d alone |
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
| `pane.banner.resume` | Resume | tooltip, accessible name | tooltip and accessible name of the banner’s second button, while the dApp is paused |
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
| `pane.log.earlier` | › view previous session logs | text | the first line of the Activity log, when an earlier session is kept |
| `pane.settings.header` | Settings | text | the header of the pane’s fourth section |
| `pane.settings.agent-read` | Agent can read shared files | text, accessible name | the first row of Settings, and the accessible name of its switch |
| `pane.settings.agent-read.info-name` | About Freedom Agent and shared files | accessible name | the accessible name of that row’s (i) |
| `pane.settings.agent-read.info` | If allowed, Freedom Agent can list and read all dApp files marked `shared`. It can never directly access a dApp’s private files or Safe. Whatever actions it performs are recorded in the activity log. | text | under the row, once its (i) is clicked |
| `pane.settings.agent-add` | Agent can add shared files | text, accessible name | the second row of Settings, and the accessible name of its switch |
| `pane.settings.agent-add.info-name` | About files Freedom Agent adds | accessible name | the accessible name of that row’s (i) |
| `pane.settings.agent-add.info` | Files added by the agent are given the `agent` author tag, and can be managed on the freedom://files page. | text | under the row, once its (i) is clicked; freedom://files is a link that opens the page |
| `pane.settings.storage` | Total dApp storage | text, accessible name | the third row of Settings, beside the list of figures, and that list’s accessible name |
| `pane.settings.storage.custom` | {size} (custom) | text | an option of that list, when the figure in force is none of 4 GB, 8 GB, 16 GB and 32 GB |
| `pane.settings.dismissed` | Dismissed messages | text | the fourth row of Settings |
| `pane.settings.dismissed.restore` | Restore | text | the button of that row |
| `pane.settings.dismissed.restored` | Restored | text | that button for a short time after a click |
| `pane.dev.header` | Developer settings | text | the header of the pane’s fifth section |
| `pane.dev.on` | The development realm is on | tooltip | the tooltip of the DEV tag on that header |
| `pane.dev.realm` | Development realm | text, accessible name | the row of Developer settings, and the accessible name of its switch |
| `pane.dev.realm.info-name` | About the development realm | accessible name | the accessible name of that row’s (i) |
| `pane.dev.realm.info` | Admits `http://<label>.localhost:<port>` pages as dApps, keyed `dev:<label>:<port>`, with their own data. | text | under the row, once its (i) is clicked |
| `pane.dev.figures.one` | {count} dev dApp · {size} | text | the second row of Developer settings while the realm is on, with one dev: dApp |
| `pane.dev.figures.many` | {count} dev dApps · {size} | text | the same row with no dev: dApp, or with several |
| `pane.dev.wipe` | Wipe dev data | text | the button of that row |
| `pane.dev.wipe.confirm` | Wipe every development-realm dApp, its grants and its files? | confirm | the system’s confirmation after Wipe dev data |
| `info.glyph` | i | text | the letter in every (i) button; the button’s accessible name says what it opens |
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `format.time` | {day} {month} {year} {hours}:{minutes} | text, tooltip | a date and time, on every surface and in every tooltip: the day, the month’s first three letters, the year and the 24-hour clock (“2 Nov 2026 09:30”), the same on every computer whatever the system’s language. Where the day is plain from the place the time stands alone (“09:33”, `log.row.time`); a line of another day than its session’s has the day and month before the time (`log.row.time.other-day`); a date alone is the day and month, with the year once it is another year’s (“2 Nov”, `files.added`) |
| `format.key` | {start}…{end} | text | a key longer than 42 characters: its first 24 and its last 12, whole in the tooltip |
| `format.monogram` | {letter} | text | in place of the icon of a dApp that has none: the first letter of its name in upper case, “?” for no name |
| `format.count` | {count} | text | a count as digits (the first figure of Summary) |
| `log.line.dapp-added` | Added with {permissions} | text | a line of the log: a dApp was added (dapp-added); the permissions by their ids, with commas. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-added.none` | Added with no capability | text | a line of the log: a dApp was added with no permission. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-added.auto` | Added with {permissions}; Auto-approve on for {list} | text | a line of the log: a dApp was added with Auto-approve ticked for some permissions. Nothing in the reference raises it now. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-removed.kept` | Removed; its shared files were kept | text | a line of the log: a dApp was removed (dapp-removed) and its shared files kept. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-removed.removed` | Removed; its shared files were removed too | text | a line of the log: a dApp was removed with its shared files. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-removed.key-change` | Removed after the signing-key warning; its shared files were kept | text | a line of the log: a dApp was removed by the Remove dApp sheet while its signing-key warning waited unanswered, its shared files kept. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-removed.key-change.removed` | Removed after the signing-key warning; its shared files were removed too | text | the same, its shared files removed with it. The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.dapp-readded` | Re-added after the signing-key warning; the previous build’s data was set aside | text | a line of the log: a dApp was re-added from Signing key changed (dapp-readded). The line is labelled with the dApp’s name, so its words do not repeat it |
| `log.line.capability-granted` | Granted {permissions} to {dapp} | text | a line of the log: permissions were granted: a later request’s sheet, or a switch on the details page (capability-granted) |
| `log.line.capability-revoked` | Revoked {permissions} from {dapp} | text | a line of the log: a permission was switched off on the details page (capability-revoked); or a held row was switched off on a Permissions update |
| `log.line.capability-relinquished` | Gave up {permissions} | text | a line of the log: the dApp gave a permission up; the line is labelled with the dApp’s name (capability-relinquished) |
| `log.line.capability-paused` | Paused {permission} in {dapp} | text | a line of the log: one permission was paused (capability-paused). Nothing in the reference raises it now |
| `log.line.capability-resumed` | Resumed {permission} in {dapp} | text | a line of the log: one permission was resumed (capability-resumed). Nothing in the reference raises it now |
| `log.line.always-allow.on` | Auto-approve turned on for {permission} in {dapp} | text | a line of the log: Auto-approve was ticked for a permission (always-allow) |
| `log.line.always-allow.off` | Auto-approve turned off for {permission} in {dapp} | text | a line of the log: Auto-approve was cleared for a permission |
| `log.line.sheet-declined` | Declined a request from {dapp} for {permissions} | text | a line of the log: a Permissions update sheet was declined (sheet-declined). Decline on Add dApp writes nothing |
| `log.line.dapp-paused` | Paused {dapp} | text | a line of the log: the dApp was paused (dapp-paused) |
| `log.line.dapp-resumed` | Resumed {dapp} | text | a line of the log: the dApp was resumed (dapp-resumed) |
| `log.line.notice-raised.update` | Update waiting for {dapp}, v{from} → v{to} | text | a line of the log: Freedom found a new build (notice-raised); without the versions when the manifests give none, and “ (signing key rotated)” after them when the build’s key is a rotation |
| `log.line.notice-raised.missing` | Found the manifest of {dapp} missing | text | a line of the log: Freedom found the latest build has no manifest |
| `log.line.notice-raised.invalid` | Found the manifest of {dapp} invalid | text | a line of the log: Freedom found the latest build’s manifest does not validate |
| `log.line.notice-raised.key-change` | Found the signing key of {dapp} changed | text | a line of the log: Freedom found a build signed by another key |
| `log.line.notice-raised.other` | Raised a notice for {dapp} | text | a line of the log: a notice of a kind this Freedom does not name |
| `log.line.update-approved` | Approved the {dapp} update, v{from} → v{to}; granted {added}; it no longer has {removed}. From the author: “{note}” ({url}) | text | a line of the log: an update was approved (update-approved): the versions when known; “; granted …” when the build added permissions the user approved; “; it no longer has …” when it dropped some; then the release note the notice showed, in quotation marks, and its address in brackets, each when there was one |
| `log.line.notice-declined.update` | Declined the {dapp} update, v{from} → v{to} | text | a line of the log: an update was declined (notice-declined) |
| `log.line.notice-declined.other` | Closed a notice for {dapp} without an answer | text | a line of the log: another notice was closed with no answer |
| `log.line.notice-acknowledged.missing` | Acknowledged the missing manifest of {dapp} | text | a line of the log: OK on Update failed, for a build with no manifest (notice-acknowledged) |
| `log.line.notice-acknowledged.invalid` | Acknowledged the invalid manifest of {dapp} | text | a line of the log: OK on Update failed, for a manifest that does not validate |
| `log.line.rotation-accepted` | Accepted the signing-key rotation of {dapp} | text | a line of the log: an update signed by a rotated key was approved (rotation-accepted) |
| `log.line.allowance-changed` | Storage allowance set {from} → {to} for {dapp} | text | a line of the log: a dApp’s storage allowance was changed (allowance-changed); “, from the storage prompt” after it when the storage prompt did |
| `log.line.pool-cap-changed` | Total dApp storage set {from} → {to} | text | a line of the log: Total dApp storage was changed in the pane (pool-cap-changed) |
| `log.line.safe-deleted.value` | Value deleted from {owner} safe | text | a line of the log: a Safe key was deleted on the details page (safe-deleted). The dApp is named in the possessive: “Field Notes’ safe”, “Kiln’s safe” (the apostrophes are straight on screen) |
| `log.line.safe-deleted.all` | {owner} safe emptied | text | a line of the log: Delete all on the Safe tile |
| `log.line.safe-deleted.previous-build` | {owner} previous-build safe deleted | text | a line of the log: the Safe of a previous build was deleted |
| `log.line.safe-deleted.previous-identity` | {owner} previous-identity safe deleted | text | a line of the log: what a previous identity left of a Safe was deleted |
| `log.line.safe-deleted.other` | Data deleted from {owner} safe | text | a line of the log: a Safe deletion of a kind this Freedom does not name |
| `log.line.safe-copied` | Value copied from {owner} safe ({size}) | text | a line of the log: a Safe value was copied on the details page (safe-copied); the size when known |
| `log.line.data-exported.dapp` | Exported the data of {dapp} | text | a line of the log: Export on the details page’s Settings (data-exported) |
| `log.line.data-exported.safe` | {owner} safe exported | text | a line of the log: Export on the Safe tile |
| `log.line.data-exported.held-safe` | {owner} previous-build safe exported | text | a line of the log: Export of a previous build’s Safe |
| `log.line.data-exported.files` | Exported files | text | a line of the log: Export on freedom://files |
| `log.line.data-exported.log` | Exported the log | text | a line of the log: Export on freedom://dapps/log |
| `log.line.data-exported.other` | Exported data | text | a line of the log: an export of a kind this Freedom does not name |
| `log.line.files-deleted.previous-identity` | Deleted the files left by a previous identity | text | a line of the log: kept from an earlier log: Delete on the note freedom://files had for the files of a previous identity (files-deleted). The page no longer has the note, so nothing writes the line now |
| `log.line.files-deleted` | Deleted {count} files from {dapp} | text | a line of the log: files were deleted on freedom://files: “Deleted 1 file”, with “ from {dapp}” when they were one dApp’s; several such lines in a row fold into “Deleted files (×{count})”, with “ from {dapp}” before the count in the same case. A previous build’s file has a line of its own kind (`log.line.files-deleted.previous-build`) |
| `log.line.files-deleted.previous-build` | Deleted {count} files from {dapp} (previous build) | text | a line of the log: a file a previous build of a dApp left was deleted on freedom://files: “Deleted 1 file from {dapp} (previous build)”; several such lines in a row for one dApp fold into “Deleted files from {dapp} (previous build) (×{count})”, and never with the deletes of the dApp’s own files |
| `log.line.files-added` | Added {file} | text | a line of the log: the user added one file on freedom://files (files-added): its name, cut when it is long (log.file.cut). Each pick is a line of its own: these lines do not fold |
| `log.line.files-added.more` | Added {file} and {count} more | text | a line of the log: the user added several files in one pick on freedom://files (files-added): the name of the first, cut when it is long, then how many others (“and 1 more”) |
| `log.line.files-added.count` | Added {count} files | text | a line of the log, kept from an earlier log: files added, recorded with no name: how many (“Added 1 file”); such lines in a row read “Added files (×{count})” |
| `log.line.file-remarked` | Marked {file} from {dapp} {mark} | text | a line of the log: kept from an earlier log: a file’s mark was changed on freedom://files (file-remarked): the file, its dApp, then `shared` or `private`; several in a row fold into “Re-marked files from {dapp} (×{count})”. The page no longer changes a mark, so nothing writes the line now |
| `log.line.file-published` | Published {file} from {dapp} to {provider} | text | a line of the log: a file was published from freedom://publish (file-published) |
| `log.line.file-copied` | Copied {file} from {dapp} ({mark}, {size}) | text | a line of the log: a file was copied to the clipboard on freedom://files (file-copied); its mark and size in brackets, each when known |
| `log.line.file-copied-to-shared` | Copied {file} from {dapp} to Shared | text | a line of the log: Copy to Shared on freedom://files (file-copied-to-shared): from a dApp’s private file; “Copied {file} from {dapp} (previous build) to Shared” from a previous build’s file |
| `log.line.file-copied-to-shared.swarm` | Copied {file} from Swarm to Shared | text | a line of the log: Copy to Shared on a Swarm entry of freedom://files (file-copied-to-shared) |
| `log.line.node-entry-deleted` | Deleted {name} from the {provider} node | text | a line of the log: Delete on a Swarm entry or a repository of freedom://files (node-entry-deleted): the entry’s name as the page showed it, then Swarm or Radicle |
| `log.line.provider-control.unseed` | Unseeded {repository} ({provider}) for {dapp} | text | a line of the log: unseed on the Radicle tile of a details page (provider-control). Delete of a repository on freedom://files writes node-entry-deleted |
| `log.line.provider-control.delete` | Deleted {item} ({provider}) for {dapp} | text | a line of the log: a provider’s own delete, done for the user from Freedom’s pages. Nothing in the reference raises it now |
| `log.line.provider-control.other` | Used {action} on {item} ({provider}) for {dapp} | text | a line of the log: another control of a provider. Nothing in the reference raises it now |
| `log.line.wallet-disconnected` | Disconnected the wallet from {dapp} | text | a line of the log: Disconnect on the Wallet tile (wallet-disconnected) |
| `log.line.developer-setting.on` | Development realm turned on | text | a line of the log: the pane’s developer setting was switched on (developer-setting) |
| `log.line.developer-setting.off` | Development realm turned off | text | a line of the log: it was switched off |
| `log.line.dev-wiped` | Wiped development data | text | a line of the log: Wipe dev data in the pane (dev-wiped) |
| `log.line.agent-control.on` | Freedom Agent control turned on for {dapp} | text | a line of the log: the dApp’s Agent control was switched on (agent-control) |
| `log.line.agent-control.off` | Freedom Agent control turned off for {dapp} | text | a line of the log: it was switched off |
| `log.line.agent-auto-approve` | Auto-approve adding files under Freedom Agent turned on for {dapp} | text | a line of the log: one of the two boxes under Agent control was ticked or cleared (agent-auto-approve): “adding” or “copying”, “on” or “off” |
| `log.line.activity-cleared` | Cleared the activity list of {dapp} | text | a line of the log: a dApp’s activity was cleared (activity-cleared). Nothing in the reference raises it now |
| `log.line.log-cleared` | Cleared the log | text | a line of the log: Clear all on freedom://dapps/log; the first line of the log it leaves (log-cleared) |
| `log.line.event` | {event} | text | a line of the log: an entry of a kind this Freedom has no words for: the entry’s own name |
| `log.line.agent.switch` | "Agent can read shared files" turned on | text | a line of the log: one of the pane’s two Agent switches was changed: “read” or “add”, “on” or “off” |
| `log.line.agent.conversation` | Read {count} shared files, added {count} shared files, listed shared files (×{count}), {count} other actions | text | a line of the log: what Freedom Agent did with shared files in one conversation, by its entries: each part only when it happened, “1 shared file” and “1 other action” for one, the first letter a capital; the line opens to the entries |
| `log.line.agent.conversation.none` | No file actions | text | a line of the log: a conversation of Freedom Agent with no entry |
| `log.line.agent.custody` | Held the tab, {count} prompts answered | text | a line of the log: Freedom Agent held a tab of the dApp: how many prompts were answered there (“1 prompt” for one); the line is labelled with the dApp’s name and opens to them |
| `log.line.session.unlocked` | Identity unlocked | text | a line of the log: the identity was unlocked |
| `log.line.session.locked` | Identity locked | text | a line of the log: the identity was locked by the user |
| `log.line.session.locked.idle` | Identity locked ({limit} idle) | text | a line of the log: the identity was locked by the idle timer: the limit in minutes (“15 min”), or hours when whole (“2 h”); “(idle)” alone when the entry holds none |
| `log.line.visit` | {count} calls, | text | a line of the log: a visit of a dApp, labelled with its name: how many calls it made (“1 call,”); visits folded into one line start “{count} more visits, ”. The line opens to its calls |
| `log.session.rule` | ── | text | the line that starts the latest session: a rule before its words |
| `log.session.new` | new session | text | after that rule |
| `log.session.start` | {day} {month} {year} {time} | text | after “new session”: when the session started (“2 Nov 2026 09:30”) |
| `log.time.tooltip` | {time} | tooltip | the tooltip of a time: of a line’s, of “new session”’s date, of a line of what Freedom Agent did: written as `format.time` gives (“2 Nov 2026 09:30”) |
| `log.session.none` | nothing has happened yet | text | under “new session”, while the session has no line; also under an earlier session, opened, that has no line |
| `log.session.none.filter` | nothing matches | text | under a session’s line, when a filter leaves it none (not drawn on freedom://dapps/log, where a session with no match is left out) |
| `log.row.time` | {hours}:{minutes} | text | the first column of a line: when, by the 24-hour clock |
| `log.row.time.other-day` | {day} {month}, {hours}:{minutes} | text | the first column of a line of another day than its session’s start: the day and the month’s first three letters before the time (“3 Nov, 00:33”) |
| `log.row.user` | User | text | the second column of a line the user’s action made, and of a dApp’s visit made while the user used it |
| `log.row.agent` | Agent | text | the second column of what Freedom Agent did, and of a dApp’s visit made while Freedom Agent held its tab: a visit ends and another begins where a hold begins or ends, so each visit has one who |
| `log.row.browser` | Browser | text | the second column of what Freedom did by itself: a notice raised, the identity locked by the idle timer |
| `log.row.closed` | ▸ | text | before the label of a line that opens (a visit, a conversation of Freedom Agent, a tab it held), while closed |
| `log.row.open` | ▾ | text | that mark while the line is open |
| `log.label.session` | Session | text | the label of a line about the identity |
| `log.label.settings` | Settings | text | the label of a line about a setting, a permission or a dApp’s standing other than its being added or removed |
| `log.label.files` | Files | text | the label of a line about files: what was done on Freedom’s own pages, and what Freedom Agent did with shared files |
| `log.label.safe` | Safe | text | the label of a line about a Safe: a value copied or deleted, a Safe emptied or exported |
| `log.row.colon` | : | text | after the label |
| `log.mark.dev` | (DEV) | text | after the name of a `dev:` dApp, wherever a line names it |
| `log.mark.removed` | (removed) | text | after the name of a dApp that is no longer added, muted (not on the line that says it was removed) |
| `log.mark.removed.tooltip` | {key} (removed) | tooltip | the tooltip of the name of a dApp that is no longer added (the key alone otherwise) |
| `log.file.cut` | {start}… | text | a file’s name in a line of the log, when it is longer than 32 characters: its first 31 and “…”, the whole name in the tooltip |
| `log.visit.when` | {start} to {end} | text | after a visit’s calls, muted: its start, then “ to now” while it is open, “ to {time}” once it ended, nothing when the visit was cut short with no end of its own (one that ended in the minute it started reads “09:30 to 09:30”). On the details page the day comes first: “today, ”, “yesterday, ” or “2 Nov, ” |
| `log.entry.none` | no actions | text | under an open line that has no entry |
| `log.entry.tooltip` | {provider} · {time} | tooltip | the tooltip of a call’s line: its provider’s id and when it was made, written as `format.time` gives (“2 Nov 2026 09:30”); “ to {time}” after it when calls were folded into the line |
| `log.entry.method` | {method} | text | the first word of a call’s line: the method’s name as the dApp called it (`files_write`) |
| `log.entry.agent.read` | read | text | the first word of an entry of Freedom Agent’s: Freedom Agent read a shared file |
| `log.entry.agent.added` | added | text | the first word of an entry of Freedom Agent’s: Freedom Agent added a shared file |
| `log.entry.agent.listed` | listed | text | the first word of an entry of Freedom Agent’s: Freedom Agent listed shared files |
| `log.entry.agent.safe` | safe | text | the first word of an entry of Freedom Agent’s: the answer about Safe reads on a tab Freedom Agent held |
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
| `log.entry.fact.custody` | you approved (Agent tab) | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: how the call was answered: the user approved its prompt on a tab Freedom Agent held |
| `log.entry.fact.wallet` | wallet approval | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: how the call was answered: by the wallet’s own approval |
| `log.entry.fact.returned` | {count} files returned | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: a listing by Freedom Agent: how many files it got (“1 file returned”) |
| `log.entry.fact.more` | more files | text | a fact of an entry’s line, muted, the facts set apart by “ · ”: an entry of Freedom Agent’s that names no file |
| `log.entry.outcome.refused` | refused | text | the end of an entry’s line, in red: the user refused the call’s prompt |
| `log.entry.outcome.refused.custody` | refused (Agent tab) | text | the end of an entry’s line, in red: the user refused it on a tab Freedom Agent held, or it was refused there unasked because Freedom Agent’s control of the dApp is off |
| `log.entry.outcome.limited` | stopped by a limit: {reason} | text | the end of an entry’s line, in red: a limit stopped the call: the reason and the code, with a comma, each when known (“stopped by a limit” alone otherwise) |
| `log.entry.outcome.failed` | failed: {reason} | text | the end of an entry’s line, in red: the call failed: the reason and the code (“failed” alone otherwise) |
| `log.entry.safe-read.allowed` | you allowed safe reads on this tab | text | after “safe” on an entry of a tab Freedom Agent held: the user allowed them |
| `log.entry.safe-read.refused` | you refused safe reads on this tab | text | after “safe” on an entry of a tab Freedom Agent held: the user refused them |
| `log.entry.safe-read.setting` | safe reads refused on this tab: Freedom Agent control is off for this dApp | text | after “safe” on an entry of a tab Freedom Agent held: Agent control is off for the dApp |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached pane; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
| `pane/banner-locked` | The banner in the state Locked: its label alone, with no helper and no action. | The state holds only before the first unlock of a session, and then the pane shows its unlock screen in place of the banner (showScreen). The label in the address bar does show the state (indicator/locked). |
| `pane/banner-identity-needed` | The banner in the state Identity needed: its label alone, with no helper and no action. | While no identity exists the pane shows its create identity screen in place of the banner (showScreen). The label in the address bar does show the state (indicator/identity-needed). |
| `pane/wipe-dev-confirm` | The confirmation of Wipe dev data: “Wipe every development-realm dApp, its grants and its files?” | A dialog of the system, outside the page: it has no DOM to save and a screenshot of the window does not hold it. Its words are in strings.json. |
| `pane/settings-storage-open` | Total dApp storage with its list open: 4 GB, 8 GB, 16 GB, 32 GB, and a fifth figure when the cap was set to another elsewhere. | The open list is drawn by the system, outside the page. Its options are in the saved page of pane/settings and in strings.json. |
| `pane/settings-restored` | Dismissed messages, its button reading “Restored” after a click. | It lasts 1.2 seconds and nothing holds it: a capture takes longer. The word is in strings.json. |
<!-- /generated:unreached -->
