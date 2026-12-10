# `freedom://dapps/log`

How to read this: [`README.md`](README.md).

## 1. What it is

The session log's own page (`SPEC.md` §6.12): every session the log
store holds, with everything the user's dApps did in it and everything
that changed about them. It is a page of the host, at
`freedom://dapps/log`, headed "Activity Log". It is opened:

- from the dApps pane, by the first line of its Activity log, "› view
  previous session logs" (`dapps-log-earlier`), which is there while an
  earlier session is kept, in a new tab;
- from `freedom://dapps`, by its **Log** button (`dapps-open-log`), in
  the same tab;
- from a dApp's details page, by the **History** link of its activity
  log (`dapp-open-log`), in a new tab, with that dApp's name already
  typed in the search field (`log-search`).

From the pane and from `freedom://dapps` it opens the same way: no
filter chosen, nothing in the search field, every earlier session
closed, the latest session open, and the newest line in view. From
**History** it opens narrowed to that dApp: the search field holds the
dApp's name, both filters read "All", and the box is as a search for
that name leaves it (§5). Once the field is emptied the whole log is
back, as the page opens otherwise. The name comes with the page's
address and is put in the field once: what the user then types or
clears is theirs, and how the address carries the name is the host's.
A dApp whose record has no name opens the log as the pane does.

This description also holds **the log's lines** (§3.4): how a line is
built, and the words of every line and every entry the log store can
show. The pane's Activity log and the activity log of a details page draw
the same lines; their descriptions rest on that section.

Ruled by `SPEC.md` §10.9 (the page), §6.12 (the log store: what is
recorded and what never is, folding, keeping and clearing), §9.2 (what
is recorded of a tab Freedom Agent holds), §10.2 (the rows, which the
page draws as the pane does), §10.7 (the screens shown in place of the
page) and §10.8 (the development realm); and by the **Activity log**
section of each provider document: `providers/safe.md` §9.5,
`providers/files.md` §9.6 (and §9.4 for Freedom Agent),
`providers/swarm.md` §9.5 and `providers/radicle.md` §9.4. Those say
what is recorded and why; this says what is on the page.

## 2. States

<!-- generated:states log; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `log/previous-build-delete` | A previous build’s file deleted on freedom://files: its own line, “… (previous build)”, apart from the delete of the dApp’s own file | [page](../mocks/log/previous-build-delete.html) | [dark](../mocks/log/previous-build-delete.dark.png), [light](../mocks/log/previous-build-delete.light.png) |
| `log/empty` | A new profile: the session’s own line, and “nothing has happened yet” under it | [page](../mocks/log/empty.html) | [dark](../mocks/log/empty.dark.png), [light](../mocks/log/empty.light.png) |
| `log/another-day` | A session that runs past midnight: a line of another day than the session’s has the day and month before its time | [page](../mocks/log/another-day.html) | [dark](../mocks/log/another-day.dark.png), [light](../mocks/log/another-day.light.png) |
| `log/sessions` | Three sessions: each earlier one is a line that opens in place; the latest is open, with a row of every kind and of every actor | [page](../mocks/log/sessions.html) | [dark](../mocks/log/sessions.dark.png), [light](../mocks/log/sessions.light.png) |
| `log/earlier-open` | An earlier session opened in place: its rows under its line | [page](../mocks/log/earlier-open.html) | [dark](../mocks/log/earlier-open.dark.png), [light](../mocks/log/earlier-open.light.png) |
| `log/rows-open` | The latest session with every row that opens open: a visit’s calls, the Agent’s conversation, the tab it held | [page](../mocks/log/rows-open.html) | [dark](../mocks/log/rows-open.dark.png), [light](../mocks/log/rows-open.light.png) |
| `log/type-open` | The Type filter open: All and the five kinds of label, each with its colour | [page](../mocks/log/type-open.html) | [dark](../mocks/log/type-open.dark.png), [light](../mocks/log/type-open.light.png) |
| `log/type-session` | Type: Session. The sessions that have such a row are open, with those rows alone | [page](../mocks/log/type-session.html) | [dark](../mocks/log/type-session.dark.png), [light](../mocks/log/type-session.light.png) |
| `log/type-settings` | Type: Settings. The sessions that have such a row are open, with those rows alone | [page](../mocks/log/type-settings.html) | [dark](../mocks/log/type-settings.dark.png), [light](../mocks/log/type-settings.light.png) |
| `log/type-files` | Type: Files. The sessions that have such a row are open, with those rows alone | [page](../mocks/log/type-files.html) | [dark](../mocks/log/type-files.dark.png), [light](../mocks/log/type-files.light.png) |
| `log/type-safe` | Type: Safe. The sessions that have such a row are open, with those rows alone | [page](../mocks/log/type-safe.html) | [dark](../mocks/log/type-safe.dark.png), [light](../mocks/log/type-safe.light.png) |
| `log/type-dapp` | Type: dApp. The sessions that have such a row are open, with those rows alone | [page](../mocks/log/type-dapp.html) | [dark](../mocks/log/type-dapp.dark.png), [light](../mocks/log/type-dapp.light.png) |
| `log/who-open` | The Who filter open: All, User, Agent, Browser | [page](../mocks/log/who-open.html) | [dark](../mocks/log/who-open.dark.png), [light](../mocks/log/who-open.light.png) |
| `log/who-user` | Who: User. The rows that actor made, in the sessions that have one | [page](../mocks/log/who-user.html) | [dark](../mocks/log/who-user.dark.png), [light](../mocks/log/who-user.light.png) |
| `log/who-agent` | Who: Agent. The rows that actor made, in the sessions that have one | [page](../mocks/log/who-agent.html) | [dark](../mocks/log/who-agent.dark.png), [light](../mocks/log/who-agent.light.png) |
| `log/who-browser` | Who: Browser. The rows that actor made, in the sessions that have one | [page](../mocks/log/who-browser.html) | [dark](../mocks/log/who-browser.dark.png), [light](../mocks/log/who-browser.light.png) |
| `log/search` | A search: the rows that hold the word, an entry of a closed row counting too | [page](../mocks/log/search.html) | [dark](../mocks/log/search.dark.png), [light](../mocks/log/search.light.png) |
| `log/search-none` | A search, or a filter, that no row passes: “Nothing matches” | [page](../mocks/log/search-none.html) | [dark](../mocks/log/search-none.dark.png), [light](../mocks/log/search-none.light.png) |
| `log/from-history` | Opened by History on a dApp’s details page: the dApp’s name already in the search, and its rows alone | [page](../mocks/log/from-history.html) | [dark](../mocks/log/from-history.dark.png), [light](../mocks/log/from-history.light.png) |
| `log/cleared` | After Clear all: one session, and the line that says the log was cleared | [page](../mocks/log/cleared.html) | [dark](../mocks/log/cleared.dark.png), [light](../mocks/log/cleared.light.png) |
| `log/changes` | The lines of what the user changes: permissions, Auto-approve, storage, Freedom Agent’s control, deletions, exports, a declined request, a removal | [page](../mocks/log/changes.html) | [dark](../mocks/log/changes.dark.png), [light](../mocks/log/changes.light.png) |
<!-- /generated:states -->

## 3. Elements

The page is one column. The page as a whole is `dapps-log-page`. From
the top:

1. **Back link** (`log-back`): "← All dApps" (`log.back`).
2. **Heading.** "Activity Log" (`log.title`).
3. **Kept line**, under the heading: "Kept 90 days" (`log.kept`). A
   host that keeps entries longer (`SPEC.md` §6.12) says its own number
   of days.
4. **Toolbar**, one row:
   - at the left, the **search field** (`log-search`), then the **Type**
     button (`log-filter-type`), then the **Who** button
     (`log-filter-who`);
   - at the right, **Export** (`log-export`), then **Clear all**
     (`log-clear`).
5. **The box** (`log-sessions`), which holds the sessions (§3.1). Its
   accessible name is "Activity log" (`log.box.name`) and it is given to
   assistive technology as a log. It can take the keyboard's focus.

### 3.1 The sessions

The box lists every session the store holds (`SPEC.md` §6.12), the
oldest at the top and the latest at the bottom. Each session is
`dlog-session`.

**An earlier session** is one line, a button (`dlog-past-session`). Left
to right: "▸" (`log.row.closed`) while it is closed and "▾"
(`log.row.open`) while it is open; the word "session"
(`log.session.past`); then when it ran, "{day} {month} {year} {time} –
{time}" (`log.session.span`), its start and the time of its end as
§3.4.3 writes them, with the end's date too when the session ended on
another day. A session that Freedom's exit did not end is given the time
of the last thing it holds. The line's tooltip is "{start} to {end}"
(`log.session.span.tooltip`), each written whole as §3.4.3 writes a date
and time. While the session is open its lines follow under its line, the
oldest first, and the button is given to assistive technology as open;
closed, as closed.

**The latest session** is always open and its line is no button
(`dlog-new-session`). Left to right: the rule "──" (`log.session.rule`);
the words "new session" (`log.session.new`); then when it started,
"{day} {month} {year} {time}" (`log.session.start`), whose tooltip is
the same moment written whole (`log.time.tooltip`). A session starts at
the first unlock after Freedom is opened (§6.12). Its lines follow, the
oldest first and the newest last.

A session shown with no line has one line in their place: "nothing has
happened yet" (`log.session.none`).

When no line of any session passes the filters and the search, the box
holds no session and one line: "Nothing matches" (`log.none.filter`).

### 3.2 The menus

**Type** (`log-filter-type-option`) has six lines and **Who**
(`log-filter-who-option`) four, in this order. In each menu the chosen
line carries a check and is given to assistive technology as the one
chosen; when the page opens that is "All" in both. Each of the two
buttons is given to assistive technology as one that opens a menu, open
or closed.

| Menu | Line | Keeps |
|---|---|---|
| Type | "All" (`log.type.all`) | every line |
| Type | "Session" (`log.type.session`) | the lines labelled Session: the identity unlocked or locked |
| Type | "Settings" (`log.type.settings`) | the lines labelled Settings: a setting or a permission changed, or a dApp's standing other than its being added or removed |
| Type | "Files" (`log.type.files`) | the lines labelled Files: what was done to files from the host's own pages, and what Freedom Agent did with shared files |
| Type | "Safe" (`log.type.safe`) | the lines labelled Safe: what was done to a Safe from a details page |
| Type | "dApp" (`log.type.dapp`) | the lines labelled with a dApp's name: its visits, its being added, re-added or removed, a permission it gave up, a tab of its that Freedom Agent held |
| Who | "All" (`log.who.all`) | every line |
| Who | "User" (`log.who.user`) | the lines whose who is User: what the user did, and what a dApp did while the user used it |
| Who | "Agent" (`log.who.agent`) | the lines whose who is Agent: what Freedom Agent did, and what a dApp did on a tab it held |
| Who | "Browser" (`log.who.browser`) | the lines whose who is Browser: what Freedom did by itself |

Which label and which who a line has is in §3.4.2.

### 3.3 The screens in place of the page

Before the first unlock of a session, and while no identity exists, the
page is not shown. In its place stands the screen `freedom://dapps`
shows then, which the launcher's description holds (`launcher.md` §3.3,
and its §4 for the two buttons): `dapps-page-unlock`
with "Locked" (`launcher.locked.title`), "Unlock your identity to use
dApps" (`launcher.locked.text`) and **Unlock**
(`dapps-page-unlock-btn`); or `dapps-page-identity` with "Identity
needed" (`launcher.identity.title`), "Create an identity to use dApps"
(`launcher.identity.text`) and **Create identity**
(`dapps-page-identity-btn`). Once the identity is unlocked, or created,
the page is shown as §1 says.

### 3.4 The lines

The host keeps one log store and shows it in three places (`SPEC.md`
§6.12): this page, the Activity log of the dApps pane, and the activity
log of each dApp's details page, which lists that dApp's visits alone. A
line and an entry read the same wherever they are shown; where one of
the three differs, this section says so. §3.4.1 to §3.4.4 say how a line
is built, and §3.4.5 to §3.4.11 give every line by what writes it.

#### 3.4.1 A line

A line is `dlog-row`, and what it shows at rest is its head
(`dlog-row-head`). Left to right:

| Part | Holds |
|---|---|
| time | "{hours}:{minutes}" (`log.row.time`): when, by the 24-hour clock, two figures each ("09:18"). A line of another day than the one its session started on has the day and month before it ("5 Nov, 00:12"; `log.row.time.other-day`). A line that stands for several things (a visit, a conversation, a held tab, folded lines) has the time of the first. The time's tooltip is the same moment with its date, written whole as §3.4.3 says (`log.time.tooltip`) |
| who | "User" (`log.row.user`), "Agent" (`log.row.agent`) or "Browser" (`log.row.browser`): who acted (§3.4.2) |
| mark | on a line that opens only: "▸" (`log.row.closed`) while it is closed, "▾" (`log.row.open`) while it is open |
| label | "Session" (`log.label.session`), "Settings" (`log.label.settings`), "Files" (`log.label.files`), "Safe" (`log.label.safe`), or on a dApp's own line the dApp's name (§3.4.3); then ":" (`log.row.colon`). On a details page, where every line is a visit of the one dApp, the label is "Visit" (`details.activity.visit`) |
| what was done | the line's words (§3.4.5 to §3.4.10) |

The label names the kind of the line, and the Type filter goes by it. A
dApp's name as a label is in the connected colour (`SPEC.md` §10.1,
§10.2); "Settings" is in beige, the shade the host's (§10.2); "Session"
has no colour (§10.2). The word is always there, so colour is never the
only sign of a kind (§10.2). What the reference pages give "Files" and
"Safe" is in §6.

**A line that opens.** Three kinds of line are buttons: a dApp's visit,
a conversation of Freedom Agent, and a tab Freedom Agent held. Pressed,
the line opens in place to its **entries** (`dlog-entry`), one line
each, under what was done; pressed again, it closes. It is given to
assistive technology as open or closed. On this page and in the pane the
entries run oldest first; on a details page newest first. An open line
with no entry shows "no actions" (`log.entry.none`). Every other line is
no button and opens to nothing.

#### 3.4.2 Who and label

Who is the one who acted: the user, Freedom Agent, or Freedom by itself.
A dApp is never who: its own lines have the one who was using it.

| Line | Who | Label |
|---|---|---|
| a dApp's visit | User; Agent for a visit made while Freedom Agent held the tab (below) | the dApp's name |
| a permission the dApp gave up | as the visit it happened in; User when it happened in none | the dApp's name |
| a dApp added, re-added after the signing-key warning, or removed | User | the dApp's name |
| a tab of a dApp that Freedom Agent held | Agent | the dApp's name |
| what Freedom Agent did with shared files in a conversation | Agent | Files |
| one of the pane's two Agent switches changed | User | Settings |
| the identity unlocked, or locked by the user | User | Session |
| the identity locked by the idle timer, or by no one the entry names | Browser | Session |
| a notice Freedom raised about a dApp | Browser | Settings |
| a Safe value copied or deleted; a Safe emptied, deleted or exported | User | Safe |
| files added, deleted, copied or published; a node entry deleted; a dApp's data, the files or the log exported; development data wiped | User | Files |
| every other change | User | Settings |

**A dApp added or removed.** The lines that say a dApp was added,
re-added or removed are that dApp's own. Its name is their label, so
their words do not repeat it: "Field Notes: Added with safe:store",
"Weather Log: Removed; its shared files were kept". Every other change
to a dApp is labelled Settings and names the dApp in its words.

**Whose a visit is.** A visit has one who: Agent when it was made while
Freedom Agent held the tab, User otherwise. No visit spans the two.
Where a hold begins or ends on a tab that has a visit open, that visit
ends there and another begins, so the calls made before a hold, under it
and after it are three visits, each with its own who (`SPEC.md` §6.12).
The visit that follows is begun only while the dApp is still connected
on that tab, and it is begun whether or not a call follows: a visit
with no call under a hold is a line that reads "0 calls,".

#### 3.4.3 Names, marks and figures

- **A dApp** (`{dapp}`): the name recorded with the entry, or the key
  where it has none. The name's tooltip is the dApp's key. The name is
  never a link.
- **A `dev:` dApp** has "(DEV)" (`log.mark.dev`) after its name wherever
  a line names it, in yellow (`SPEC.md` §10.8).
- **A dApp that is no longer added** has "(removed)"
  (`log.mark.removed`) after its name on each of its lines, the line
  that says it was removed apart; on every one of them, that line too,
  the name's tooltip is "{key} (removed)" (`log.mark.removed.tooltip`).
  Whether a dApp is added is asked as the log is drawn: added again, its
  lines lose the mark. Where both marks apply, "(DEV)" is first.
- **A dApp's Safe** (`{owner} safe`): the name in the possessive, with
  a plain apostrophe: "'s", or the apostrophe alone after a name that
  ends in s ("Kiln's safe", "Field Notes' safe"). The marks follow the
  word "safe": "Sketchbook's safe (DEV)".
- **A file** (`{file}`): its name. Wherever a line names a file, a name
  longer than 32 characters is cut to its first 31 and "…"
  (`log.file.cut`), and its tooltip is then the whole name. The search
  reads the whole name, so a word of the part cut off finds the line.
  The entries of a visit have names whole.
- **Freedom Agent** is "Agent" as who and "Freedom Agent" in a line's
  words. A file it added has the author `agent`.
- **The user** is "User" as who and "you" in an entry ("you approved").
- **Freedom** is "Browser" as who.
- **Permissions** (`{permissions}`, `{permission}`) are written by
  their ids, with commas: "safe:store, files:own".
- **Versions**: "v{from} → v{to}". Where neither is known the versions
  and the comma before them are left out; where one is, the other is
  "v?".
- **A size** (`format.size`): B, KB, MB, GB or TB, in powers of 1024.
  Bytes are whole ("900 B"); from KB on a figure below ten has one
  decimal and any other none ("3.0 KB", "48 KB"). A storage figure the
  user set (an allowance, Total dApp storage) drops ".0": "8 GB".
- **A count** takes the singular for one: "1 call,", "1 file", "1
  shared file", "1 prompt answered". A folded entry has "×{count}"
  after its first word, and a folded line " (×{count})" at its end.
- **A time.** A line has "09:18". A session's start is "4 Nov 2026
  09:18": the day without a leading nought, the month's first three
  letters in English, the year, then the time as a line has it. A line
  of another day than its session's start has "5 Nov, 00:12", the day
  and month before its time (`log.row.time.other-day`;
  `log/another-day`). A visit has "09:18 to 09:21" (§3.4.6). An idle limit
  is "15 min", or "2 h" when it is whole hours. Every tooltip that
  gives a time gives the date and the time whole in the form of a
  session's start, "4 Nov 2026 09:18" (`format.time`), and so does
  every other dApps surface: a time never follows the platform's
  language or region (`SPEC.md` §10).
- **The author's words.** The release note on the line of an approved
  update is set in quotation marks, kept as it was written, and is
  never read as markup or as a link (`SPEC.md` §11 N12).

#### 3.4.4 Folding

The store folds and never drops (`SPEC.md` §6.12). On a line it reads so:

- **Calls in a visit.** Calls with the same method, target and answer
  are one entry: "×{count}" after the method, the sizes summed, and a
  tooltip that gives the first call's time and " to " the last's. Calls
  that failed alike, or that a limit stopped alike, are one entry
  whatever they aimed at. Reads of other authors' shared files are one
  entry for each method and type of file, and listings and
  subscriptions one for each method. A Files call that leaves a file
  with another mark starts an entry of its own (`providers/files.md`
  §9.6). Beyond two hundred entries of one provider in a visit that
  name what they acted on, and beyond two thousand in a day, further
  calls are one entry for each method and answer, which names nothing
  (§6.12).
- **Files deleted.** A delete that follows another with nothing else
  recorded between them, a dApp's call included, by the same hand and
  for the same dApp (or for none), joins it: "Deleted files from {dapp}
  (×{count})". The count is of the lines joined, not of files. The
  deletes of a previous build's files are a kind of their own: they
  join one another and no other delete.
- **Files added** do not fold. Each pick of the user's is a line of its
  own, which names the first file it added (§3.4.7).
- **Visits beyond a day's hundred** of one dApp are one line, "{count}
  more visits, {count} calls," (§3.4.6). Its entries are one for each
  method, answer and ending, and name nothing they acted on.
- **Freedom Agent.** Everything it did with shared files in one
  conversation is one line, and every prompt answered on one stretch of
  holding a tab is one line. Inside a conversation the same file read
  again, or added again, is one entry with "×{count}"; beyond two
  hundred files, further ones are one entry for reading and one for
  adding, which name none ("more files").

#### 3.4.5 An entry of a visit

One entry stands for a call of the dApp, or for several folded. Left to
right: the method (`log.entry.method`); "×{count}" (`log.entry.count`)
when it is folded; its **facts**, set apart by " · "; and, for a call
that did not run, how it ended, after a further " · " where the entry
has a fact. The facts, in this order: what was acted on; what the
provider's table adds (the provider document's **Activity log**); the
size (§3.4.3); what answered for the call. A call that a grant alone
answered says nothing of its answer, and neither does a call that did
not run. A call the user refused keeps its other facts. A call that
failed, or that a limit stopped, has no fact (§6.12): its method, its
count and how it ended. No entry holds what was written, sent or read,
and a Safe entry never names a key (§6.12).

The entry's tooltip is "{provider} · {time}" (`log.entry.tooltip`): the
provider's id (`wallet` for a transaction) and the date and time whole
(`format.time`), with " to {time}" after it, the last call's time as a
line has it, when the entry is folded.

| Provider | Method | Facts, in order |
|---|---|---|
| Safe | `safe_set` | the size. Never the key (`providers/safe.md` §9.5) |
| Safe | `safe_delete` | none |
| Files | `files_write`, `files_writeJson` | the file's name; its mark; "created" or "overwritten"; the size |
| Files | `files_delete` | the file's name; the size freed |
| Files | `files_rename` | the new name; "was {name}", the old one |
| Files | `files_copy` | the new name; its mark; "from {author}/{name}"; the size |
| Files | `files_setVisibility` | the file's name; its new mark |
| Files | `files_setPublication` | the file's name; the provider's id and the reference |
| Files | `files_read`, `files_readJson`, `files_stat` of another author's file | no name: the type of the files read, or "any type"; "{count} files"; "{count} authors"; the size read |
| Files | `files_list`, `files_subscribe` over the shared folder | the types asked for, with commas, or "no type named" |
| Swarm | `swarm_publishData` | the reference; the content type, where the call gave one; the size |
| Swarm | `swarm_publishFiles` | the reference; "{count} files"; the size |
| Swarm | `swarm_publishChunk` | the reference; the size |
| Swarm | `swarm_createFeed`, `swarm_writeFeedEntry` | the feed's name; the size |
| Swarm | `swarm_updateFeed` | the feed; the reference written |
| Swarm | `swarm_writeSingleOwnerChunk` | the identifier; the size |
| Swarm | `swarm_sendPss`, `swarm_sendGsoc` | "pss" or "gsoc", then the topic; the size |
| Radicle | `radicle_seed`, `radicle_unseed`, `radicle_sync` | the RID |
| Radicle | `radicle_createIssue` | the RID; "issue {id}"; the size |
| Radicle | `radicle_commentIssue`, `radicle_commentPatch` | the RID, then the issue's or the patch's id; the size |
| Radicle | `radicle_editIssueState` | the RID, then the issue's id; "now {state}" |
| the wallet (§6.14) | `transaction` | "chain {id} · {recipient}", "contract creation" where there is no recipient; "value {value}"; the transaction's hash |

The words of an entry:

| id | Words | When |
|---|---|---|
| `log.entry.method` | {method} | the first word of an entry: the method as the dApp called it (`files_write`); `transaction` for a wallet transaction |
| `log.entry.count` | ×{count} | after the method, when the entry stands for more than one call (§3.4.4) |
| `log.entry.fact.mark.shared` | shared | a Files write, copy or change of mark: the mark the file has after it |
| `log.entry.fact.mark.private` | private | the same |
| `log.entry.fact.created` | created | a Files write that made a new file |
| `log.entry.fact.overwritten` | overwritten | a Files write that replaced a file |
| `log.entry.fact.was` | was {name} | `files_rename`: the name the file had before |
| `log.entry.fact.from` | from {author}/{name} | `files_copy`: the file copied, by its author’s key and its name |
| `log.entry.fact.publication` | {provider} {reference} | `files_setPublication`: the provider’s id and the reference recorded |
| `log.entry.fact.any-type` | any type | reads of another author’s shared files that carry no type, in place of the type |
| `log.entry.fact.files` | {count} files | reads of another author’s shared files: how many different files were read (“1 file”). `swarm_publishFiles`: how many files were published |
| `log.entry.fact.authors` | {count} authors | reads of another author’s shared files: of how many authors (“1 author”) |
| `log.entry.fact.no-type` | no type named | a listing or a subscription over the shared folder that named no type, in place of the types |
| `log.entry.fact.issue` | issue {id} | `radicle_createIssue`: the id of the issue made |
| `log.entry.fact.now` | now {state} | `radicle_editIssueState`: the state the issue has now |
| `log.entry.fact.value` | value {value} | a wallet transaction: the value sent, in the chain’s smallest unit |
| `log.entry.tooltip` | {provider} · {time} | the tooltip of an entry of a call, as above |
| `log.entry.none` | no actions | in place of the entries, under an open line that has none (§3.4.1) |

What answered, and how a call ended:

| id | Words | When |
|---|---|---|
| `log.entry.fact.auto` | auto-approved | the last fact of a call that ran: it ran under Auto-approve, or as a file add or copy auto-approved on a tab Freedom Agent held (§6.12, `via: "always-allow"`) |
| `log.entry.fact.prompt` | you approved | the user approved the call on its own prompt (`prompt`) |
| `log.entry.fact.custody` | you approved (Agent tab) | the user approved it on a tab Freedom Agent held (`custody`) |
| `log.entry.fact.wallet` | wallet approval | the wallet’s own approval answered (`wallet`) |
| `log.entry.outcome.refused` | refused | the end of the line of a call the user refused on its prompt |
| `log.entry.outcome.refused.custody` | refused (Agent tab) | the same, on a tab Freedom Agent held; also a call refused there with no prompt, because Freedom Agent’s control is switched off for the dApp (`SPEC.md` §9.2) |
| `log.entry.outcome.failed` | failed: {reason} | the end of the line of a call that failed once it came to act: the reason, a comma, the code, each when the entry has it (“failed” alone otherwise) |
| `log.entry.outcome.limited` | stopped by a limit: {reason} | the end of the line of a call a limit stopped: the reason, a comma, the code (“stopped by a limit” alone otherwise) |

#### 3.4.6 A dApp's own lines

Labelled with the dApp's name. The lines that say the dApp was added,
re-added or removed are its own as well; §3.4.7 has them, each with the
control that writes it.

| id | Words | When |
|---|---|---|
| `log.line.visit` | {count} calls, | one line for each visit of an added dApp (`SPEC.md` §6.12): how many calls it holds, a folded call counted each time (“1 call,” for one), then when it ran. It opens to its entries (§3.4.5). The one line that a day’s visits beyond the hundredth fold into starts “{count} more visits, ” (“1 more visit, ”) |
| `log.visit.when` | {start} to {end} | after the calls: the visit’s start, then “ to now” while it is open or “ to {time}” once it has ended. The start alone for a visit with no end but its start: one cut short that holds no entry, and one a call opened for itself (§6.12). On a details page the day comes first: “today, ”, “yesterday, ” or “2 Nov, ” |
| `log.line.capability-relinquished` | Gave up {permissions} | the dApp gave permissions up: `dapp_relinquish`, or `radicle_disconnect`, which gives up every Radicle permission it holds. The permissions by their ids. Nothing is written when it held none of them |

#### 3.4.7 Changes the user made

Who is User. The label is Settings, or Files or Safe as §3.4.2 says; the
lines that say a dApp was added, re-added or removed have the dApp's
name for their label, and so no name in their words.
The lines are grouped by the surface whose control writes them; a line
that two surfaces write is under the first and names the other.

**The consent sheet, the notices and Remove dApp.**

| id | Words | When |
|---|---|---|
| `log.line.dapp-added` | Added with {permissions} | **Add** on a dApp’s first consent sheet: the permissions granted, by their ids |
| `log.line.dapp-added.none` | Added with no capability | the same, with no permission granted |
| `log.line.capability-granted` | Granted {permissions} to {dapp} | **Add** on a later request’s sheet: the permissions it granted that the dApp did not hold, or held with another scope. Also a permission switched on on the details page |
| `log.line.capability-revoked` | Revoked {permissions} from {dapp} | a later request’s sheet answered with a held permission switched off. Also a permission switched off on the details page |
| `log.line.sheet-declined` | Declined a request from {dapp} for {permissions} | a consent sheet of an added dApp declined: the permissions it asked for. A site that was never added leaves no line (§6.12) |
| `log.line.update-approved` | Approved the {dapp} update, v{from} → v{to}; granted {added}; it no longer has {removed}. From the author: “{note}” ({url}) | **OK** on the update notice. “, v{from} → v{to}” when a version is known; “; granted …” when the build added permissions the user approved; “; it no longer has …” when it dropped permissions the dApp held; then “. From the author: ”, the release note the notice showed, in quotation marks, and its address in brackets, each when there was one |
| `log.line.rotation-accepted` | Accepted the signing-key rotation of {dapp} | written after that line when the approved build is signed by a rotated key (§5.7) |
| `log.line.notice-declined.update` | Declined the {dapp} update, v{from} → v{to} | **Decline** on the update notice; the versions as above |
| `log.line.notice-acknowledged.missing` | Acknowledged the missing manifest of {dapp} | **OK** on Update failed, for a build with no manifest |
| `log.line.notice-acknowledged.invalid` | Acknowledged the invalid manifest of {dapp} | **OK** on Update failed, for a manifest that does not validate |
| `log.line.dapp-readded` | Re-added after the signing-key warning; the previous build’s data was set aside | **Re-add…** on Signing key changed |
| `log.line.dapp-removed.kept` | Removed; its shared files were kept | **Remove** on the Remove dApp sheet, its shared files kept |
| `log.line.dapp-removed.removed` | Removed; its shared files were removed too | the same, its shared files removed with it |
| `log.line.dapp-removed.key-change` | Removed after the signing-key warning; its shared files were kept | **Remove** on the Remove dApp sheet while the signing-key warning waits unanswered, whether **Remove…** on the warning raised the sheet or **Remove** on the details page did (`sheets.md` §4), its shared files kept: the removal after the warning that `SPEC.md` §6.12 has the log record |
| `log.line.dapp-removed.key-change.removed` | Removed after the signing-key warning; its shared files were removed too | the same, its shared files removed with it |

**The prompts for a call.**

| id | Words | When |
|---|---|---|
| `log.line.always-allow.on` | Auto-approve turned on for {permission} in {dapp} | Auto-approve ticked on a per-call prompt that was then allowed, where it was not on already. Also Auto-approve ticked for a permission on the details page. The permission by its id |
| `log.line.allowance-changed` | Storage allowance set {from} → {to} for {dapp} | a larger allowance accepted on the storage prompt: “, from the storage prompt” follows the dApp’s name. Without those words, the allowance changed on the details page. The figures as §3.4.3 writes a storage figure |
| `log.line.agent-auto-approve` | Auto-approve adding files under Freedom Agent turned on for {dapp} | Auto-approve ticked on a custody prompt for a file write or copy that was then allowed: “adding” for a write, “copying” for a copy. Also either box under Freedom Agent’s control on the details page, ticked or cleared: “adding” or “copying”, “on” or “off”. An “off” line is also written, before the line of what caused it, for each box that was ticked when Freedom Agent’s control is switched off for the dApp and when its manifest is found missing or invalid, when `files:own` is revoked or relinquished, and on a signing-key change (`SPEC.md` §9.2, §5.6, §5.7). None is written when the dApp is removed: its removal line says all |

**The dApps pane.**

| id | Words | When |
|---|---|---|
| `log.line.dapp-paused` | Paused {dapp} | **Pause**, in the banner or on the details page |
| `log.line.dapp-resumed` | Resumed {dapp} | **Resume**, in the banner or on the details page |
| `log.line.agent.switch` | "Agent can read shared files" turned on | one of the two Agent switches of the pane’s Settings changed: the switch’s own words in straight quotation marks, “read” or “add”, then “turned on” or “turned off” |
| `log.line.pool-cap-changed` | Total dApp storage set {from} → {to} | Total dApp storage changed in the pane’s Settings |
| `log.line.developer-setting.on` | Development realm turned on | the developer setting switched on in the pane |
| `log.line.developer-setting.off` | Development realm turned off | it switched off |
| `log.line.dev-wiped` | Wiped development data | development data wiped in the pane. The lines of every `dev:` dApp are gone from the log with it (§10.8); this line stays |

**A dApp's details page.**

| id | Words | When |
|---|---|---|
| `log.line.always-allow.off` | Auto-approve turned off for {permission} in {dapp} | Auto-approve cleared for a permission. Also a later request’s sheet that granted, with another scope, a permission that had Auto-approve on. The reference implementation writes no line for the Auto-approve that a missing or invalid manifest withdraws (§5.6) |
| `log.line.agent-control.on` | Freedom Agent control turned on for {dapp} | Freedom Agent’s control of the dApp switched on |
| `log.line.agent-control.off` | Freedom Agent control turned off for {dapp} | it switched off |
| `log.line.safe-copied` | Value copied from {owner} safe ({size}) | a Safe value copied: its size in brackets when known, never its key |
| `log.line.safe-deleted.value` | Value deleted from {owner} safe | a Safe value deleted; no key is named |
| `log.line.safe-deleted.all` | {owner} safe emptied | the Safe emptied |
| `log.line.safe-deleted.previous-build` | {owner} previous-build safe deleted | the Safe a previous build left, deleted |
| `log.line.safe-deleted.previous-identity` | {owner} previous-identity safe deleted | what a previous identity left of the Safe, deleted |
| `log.line.data-exported.safe` | {owner} safe exported | the Safe exported, once the files are written |
| `log.line.data-exported.held-safe` | {owner} previous-build safe exported | a previous build’s Safe exported |
| `log.line.data-exported.dapp` | Exported the data of {dapp} | **Export** in the Settings of the details page, once the files are written. The Remove dApp sheet has no export of its own |
| `log.line.provider-control.unseed` | Unseeded {repository} ({provider}) for {dapp} | a repository unseeded in the Radicle section: its RID, then the provider’s name in brackets |
| `log.line.wallet-disconnected` | Disconnected the wallet from {dapp} | the wallet disconnected in the Wallet section |

**`freedom://files`** and the publish page it sends a file to.

| id | Words | When |
|---|---|---|
| `log.line.files-added` | Added {file} | **Add**, one file added: its name, cut when it is long (§3.4.3). A line of its own: adds do not fold (§3.4.4) |
| `log.line.files-added.more` | Added {file} and {count} more | **Add**, several files added in one pick: the name of the first of them, then how many others (“and 1 more”). A file that could not be added is not counted and is never the one named |
| `log.line.files-deleted` | Deleted {count} files from {dapp} | **Delete** on a file: “Deleted 1 file”, with “ from {dapp}” when the file was an added dApp’s. Folded: “Deleted files from {dapp} (×{count})” |
| `log.line.files-deleted.previous-build` | Deleted {count} files from {dapp} (previous build) | **Delete** on a file a previous build left (`files.md` §3.4): “Deleted 1 file from {dapp} (previous build)”. Folded with its own kind alone: “Deleted files from {dapp} (previous build) (×{count})” (`log/previous-build-delete`) |
| `log.line.file-copied` | Copied {file} from {dapp} ({mark}, {size}) | **Copy** on a file: its name, “ from {dapp}” when it is an added dApp’s, then its mark and its size in brackets, each when known |
| `log.line.file-copied-to-shared` | Copied {file} from {dapp} to Shared | **Copy to Shared** on a dApp’s private file. From a previous build’s file: “Copied {file} from {dapp} (previous build) to Shared” |
| `log.line.file-copied-to-shared.swarm` | Copied {file} from Swarm to Shared | **Copy to Shared** on a Swarm entry |
| `log.line.node-entry-deleted` | Deleted {name} from the {provider} node | **Delete** on a Swarm entry or a repository: its name as the page showed it, then “Swarm” or “Radicle” |
| `log.line.file-published` | Published {file} from {dapp} to {provider} | **Publish** on the publish page, for a file sent there from `freedom://files`: “ from {dapp}” when the file is an added dApp’s; the provider by its name |
| `log.line.data-exported.files` | Exported files | a line of **Export**’s menu; **Export** on a previous build’s file |

**This page.**

| id | Words | When |
|---|---|---|
| `log.line.data-exported.log` | Exported the log | **Export** on this page |
| `log.line.log-cleared` | Cleared the log | **Clear all** on this page: the first line of the log it leaves |

#### 3.4.8 What Freedom does by itself

Who is Browser and the label is Settings. The idle timer's lock is of
this kind too and is with the session's lines (§3.4.10).

| id | Words | When |
|---|---|---|
| `log.line.notice-raised.update` | Update waiting for {dapp}, v{from} → v{to} | Freedom found a new build of an added dApp (§5.2). The versions as on the line that approves it; “ (signing key rotated)” after them when the build’s key is a rotation |
| `log.line.notice-raised.missing` | Found the manifest of {dapp} missing | Freedom found the latest build has no manifest (§5.6) |
| `log.line.notice-raised.invalid` | Found the manifest of {dapp} invalid | Freedom found the latest build’s manifest does not validate |
| `log.line.notice-raised.key-change` | Found the signing key of {dapp} changed | Freedom found a build signed by another key (§5.7) |

#### 3.4.9 Freedom Agent

Who is Agent. A conversation's line is labelled Files; a held tab's
line has the dApp's name. A held tab opens to the dApp's calls answered
there, each the same entry as in the dApp's visit (§3.4.5), and to the
answers about Safe reads. An entry of Freedom Agent's has the time alone
as its tooltip (`log.time.tooltip`). The two switches that let Freedom
Agent read and add shared files are the user's settings (§3.4.7).

| id | Words | When |
|---|---|---|
| `log.line.agent.conversation` | Read {count} shared files, added {count} shared files, listed shared files (×{count}), {count} other actions | one line for each conversation in which Freedom Agent used shared files, at the time of the first: what it did, by its entries, each part only when it happened, in this order, the first letter a capital. “1 shared file” for one; “ (×{count})” after “listed shared files” only when it listed more than once; “1 other action”. The line opens to the entries |
| `log.line.agent.custody` | Held the tab, {count} prompts answered | one line for each stretch Freedom Agent held a tab of an added dApp, labelled with the dApp’s name: how many entries it opens to (“1 prompt answered”) |
| `log.entry.agent.listed` | listed | an entry of a conversation: Freedom Agent listed shared files. Then the types it asked for, with commas (“no type named” for none), and how many files it got |
| `log.entry.fact.returned` | {count} files returned | that count (“1 file returned”) |
| `log.entry.agent.read` | read | Freedom Agent read a shared file. Then “{author}/{name}” (the author’s key, or `agent` or `user`), the file’s type and its size |
| `log.entry.agent.added` | added | Freedom Agent added a shared file. The same facts; its author is `agent` |
| `log.entry.fact.more` | more files | in place of those facts on the one entry that further files of a conversation fold into, beyond two hundred (§3.4.4) |
| `log.entry.agent.safe` | safe | an entry of a held tab: the answer about Safe reads (§9.2), followed by one of the three lines below |
| `log.entry.safe-read.allowed` | you allowed safe reads on this tab | the user allowed the Safe read prompt |
| `log.entry.safe-read.refused` | you refused safe reads on this tab | the user rejected it |
| `log.entry.safe-read.setting` | safe reads refused on this tab: Freedom Agent control is off for this dApp | no prompt was shown: Freedom Agent’s control is switched off for the dApp |

#### 3.4.10 The session

The label is Session.

| id | Words | When |
|---|---|---|
| `log.session.rule` | ── | the start of the line that heads the latest session |
| `log.session.new` | new session | after the rule |
| `log.session.start` | {day} {month} {year} {time} | after “new session”: the first unlock of the session (“4 Nov 2026 09:18”) |
| `log.session.past` | session | the line of an earlier session, on this page only |
| `log.session.span` | {day} {month} {year} {time} – {time} | after “session”: its start and the time of its end (“2 Nov 2026 09:30 – 10:00”), the end’s date too when it is another day’s |
| `log.session.span.tooltip` | {start} to {end} | the tooltip of that line: both moments with their dates, each written whole (`format.time`): “2 Nov 2026 09:30 to 2 Nov 2026 10:00” |
| `log.session.none` | nothing has happened yet | under the line of a session that has no line |
| `log.line.session.unlocked` | Identity unlocked | the identity unlocked, after the session’s first unlock (which is the session’s start and has no line) |
| `log.line.session.locked` | Identity locked | the identity locked by the user. Who is User; Browser when the lock names no one |
| `log.line.session.locked.idle` | Identity locked ({limit} idle) | the identity locked by the idle timer: the limit that ran out, in minutes (“15 min”) or in hours when whole (“2 h”); “(idle)” alone when the entry holds none. Who is Browser |

#### 3.4.11 Lines nothing writes now

The catalogue has words for these, and a host shows them where its store
holds such an entry. No control of the reference implementation writes
them now, or they stand for an entry of a kind the host does not know.
Who is User and the label is Settings, but for these: who is Browser on
"Raised a notice for {dapp}"; the label is Safe on "Data deleted from
{owner} safe" and Files on the two lines about files and on "Exported
data"; a conversation's line is as §3.4.9 says; and "{event}" has the
who its entry names.

| id | Words | When |
|---|---|---|
| `log.line.dapp-added.auto` | Added with {permissions}; Auto-approve on for {list} | a dApp added with Auto-approve already on for some permissions. The consent sheet grants none with Auto-approve, so nothing writes this |
| `log.line.notice-declined.other` | Closed a notice for {dapp} without an answer | a notice that is no update closed with no answer. Only the update notice has a **Decline** |
| `log.line.capability-paused` | Paused {permission} in {dapp} | one permission paused. No control of the reference pages pauses one permission |
| `log.line.capability-resumed` | Resumed {permission} in {dapp} | a paused permission resumed: the details page’s switch writes it for a permission that is held and paused, which nothing now leaves so |
| `log.line.activity-cleared` | Cleared the activity list of {dapp} | a dApp’s activity list cleared on its details page (§6.12). The reference details page has no such control |
| `log.line.files-deleted.previous-identity` | Deleted the files left by a previous identity | kept from an earlier log: the files a previous identity left, deleted on `freedom://files` |
| `log.line.files-added.count` | Added {count} files | kept from an earlier log: files added, recorded with no name: how many (“Added 1 file”). Such lines in a row read “Added files (×{count})” |
| `log.line.file-remarked` | Marked {file} from {dapp} {mark} | kept from an earlier log: a file’s mark changed on `freedom://files`: the file, “ from {dapp}”, then `shared` or `private`. Folded: “Re-marked files from {dapp} (×{count})” |
| `log.line.provider-control.delete` | Deleted {item} ({provider}) for {dapp} | a provider’s own delete, used for the user from a details page. No section has one now |
| `log.line.provider-control.other` | Used {action} on {item} ({provider}) for {dapp} | any other control of a provider’s section: the control’s own name |
| `log.line.notice-raised.other` | Raised a notice for {dapp} | a notice of a kind this host has no words for |
| `log.line.safe-deleted.other` | Data deleted from {owner} safe | a Safe deletion of a kind this host has no words for |
| `log.line.data-exported.other` | Exported data | an export of a kind this host has no words for |
| `log.line.agent.conversation.none` | No file actions | a conversation of Freedom Agent that holds no entry |
| `log.line.event` | {event} | an entry of a kind this host has no words for: the entry’s own name |
| `log.session.none.filter` | nothing matches | under a session’s line when a filter leaves it no line. This page leaves such a session out (§5), so it is not drawn here |

## 4. Controls

"Unlock" says whether the control first asks for the identity to be
unlocked when it is locked: none on this page does (`SPEC.md` §6.12,
§10.7). Before the first unlock of a session none of them is on screen
(§3.3). "Log" names the line the control writes by its id in the
catalogue.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `log-back` | ← All dApps | Shows `freedom://dapps` in this tab | no | none | nothing | |
| `log-search` | "Search…" (`log.search`) while empty; accessible name "Search the log" (`log.search.name`) | As it is typed, with no button to press, keeps the lines that hold every word typed, whatever the case and each word wherever it is: in who acted, in the line as it reads (its label, what was done, a release note, a visit's times, the marks), in its dApp's name or key, or in one of its entries, the entry of a closed line too. Of an entry of a call these are read: the method, what was acted on, the provider's facts, what answered, how it ended. Of an entry of Freedom Agent: its first word, the file's author, name and type, the types a listing asked for, the words about Safe reads. A line kept for an entry stays closed. A line's time, an entry's count and size, and the number of files a listing returned are not read. The sessions are then shown as §5 says for a filter. Emptied, with no filter chosen, the box is as the page opens. From **History** on a details page the field holds that dApp's name as the page opens (§1) | no | none | nothing | |
| `log-filter-type` | "Type" (`log.filter.type`), then the line chosen | Opens the Type menu (§3.2), or closes it. Opening it closes the Who menu | no | none | nothing | |
| `log-filter-type-option` | a line of that menu | Keeps the lines with that label and closes the menu; "All" keeps every line. The button then names the line chosen. The search and the two filters hold together: a line is kept when it passes all three | no | none | nothing | |
| `log-filter-who` | "Who" (`log.filter.who`), then the line chosen | Opens the Who menu (§3.2), or closes it. Opening it closes the Type menu | no | none | nothing | |
| `log-filter-who-option` | a line of that menu | Keeps the lines of that who and closes the menu; "All" keeps every line. The button then names the line chosen | no | none | nothing | |
| `log-export` | Export (`log.export`) | Writes the whole log, whatever the search and the filters show, to a file the user names in the platform's save box, titled "Export the activity log" (`picker.log`). The file is JSON lines (below). Nothing is written when the box is dismissed | no | none | "Exported the log" (`log.line.data-exported.log`), written after the file, so the file does not hold it; nothing when the box is dismissed or the file could not be written | |
| `log-clear` | Clear all (`log.clear`) | Deletes the whole store: every session, and with them every dApp's activity as its details page lists it. The log then holds one session, with the start of the session that is running, whose first line is the one this writes. A dApp connected in an open tab begins a new visit. The search and the filters stay as they are | no | the platform's confirm: "Clear the whole log? Every session and every dApp’s activity is deleted. This cannot be undone." (`log.clear.confirm`) | "Cleared the log" (`log.line.log-cleared`) | |
| `dlog-past-session` | "▸", "session", and when it ran; "▾" while open | Opens the earlier session in place to its lines, or closes it. With no filter and no search the page keeps which sessions are open for as long as it stays open, until a search or a filter is cleared (§5) or **Clear all** | no | none | nothing | absent for the latest session, which is always open |
| `dlog-row-head` | a line that opens (§3.4.1) | Opens the line in place to its entries, or closes it. The page keeps which lines are open through every redraw, a change of the search or of a filter included, until **Clear all** | no | none | nothing | a line with nothing to open is no button |

**The exported file.** Text in UTF-8, one JSON object a line, each line
ended by a line feed. The sessions come oldest first. Each starts with
its own line; after it, in order of time, come a line for each of its
visits, a line for each conversation of Freedom Agent and each stretch
it held a tab, and every entry as the store holds it. Where times are
equal a session's visits come before its groups and its groups before
its entries. Every line but a session's own has `session`, the id of
its session.

| Line | Fields |
|---|---|
| a session | `type: "session"`, `event: "new"`, `session` (its id), `time` (its start), `end` (`null` for the session that is running, and for one Freedom's exit did not end) |
| a visit | `type: "visit"`, `session`, `id`, `time` (its start), `end` (`null` while it is open, and for one cut short), `dapp` (`key`, `name`, `version`); `folded: true` and `visits`, how many, on the line a day's further visits fold into; `agent: true` on a visit made while Freedom Agent held the tab |
| a conversation, a held tab | `type: "group"`, `session`, `id`, `kind` (`conversation` or `custody`), `time`, `end` (the last thing in it); `dapp` on a held tab's |
| a call | `session`, `id`, `type: "dapp"`, `time`, `dapp`, `visit`, `provider`, `action`, `outcome`, and where the entry has them `via`, `target`, `size`, `detail`, `code`, `reason`, `count`, `until` (`SPEC.md` §6.12); `group`, the id of the held tab's line, on a call answered on a tab Freedom Agent held |
| a change | `session`, `id`, `time`, `type: "change"`, `event`, `by`, and where the entry has them `dapp`, `detail`, `visit`, `count`, `until`. The `detail` of a copy to Shared has `from` (`private`, `previous-build` or `swarm`), and that of a delete has `from: "previous-build"` when the file was a previous build's, and that of an add has `name`, the whole name of the first file added, and `files`, how many were added |
| an entry of Freedom Agent | `session`, `id`, `time`, `type: "agent"`, `event` (`switch`, `listed`, `read`, `added`, `safe-read`), and where the entry has them `group`, `detail`, `author`, `name`, `fileType`, `size`, `count`, `until`, `dapp`, `outcome` |
| a lock, an unlock | `session`, `id`, `time`, `type: "session"`, `event` (`locked`, `unlocked`), `by` where the entry names who; `reason: "idle"` and `idleMs` on the idle timer's lock |

Times are in milliseconds since 1970 and sizes in bytes. The order of
the fields in a line is the host's. The file holds what the log holds
and no more: no content, and never a Safe key (§6.12). A sample is
[`export-sample.jsonl`](../mocks/log/export-sample.jsonl).

## 5. By state

- **No identity; before the first unlock.** The launcher's screen stands
  in place of the page (§3.3): no heading, no toolbar, no box.
- **A session with no line yet.** Under its line: "nothing has happened
  yet". A new profile shows the latest session so
  ([`log/empty`](../mocks/log/empty.html)); an earlier session in which
  nothing happened shows the same once it is opened.
- **Earlier sessions kept** (`log/sessions`). Each is one closed line
  over the latest session. Opened (`log/earlier-open`), its lines are
  under its line and the latest session stays where it is.
- **Lines opened** (`log/rows-open`). Each open line has its entries
  under it (§3.4.1); a visit with no call has "no actions".
- **A menu open** (`log/type-open`, `log/who-open`). Its lines are
  under its button (§3.2); the box is as it was.
- **A filter chosen, or a search typed** (`log/type-session`,
  `log/type-settings`, `log/type-files`, `log/type-safe`,
  `log/type-dapp`, `log/who-user`, `log/who-agent`, `log/who-browser`,
  `log/search`). Every session with a line that passes is shown open,
  with those lines alone: an earlier one under its line, which still
  closes and opens it until the box is next drawn, and the latest
  under "new session". A session with no such line is left out, the
  latest too, and then no "new session" line is shown; no reference
  page holds the latest left out. Lines that are open stay open. With
  each change the newest line shown is brought into view. When the
  search is empty and both filters read "All", every earlier session
  is closed again, those the user had opened before among them.
- **Nothing passes** (`log/search-none`). The box holds "Nothing
  matches" and no session.
- **Opened from a details page's History** (`log/from-history`). The
  search field holds
  that dApp's name and both filters read "All", so the box is as a
  search for the name leaves it: the sessions that have a line of the
  dApp, or one that names it, open with those lines alone, and the
  others left out; "Nothing matches" when there is none. The field is
  the user's to change: emptied, the whole log is back, every earlier
  session closed.
- **After Clear all** (`log/cleared`). One session, the running one,
  with "Cleared the log" as its first line, and after it a new visit
  for each dApp connected in an open tab. No line is open.
- **A dApp removed** (`log/changes`). Its lines stay, under the name
  and key recorded at the time (`SPEC.md` §10.9), each with "(removed)"
  as §3.4.3 says.
- **The development realm.** A `dev:` dApp's lines sit among the rest
  with "(DEV)" after its name. Once development data is wiped they are
  gone from every session (§10.8). No reference page of this surface
  holds a `dev:` dApp's line; the pane's pages do.
- **Locked after the first unlock.** The page is as it was, and every
  control works (§10.7). A lock and an unlock are each a line.
- **The log changes while the page is open.** The box is drawn again
  with what is new. Its sessions and lines stay open or closed as they
  were. It stays at its end while it is there, and where the user left
  it when they have scrolled away.
- **A session that crosses midnight** (`log/another-day`). A line of
  the session's first day has its time alone; a line of a later day has
  the day and month before it, "3 Nov, 00:33" (§3.4.3,
  `log.row.time.other-day`). How the columns after a wider time are set
  is the host's (§6).
- **A session older than the log keeps.** It is gone from the box.
  The reference implementation drops a session once nothing has been
  written to it for 90 days; it checks at the first unlock after
  Freedom is opened. No reference page holds this.
- **A session the host cannot read.** It is left out, and nothing says
  so. No reference page holds this.

## 6. The host's own

Beyond `README.md`'s general list: the height of the box, and that it
scrolls inside it; the widths of the time and who columns; the step by
which entries are set in; how long a line may be before it wraps; the
colour of the "Files" and "Safe" labels (`SPEC.md` §10.2); how the
exported file is named, and what is said when it cannot be written;
whether the search, the filters and what is open are kept when the
user leaves the page and comes back to it in the same tab; and whether
the host keeps entries longer than 90 days, with the setting for it,
which `SPEC.md` §10.9 puts on this page (the reference pages have
none).

The reference pages also draw these, which bind no host: a terminal
glyph before the heading; glyphs on Export and Clear all, and an arrow
on each filter's button; Clear all in red; the box as a terminal, in a
monospace face on a ground of its own, 560 pixels high; the time, a
visit's times, an entry's facts and counts, and "(removed)" in the muted
colour; "session" and "new session" in bold; the "Files" label in a blue
and the "Safe" label in a green that are the reference's own for those
two providers; the "Session" label in the muted colour; a dot before
each line of the Type menu but "All", in the colour its label has in
the box, grey for "Session"; a rule down the left of an open line's
entries; an underline under a line that opens, and under an earlier
session's times, while the pointer is on it; the release note in
italics; and how a call ended ("refused", "failed", "stopped by a
limit") in red. Export proposes the name
`freedom-session-log-{date}.jsonl`, and says nothing when the file
cannot be written. `freedom://dapps` and this page are one document
there, so the search, the filters and what is open are kept when the
user goes to "← All dApps" and comes back by **Log**; the newest line
is in view again.

A log always holds a session: the page is shown only inside one, and
Clear all leaves one, so the catalogue has no words for an empty log.
The reference implementation has words for entries that lack what a
line needs, which are no part of the catalogue: "a dApp", "a file",
"an entry", "an item", "a provider". One string of the catalogue is
the reference implementation's guard and no host need show it:
"freedomAPI is unavailable on this page." (`page.no-api`), drawn when
the page's script runs outside Freedom.

## 7. Words

<!-- generated:strings log; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `format.time` | {day} {month} {year} {hours}:{minutes} | text, tooltip | a date and time, on every surface and in every tooltip: the day, the month’s first three letters, the year and the 24-hour clock (“2 Nov 2026 09:30”), the same on every computer whatever the system’s language. Where the day is plain from the place the time stands alone (“09:33”, `log.row.time`); a line of another day than its session’s has the day and month before the time (`log.row.time.other-day`); a date alone is the day and month, with the year once it is another year’s (“2 Nov”, `files.added`) |
| `page.no-api` | freedomAPI is unavailable on this page. | text | the reference implementation’s own guard: the whole page, when its script runs where Freedom’s page API is missing (the file opened outside Freedom). No host need show it |
| `log.back` | ← All dApps | text | the link over the page |
| `log.title` | Activity Log | text | the heading of freedom://dapps/log |
| `log.kept` | Kept 90 days | text | under the heading (a host that keeps entries longer says its own number of days) |
| `log.search` | Search… | placeholder | the search field, while empty |
| `log.search.name` | Search the log | accessible name | the search field |
| `log.filter.type` | Type | text | the word on the first filter’s button |
| `log.filter.who` | Who | text | the word on the second filter’s button |
| `log.type.all` | All | text | a line of the Type menu, and on its button while chosen: every line |
| `log.type.session` | Session | text | a line of the Type menu, and on its button while chosen: the identity unlocked or locked |
| `log.type.settings` | Settings | text | a line of the Type menu, and on its button while chosen: a setting or a permission changed, or a dApp’s standing other than its being added or removed |
| `log.type.files` | Files | text | a line of the Type menu, and on its button while chosen: what was done to files from Freedom’s own pages, and what Freedom Agent did with shared files |
| `log.type.safe` | Safe | text | a line of the Type menu, and on its button while chosen: what was done to a Safe from the details page |
| `log.type.dapp` | dApp | text | a line of the Type menu, and on its button while chosen: the lines labelled with a dApp’s name: its visits, its being added, re-added or removed, a permission it gave up, a tab of its that Freedom Agent held |
| `log.who.all` | All | text | a line of the Who menu, and on its button while chosen: every line |
| `log.who.user` | User | text | a line of the Who menu, and on its button while chosen: what the user did, and what a dApp did while the user used it |
| `log.who.agent` | Agent | text | a line of the Who menu, and on its button while chosen: what Freedom Agent did, and what a dApp did on a tab it held |
| `log.who.browser` | Browser | text | a line of the Who menu, and on its button while chosen: what Freedom did by itself: a notice raised, the identity locked |
| `log.export` | Export | text | the first button at the right of the toolbar |
| `log.clear` | Clear all | text | the second button at the right, in red |
| `log.clear.confirm` | Clear the whole log? Every session and every dApp’s activity is deleted. This cannot be undone. | confirm | the system’s confirm box after a click on Clear all |
| `log.box.name` | Activity log | accessible name | the accessible name of the box of lines |
| `log.none.filter` | Nothing matches | text | in the box, when no line of any session matches the filters and the search |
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
| `log.session.past` | session | text | the line of an earlier session, a button that opens it in place |
| `log.session.span` | {day} {month} {year} {time} – {time} | text | after “session”: when it started and ended (“2 Nov 2026 09:30 – 10:00”), with the end’s date too when it is another day’s |
| `log.session.span.tooltip` | {start} to {end} | tooltip | the tooltip of an earlier session’s line: its start and its end, each written as `format.time` gives (“2 Nov 2026 09:30”) |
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
| `picker.log` | Export the activity log | picker title | the title of the system’s own box after Export on freedom://dapps/log |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached log; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
| `log/clear-confirm` | The question before Clear all: “Clear the whole log? Every session and every dApp’s activity is deleted. This cannot be undone.” | A dialog of the system, outside the page. The run reads its words and checks them; they are in strings.json. |
<!-- /generated:unreached -->
