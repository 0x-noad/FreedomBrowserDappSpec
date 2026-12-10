# `freedom://files`

How to read this: [`README.md`](README.md).

## 1. What it is

The user's own view of the files pool and of what their nodes hold. It is
a page of the host, at `freedom://files`. It is opened:

- as it is at rest, from the dApps pane (the **Files storage** figure and
  its bar, `dapps-open-files`) and from the **Files** button of
  `freedom://dapps` (the same id);
- with one dApp chosen as the author in the Filter (§5), from the
  **Files** icon of that dApp's banner in the pane (`dapps-banner-files`)
  and from the count of its files on its details page
  (`files-open-explorer`).

Ruled by `SPEC.md` §10.5 (the page), §6.11 (the lock), §6.12 (the session
log), §10.7 (the screens shown in place of the page) and §10.8 (the
development realm); by `providers/files.md` §9.3 and §8.11; by
`providers/swarm.md` §9.4 and `providers/radicle.md` §9.3 for the two
node folders. Those say why; this says what is on the page.

## 2. States

<!-- generated:states files; do not edit, run tools/check-surfaces.py . --write -->
| State | What it shows | Page | Pictures |
|---|---|---|---|
| `files/empty` | No files yet: the usage line, the toolbar, and the folders the page always has (Shared, and one for each node), closed as the page opens them | [page](../mocks/files/empty.html) | [dark](../mocks/files/empty.dark.png), [light](../mocks/files/empty.light.png) |
| `files/empty-open` | The same, every folder opened: the one line of a folder with nothing in it | [page](../mocks/files/empty-open.html) | [dark](../mocks/files/empty-open.dark.png), [light](../mocks/files/empty-open.light.png) |
| `files/locked` | Locked: before the first unlock of a session the page shows this and nothing else | [page](../mocks/files/locked.html) | [dark](../mocks/files/locked.dark.png), [light](../mocks/files/locked.light.png) |
| `files/identity-needed` | Identity needed: while no identity exists the page shows this and nothing else | [page](../mocks/files/identity-needed.html) | [dark](../mocks/files/identity-needed.dark.png), [light](../mocks/files/identity-needed.light.png) |
| `files/folders` | The page as it opens: its folders, every one closed. Shared, one for each node (Swarm, Radicle), and one for each dApp that holds a private file | [page](../mocks/files/folders.html) | [dark](../mocks/files/folders.dark.png), [light](../mocks/files/folders.light.png) |
| `files/folders-open` | Every folder opened: files of every author (a dApp, a removed dApp, the user, Freedom Agent), what the Swarm node has pinned and what the Radicle node seeds, each with who put it there (a site that was never added and “Added outside Freedom” among them), and the node that holds it in Location | [page](../mocks/files/folders-open.html) | [dark](../mocks/files/folders-open.dark.png), [light](../mocks/files/folders-open.light.png) |
| `files/filter-open` | The Filter open: All; the authors with an entry here (each dApp by name, one removed or never added saying so, then Agent and User); the places (the two marks of Files, then each node) | [page](../mocks/files/filter-open.html) | [dark](../mocks/files/filter-open.dark.png), [light](../mocks/files/filter-open.light.png) |
| `files/filtered` | One author and one place chosen in the Filter: one flat list in place of the folders, and the button names both | [page](../mocks/files/filtered.html) | [dark](../mocks/files/filtered.dark.png), [light](../mocks/files/filtered.light.png) |
| `files/export-choices` | Export’s choices while a filter is on: all the files, or the ones shown | [page](../mocks/files/export-choices.html) | [dark](../mocks/files/export-choices.dark.png), [light](../mocks/files/export-choices.light.png) |
| `files/search-results` | A search with results: one flat list of the entries whose name, address or author holds the letters typed (names, and the name of a removed dApp) | [page](../mocks/files/search-results.html) | [dark](../mocks/files/search-results.dark.png), [light](../mocks/files/search-results.light.png) |
| `files/search-author` | A search by who put an entry there: the Author cell’s word is read too | [page](../mocks/files/search-author.html) | [dark](../mocks/files/search-author.dark.png), [light](../mocks/files/search-author.light.png) |
| `files/search-none` | A search with no result: “No file matches” | [page](../mocks/files/search-none.html) | [dark](../mocks/files/search-none.dark.png), [light](../mocks/files/search-none.light.png) |
| `files/sorted` | Sorted by a heading (Size, ascending): the arrow beside it. The entries are sorted inside each folder (what has no size first); the folders keep their order | [page](../mocks/files/sorted.html) | [dark](../mocks/files/sorted.dark.png), [light](../mocks/files/sorted.light.png) |
| `files/menu-shared-file` | The menu of a file in Shared, while the Swarm node runs: Publish to Swarm, Copy, Delete | [page](../mocks/files/menu-shared-file.html) | [dark](../mocks/files/menu-shared-file.dark.png), [light](../mocks/files/menu-shared-file.light.png) |
| `files/menu-shared-published` | The menu of a file in Shared that the Swarm node already holds: no Publish to Swarm | [page](../mocks/files/menu-shared-published.html) | [dark](../mocks/files/menu-shared-published.dark.png), [light](../mocks/files/menu-shared-published.light.png) |
| `files/menu-private-file` | The menu of a file in a dApp’s folder (a private file): Copy to Shared, Copy, Delete | [page](../mocks/files/menu-private-file.html) | [dark](../mocks/files/menu-private-file.dark.png), [light](../mocks/files/menu-private-file.light.png) |
| `files/menu-swarm-file` | The menu of a Swarm entry that is one file: Open, Copy to Shared, Copy, Delete | [page](../mocks/files/menu-swarm-file.html) | [dark](../mocks/files/menu-swarm-file.dark.png), [light](../mocks/files/menu-swarm-file.light.png) |
| `files/menu-swarm-folder` | The menu of a Swarm entry that is a folder of files: Open, Copy, Delete (the pool has no folders: no Copy to Shared) | [page](../mocks/files/menu-swarm-folder.html) | [dark](../mocks/files/menu-swarm-folder.dark.png), [light](../mocks/files/menu-swarm-folder.light.png) |
| `files/menu-repository` | The menu of a repository: Open, Copy, Delete | [page](../mocks/files/menu-repository.html) | [dark](../mocks/files/menu-repository.dark.png), [light](../mocks/files/menu-repository.light.png) |
| `files/copied-to-shared` | After Copy to Shared: the copy is the user’s file in Shared, and the original stays where it was. A copy read from the Swarm node is tied to its entry there: it has the Swarm icon | [page](../mocks/files/copied-to-shared.html) | [dark](../mocks/files/copied-to-shared.dark.png), [light](../mocks/files/copied-to-shared.light.png) |
| `files/nodes-not-running` | Neither node runs: each node’s folder is listed, empty, with the one line that says so; a file that carries Freedom’s own record of a publish to Swarm keeps the icon, dimmed, with that line as its tooltip | [page](../mocks/files/nodes-not-running.html) | [dark](../mocks/files/nodes-not-running.dark.png), [light](../mocks/files/nodes-not-running.light.png) |
| `files/held-folder` | Files a signing-key change set aside: a folder of their own at the end of the dApp’s folder, “<dApp> (previous build)”, its files a second step in | [page](../mocks/files/held-folder.html) | [dark](../mocks/files/held-folder.dark.png), [light](../mocks/files/held-folder.light.png) |
| `files/menu-held-file` | The menu of a file of a previous build: Copy to Shared, Export, Delete | [page](../mocks/files/menu-held-file.html) | [dark](../mocks/files/menu-held-file.dark.png), [light](../mocks/files/menu-held-file.light.png) |
| `files/held-flat` | A previous build’s file in the flat list: the words “previous build” after its name | [page](../mocks/files/held-flat.html) | [dark](../mocks/files/held-flat.dark.png), [light](../mocks/files/held-flat.light.png) |
| `files/dev-pool` | The development pool: its own usage beside the pool’s, and the DEV tag on each of its files and on the folder of a dev: dApp | [page](../mocks/files/dev-pool.html) | [dark](../mocks/files/dev-pool.dark.png), [light](../mocks/files/dev-pool.light.png) |
| `files/publish-staged` | Publish to Swarm, step 2: freedom://publish with the file already chosen; nothing is uploaded yet | [page](../mocks/files/publish-staged.html) | [dark](../mocks/files/publish-staged.dark.png), [light](../mocks/files/publish-staged.light.png) |
| `files/publish-not-ready` | Publish pressed while the Swarm node is not ready: the page’s own message, and the file waits | [page](../mocks/files/publish-not-ready.html) | [dark](../mocks/files/publish-not-ready.dark.png), [light](../mocks/files/publish-not-ready.light.png) |
| `files/publish-result` | Publish to Swarm, step 3: published; the reference, and the file in Recent Publishes | [page](../mocks/files/publish-result.html) | [dark](../mocks/files/publish-result.dark.png), [light](../mocks/files/publish-result.light.png) |
| `files/published-row` | After Publish: the file in Shared has the Swarm icon in Location, and the Swarm folder has the node’s entry, the user’s (who published it) | [page](../mocks/files/published-row.html) | [dark](../mocks/files/published-row.dark.png), [light](../mocks/files/published-row.light.png) |
<!-- /generated:states -->

## 3. Elements

The page is one column. From the top:

The page as a whole is `files-page`.

1. **Heading.** "Files" (`files.title`).
2. **Usage line** (`files-usage`), under the heading. "{count} files ·
   {used} of {size}" (`files.usage`): the pool's files, their size, and
   the pool cap. Node entries are not counted.
   - **Development usage** (`files-dev-usage`), on the same line after
     it, present only while the development pool holds a file: the
     **DEV** tag, then "{count} files · {size}" (`files.usage.dev`).
3. **Damaged note** (`files-identity-notice`), present only when the
   files store cannot be opened: "The files store is damaged and could not
   be opened." (`files.damaged`).
4. **Toolbar**, one row:
   - at the left, the **search field** (`files-search`), then the
     **Filter** button (`files-filter`);
   - at the right, **Add** (`files-add`), then **Export**
     (`files-export`).
5. **The table** (`files-list`). Seven columns: an icon for the entry's
   kind (no heading; its accessible name is "Type"), **Name**,
   **Author**, **Location**, **Added**, **Size**, and the entry's menu
   (no heading; its accessible name is "Actions"). The five headings are
   buttons (`files-sort`); the one the table is sorted by is followed by
   "↑" or "↓", and its column is given to assistive technology as sorted
   ascending or descending. The table holds either the folders or the
   flat list, never both.

### 3.1 The folders

Folder rows (`files-folder`), in the order of `SPEC.md` §10.5: Shared,
Swarm, Radicle, then one per dApp by name. Every folder is closed when
the page opens. A folder's row, left to right:

| Cell | Holds |
|---|---|
| kind | an arrow (`files-folder-twist`) that points right while the folder is closed and down while it is open, then the folder's icon |
| Name | the folder's name: "Shared", "Swarm", "Radicle", the dApp's name, or "{dApp} (previous build)"; the **DEV** tag after the name of a `dev:` dApp's folder. While the dApp is added, the name of its folder and of its previous-build folder is a link to its details page (`files-folder-link`), with the tooltip and the accessible name an entry's Author link has (§3.3). The folder of a dApp that is no longer added has a plain name, whose tooltip is "{name} (removed)" (`files.author.removed`) |
| Author | empty: no folder has an Author. A dApp's folder names its dApp by its name |
| Location | empty |
| Added | empty |
| Size (`files-folder-size`) | for Shared, a dApp's folder and a previous-build folder, the total size of everything listed in it; empty for the node folders. A dApp's folder counts its previous-build folder. Shared counts the development realm's shared files, which the usage line counts apart |
| menu | empty: a folder has no menu |

The folder icons: Shared, a filled folder; Swarm and Radicle, a filled
folder in the provider's colour with the provider's icon over its lower
right corner; a dApp's, a filled folder with a padlock in outline over
its lower right corner; a previous-build folder, the same in grey with
the padlock's outline in a darker grey (`SPEC.md` §10.5 rules all four).
Each icon's tooltip and accessible name: "Shared", "Swarm", "Radicle",
"Files (private)" (`files.place.private`) on a dApp's folder, and
"Previous build" (`files.folder.held.icon`).

An open folder's entries follow its row, set one step in. A dApp's
folder ends with its previous-build folder where it has one, set one
step in as an entry is; that folder's own entries are set a second step
in. Closing a dApp's folder closes the previous-build folder inside it.

An open folder with nothing in it shows one line in place of entries
(`files-folder-note`): "No files yet" (Shared), "Empty" (a node that
runs), "Swarm node is not running" or "Radicle node is not running" (a
node that does not run, or whose provider is switched off). A dApp's
folder is never empty: a dApp with no private file and no previous
build's file has no folder.

### 3.2 An entry's row

Four kinds of row share one layout: a file (`files-row`), a previous
build's file (`files-held-row`), a Swarm entry (`files-pin-row`) and a
repository (`files-repo-row`).

| Cell | Holds |
|---|---|
| kind | an icon for what the entry is, by its type and failing that its name: Document, Image, Video, Audio, PDF, Archive, Code, Spreadsheet or File; "Folder" for a Swarm entry that is a folder of files; "Repository" for a repository, drawn as a folder in Radicle's colour. The word is the icon's tooltip and accessible name |
| Name | the entry's name, never a link. After it, the **DEV** tag (`files-row-dev`) on an entry of the development realm. Its tooltip gives the facts below |
| Author (`files-author-cell`) | a small icon and one word, as §3.3 |
| Location (`files-location-cell`) | the Swarm or Radicle icon when that node holds the entry, with "On Swarm" (`files.location.swarm`) or "On Radicle" (`files.location.radicle`) as its tooltip and accessible name; else empty. While the Swarm node does not run, the icon dimmed as §5 says |
| Added | "{day} {month}" (`files.added`), with the year once it is another year's; its tooltip is the full date and time; empty where the host has no date |
| Size | the size (`format.size`); empty where the host has none |
| menu | three dots (`files-more`) that open the entry's menu |

**The name's tooltip.** For a file, one fact a line: its type, or
"unknown type"; "CID {cid}"; "Added {time}"; "Modified {time}"; then a
line for each publication record, "{provider} {reference} (verified by
Freedom)" or "{provider} {reference} (dApp-reported)". For a previous
build's file: its type and "Added {time}". For a Swarm entry: its
address, "bzz://{reference}/". For a repository: its RID.

### 3.3 The Author cell

| Who | Icon | Word | Tooltip | Link |
|---|---|---|---|---|
| an added dApp | the dApp's own icon | dApp | the dApp's name, "{name} (DEV)" for a `dev:` dApp | to its details page (`files-author-link`); the link's accessible name is the tooltip's words |
| a dApp the user removed | a grey bin on a grey ground | dApp | "{name} (removed)", the key where no name is kept | none |
| a site that was never added | a question mark in a darker grey on a grey ground | dApp | "{address} (not added)" | none |
| Freedom Agent | Freedom Agent's mark | Agent | none | none |
| the user | a person | User | none; "Added outside Freedom" (`files.author.outside`) on a Swarm entry the publish history does not know. A repository with no seed record has no tooltip (`providers/radicle.md` §9.3) | none |

The two grey icons are `SPEC.md` §10.5's. Where several publishes made
one Swarm entry, a further line of the tooltip names the others: "Also:
{names}" (`files.author.also`). A repository has one seed record at
most (`providers/radicle.md` §8), so its tooltip has no such line.

### 3.4 The flat list

While anything is typed in the search field, or a line other than All is
chosen in the Filter, the table shows one flat list of entries in place
of the folders: no folder rows, nothing set in. Its rows are §3.2's, with
two differences: a file that a node also holds is one row, the file's;
and a previous build's file has the words "previous build"
(`files-row-tag`) after its name. When nothing matches, the table is not
drawn, headings included: in its place is the one line "No file matches"
(`files.empty.search`), which has no id of its own.

### 3.5 The menus

**Filter** (`files-filter-option`): "All"; under the small heading
"Author", each author that has an entry (each dApp by its name, with
"(removed)" or "(not added)" where that applies, then "Agent" and
"User"); under the small heading "Location", "Files (shared)", "Files
(private)", "Swarm" and "Radicle", each after the icon of its folder
(§3.1; for the two nodes, the provider's icon). A chosen line carries a
check. The heading "Author" and its lines are absent while no entry
exists; an author the page was opened for (§1) is a line even with no
entry. Each heading is also the accessible name of its group of lines.

**Export** (`files-export-choice`): "All {count} files" and, while the
search or the Filter shows fewer files than there are, "The {count}
files shown".

**An entry's menu**, by where the entry is. Delete is last, after a
separator. **Publish to Swarm** carries the Swarm icon (`SPEC.md` §12.2).

| Entry | Lines, in order |
|---|---|
| a file in Shared | Publish to Swarm (only while the Swarm node runs and does not hold the file), Copy, Delete |
| a file in a dApp's folder | Copy to Shared (not on a `dev:` dApp's file), Copy, Delete |
| a previous build's file | Copy to Shared, Export, Delete |
| a Swarm entry that is one file | Open, Copy to Shared (not when its copy is already in Shared, nor on an entry of the development realm), Copy, Delete |
| a Swarm entry that is a folder of files | Open, Copy, Delete |
| a repository | Open, Copy, Delete |

### 3.6 The screens in place of the page

Before the first unlock of a session this stands in place of everything
above (`files-page-unlock`): the title "Locked", the line "Unlock your
identity to use dApps", and the button "Unlock" (`files-unlock`).

While no identity exists this does (`files-page-identity`): the title
"Identity needed", the line "Create an identity to use dApps", and the
button "Create identity" (`files-page-identity-btn`).

### 3.7 On the publish page

**Publish to Swarm** opens the host's own publish page with the file
already chosen (`publish-staged`): the file's name and size, then
**Publish** (`publish-staged-submit`) and **Cancel**
(`publish-staged-cancel`). Everything else on that page is the host's
and is not described here. While the file is sent the page shows
"Uploading file…" and then "Sending file…" over its bar, and "Upload
failed." when the upload fails with no words of its own.

## 4. Controls

"Unlock" says whether the control first asks for the identity to be
unlocked when it is locked; before the first unlock of a session none of
them is on screen (§3.6). "Log" names the session log's line by its id
in the catalogue.

| Control | Label | What it does | Unlock | Confirm | Log | Absent or greyed |
|---|---|---|---|---|---|---|
| `files-unlock` | Unlock | Asks the window for the unlock prompt, with the reason "Open your dApp files" (`unlock.reason.open-files`). Once unlocked the page shows the table | it is the unlock | none | no line: this unlock is the session's first, which starts the session in the log, "new session" (`log.session.new`; `log.md` §3.1) | absent after the first unlock of a session, and while no identity exists |
| `files-page-identity-btn` | Create identity | Opens the host's identity onboarding | no | none | nothing | absent once an identity exists |
| `files-search` | "Search files…" while empty; accessible name "Search files" | As it is typed, shows the flat list (§3.4) of the entries whose name, Swarm address, repository id or author (a dApp's name, or the Author cell's word) holds what is typed. Emptied, the folders are back as they were | no | none | nothing | |
| `files-filter` | "Filter", then what is chosen: "All", an author, a location, or "{author} · {location}" | Opens the Filter's menu (§3.5) | no | none | nothing | |
| `files-filter-option` | a line of that menu | "All" clears both choices and brings the folders back. An author shows that author's entries, a location what is there; either shows the flat list. One of each may be chosen: another author takes the place of the one chosen, and so with a location. Choosing a chosen line clears it. Each pick closes the menu, so an author and a location take two openings | no | none | nothing | |
| `files-add` | Add | Opens the platform's file picker, titled "Add files to your shared folder" (`picker.add`), and adds the files chosen as the user's, shared. Each file that could not be added is a line of one alert, "{file}: {reason}" (`files.add.errors`), the reason being the refusal's own (`providers/files.md` §8.3, §8.4); a name the user's files already have is such a line | no | none | "Added {file}" (`log.line.files-added`), or "Added {file} and {count} more" (`log.line.files-added.more`) when the pick added several: the name of the first file added, cut when it is long (`log.md` §3.4.3) | greyed while the files store is damaged |
| `files-export` | Export | Opens Export's menu (§3.5). Does nothing while there is no file | no | none | nothing | |
| `files-export-choice` | a line of that menu | Writes those files, decrypted, to a folder the user chooses in the platform's picker, titled "Export files to a folder" (`picker.files`), with an `index.json` naming each file's author, mark, type and CID (`SPEC.md` §10.5). How the files are named and laid out in that folder is the host's. Node entries are not exported | no | none | "Exported files" (`log.line.data-exported.files`) | |
| `files-sort` | Name, Author, Location, Added, Size | Sorts by that column: ascending on the first click, descending on the second, and on the third the table's own order again (repositories and folders of files, then files, the newest first, and by name where there is no date). Name sorts by the name; Author by the author's name, then the name; Location puts what a node holds before what is in Files alone; Added by the date; Size by the size, what has no size before the smallest. In the folders the entries are sorted inside each folder, the folders keep their order, and a previous-build folder stays last in its dApp's folder | no | none | nothing | |
| `files-folder-twist` | accessible name "Open {name}", or "Close {name}" while open | Opens the folder in place, or closes it. A click anywhere on the folder's row does the same | no | none | nothing | absent in the flat list |
| `files-folder-link` | the name of a dApp's folder, or of its previous-build folder; tooltip and accessible name the dApp's name, "{name} (DEV)" for a `dev:` dApp (`files.author.dev`) | Opens the dApp's details page in a new tab and leaves the folder as it is, open or closed | no | none | nothing | present only while the dApp is added; never on Shared or a node's folder |
| `files-author-link` | the dApp's icon and "dApp" | Opens the dApp's details page in a new tab | no | none | nothing | present only for an added dApp (§3.3); never on a folder's row |
| `files-more` | three dots; tooltip "Actions", accessible name "Actions for {name}" | Opens the entry's menu (§3.5). For a short time after Copy it shows a check in place of the dots, with the tooltip "Copied" and the accessible name "{name} copied" | no | none | nothing | absent on a folder's row |
| `files-row-publish` | Publish to Swarm | Has the host stage a copy of the file and opens the publish page in a new tab with the file chosen (§3.7). Nothing is uploaded until Publish is pressed there. In a private window an alert says "Publishing is unavailable in private windows." | no | none | nothing here | present only in the menu of a file in Shared, and there absent while the Swarm node does not run, while Swarm is switched off, and on a file the node already holds |
| `files-row-to-shared` | Copy to Shared | Adds a copy to Shared as the user's file; the original stays where it is and its dApp is told nothing. A name the user's files already have gains a number. A copy of a Swarm entry is read from the user's node and carries the Swarm icon in Location | yes, for a dApp's private file and a previous build's file, with the reason "Copy a file to Shared" (`unlock.reason.copy-to-shared`); no for a Swarm entry | none | "Copied {file} from {dapp} to Shared" (`log.line.file-copied-to-shared`); "Copied {file} from {dapp} (previous build) to Shared" for a previous build's file (the same id); "Copied {file} from Swarm to Shared" (`log.line.file-copied-to-shared.swarm`) | absent in the menu of a file in Shared, of a repository, of a Swarm entry that is a folder of files or already has its copy in Shared, and of anything of a `dev:` dApp |
| `files-row-copy` | Copy | A file: puts the file itself on the platform's clipboard, to paste into a file manager. A Swarm entry: its `bzz://` address, as text. A repository: its RID, as text. The row's three dots then show a check for a short time | no | none | "Copied {file} from {dapp} ({mark}, {size})" (`log.line.file-copied`) for a file; nothing for an address or an id | absent in the menu of a previous build's file |
| `files-row-open` | Open | A Swarm entry: opens its `bzz://` address in a new tab. A repository: opens the host's page for it in a new tab | no | none | nothing | absent in the menu of a file |
| `files-row-export` | Export | Writes that previous build's file, decrypted, to a folder the user chooses in the platform's picker (`picker.files`) | no | none | "Exported files" (`log.line.data-exported.files`) | present only in the menu of a previous build's file |
| `files-row-delete` | Delete | A file: deletes it from Files and from nowhere else. A Swarm entry: has the node unpin it. A repository: has the node stop seeding it. When the node did not do it, an alert says so (`files.pin.delete.failed`, `files.unseed.failed`); when the node no longer held the entry, nothing is said | no | the platform's confirm, worded by what the entry is (below) | "Deleted {count} files from {dapp}" (`log.line.files-deleted`) for a file, without "from {dapp}" when it is no dApp's; "Deleted {count} files from {dapp} (previous build)" (`log.line.files-deleted.previous-build`) for a previous build's file; "Deleted {name} from the {provider} node" (`log.line.node-entry-deleted`) for a node entry | |
| `publish-staged-submit` | Publish | On the publish page, with a file sent from this page: uploads the file through the user's Swarm node and shows the reference. While the node is not ready the page shows its own message and the file waits | no | none | "Published {file} from {dapp} to {provider}" (`log.line.file-published`) | present only when the page was opened by Publish to Swarm |
| `publish-staged-cancel` | Cancel | Discards the staged copy and shows the publish page as it opens | no | none | nothing | present only when the page was opened by Publish to Swarm |

**Delete's confirm**, by what the entry is:

| Entry | Words |
|---|---|
| a private file | "Delete {name}? This cannot be undone." (`files.delete.confirm`) |
| a shared file | "Delete {name}? This cannot be undone. dApps reading a shared file will see it disappear." (`files.delete.confirm.shared`) |
| a shared file tied to a Swarm entry the node holds now (not one whose icon is dimmed) | the same, then "The copy on your Swarm node stays." (`files.delete.confirm.tied`) |
| a previous build's file | "Delete {name} of the previous build? This cannot be undone." (`files.held.confirm`) |
| a Swarm entry | "Delete {name}? This removes it from your Swarm node. It stays on the Swarm network until its postage runs out." (`files.pin.delete.confirm`) |
| a repository | "Delete {name}? This unseeds the repository on this node." (`files.unseed.confirm`) |

**Alerts.** A menu line that cannot be carried out says why in the
platform's alert: "That file is no longer in your files."
(`files.refused.missing`); "Your Swarm node did not give that file."
(`files.refused.missing.pin`); "This file could not be put on the
clipboard. Use Export instead." (`files.refused.clipboard`); "The
address could not be put on the clipboard." and "The repository's id
could not be put on the clipboard."; and for any other failure "{action}
failed: {reason}" (`files.refused.failed`), the action being the menu
line's words and the reason the failure's own, or "{action} failed."
where there is none. Two alerts answer a call the menus never make: "A
private file is not published to Swarm." (`files.refused.private`;
`SPEC.md` §10.5 slot 2, `providers/swarm.md` §9.4) and "A file of the
development realm is not copied to Shared."
(`files.refused.development`; Copy to Shared's rule in `SPEC.md` §10.5).

## 5. By state

- **No identity; before the first unlock.** The screens of §3.6 stand in
  place of the page: no heading, no toolbar, no table.
- **No files.** The usage line reads "0 files"; the table has Shared and
  the two node folders, and Shared open shows "No files yet".
- **A node not running, or its provider switched off.** Its folder is
  listed and, open, shows the one line saying so. When the node is
  Swarm's: **Publish to Swarm** is absent from every menu, and a file
  that carries the host's own verified record of a Swarm publication
  (one the host published, or a copy it read from the node) shows the
  Swarm icon dimmed, with "Swarm node is not running" as tooltip and
  accessible name. Its Delete asks as for any shared file (§4).
- **The files store damaged.** The damaged note is over the toolbar and
  **Add** is greyed. The rest of the page is drawn from what the host
  could read. No reference page holds this state.
- **A previous build's files held.** The dApp's folder ends with its
  previous-build folder (§3.1); in the flat list each such file has the
  words "previous build" after its name (§3.4).
- **Opened for one dApp** (§1). That dApp is chosen as the author in the
  Filter, so the page opens on the flat list and the Filter's button
  names the dApp. With no entry of that dApp, the page shows "No file
  matches".
- **The development realm on, with files.** The development usage is
  beside the usage line; a `dev:` dApp's folder and each entry of the
  development realm carry the **DEV** tag; their menus have no **Copy to
  Shared**.
- **A search typed, or a filter chosen.** The flat list (§3.4). The
  Filter's button names what is chosen. Export's menu gains its second
  line.
- **Sorted.** An arrow after the heading sorted by; the order is §4's.
- **Locked after the first unlock.** The page is as it was. **Copy to
  Shared** on a private file or a previous build's file asks for the
  unlock first; nothing else on the page does.
- **A private window.** The page is as it was; **Publish to Swarm**
  answers with its alert.

## 6. The host's own

Beyond `README.md`'s general list: the step by which a folder's entries
are set in; the ground of the rows inside an open folder; the drawing of
the arrow, of the kind icons and of the folder icons, within what §3.1
says of each; how an entry's facts are shown, where the host has
something better than a tooltip (`SPEC.md` §10.5); how long the check
stays on a row after Copy; how an exported folder is laid out; and how
the address carries the dApp the page is opened for.

The reference pages also draw these, which bind no host: a folder glyph
before the heading; glyphs on Add, Export, Filter and on each line of an
entry's menu; a padlock over "Locked" and a key over "Identity needed";
a file glyph by the staged file on the publish page; names in a
monospace face and folder names in bold; "previous build" in the muted
colour; Delete in red; on hover and on focus, an entry's Author word
and a folder's linked name in the accent colour with an arrow after
them, the folder's name underlined as well; a check that stays 1.2
seconds. One string of the
catalogue is the reference implementation's guard and no host need show
it: "freedomAPI is unavailable on this page." (`page.no-api`), drawn
when the page's script runs outside Freedom.

## 7. Words

<!-- generated:strings files; do not edit, run tools/check-surfaces.py . --write -->
| id | Words | Shown as | Where and when |
|---|---|---|---|
| `tag.dev` | DEV | text | the tag after the name of a dev: dApp (banner, list row, a sheet’s header), and on the header of Developer settings while the development realm is on; among the tags under the key on a tile of freedom://dapps and under the name on a details page; after the name of a file or a folder on freedom://files |
| `format.size` | {figure} {unit} | text | a size: B, KB, MB, GB or TB, in powers of 1024. On a sheet, a notice or a prompt a whole figure is bare and any other has one decimal below ten and none above (“4.6 KB”, “182 KB”); the pane’s figures keep up to two decimals (“1.76 KB”). A fact of a line of the log keeps one decimal, a whole figure too (“3.0 KB”) |
| `format.time` | {day} {month} {year} {hours}:{minutes} | text, tooltip | a date and time, on every surface and in every tooltip: the day, the month’s first three letters, the year and the 24-hour clock (“2 Nov 2026 09:30”), the same on every computer whatever the system’s language. Where the day is plain from the place the time stands alone (“09:33”, `log.row.time`); a line of another day than its session’s has the day and month before the time (`log.row.time.other-day`); a date alone is the day and month, with the year once it is another year’s (“2 Nov”, `files.added`) |
| `page.no-api` | freedomAPI is unavailable on this page. | text | the reference implementation’s own guard: the whole page, when its script runs where Freedom’s page API is missing (the file opened outside Freedom). No host need show it |
| `files.locked.title` | Locked | text | freedom://files before the first unlock of a session: the title of the screen that stands in place of the page |
| `files.locked.text` | Unlock your identity to use dApps | text | under it |
| `files.locked.button` | Unlock | text | the button of that screen |
| `files.identity.title` | Identity needed | text | freedom://files while no identity exists: the title of the screen that stands in place of the page |
| `files.identity.text` | Create an identity to use dApps | text | under it |
| `files.identity.button` | Create identity | text | the button of that screen |
| `files.title` | Files | text | the heading of freedom://files |
| `files.usage` | {count} files · {used} of {size} | text | under the heading: the files of the pool (“1 file” for one), their size, and Total dApp storage. Repositories are not counted |
| `files.usage.dev` | {count} files · {size} | text | beside it after a DEV tag, when the development pool holds a file: its files and their size |
| `files.damaged` | The files store is damaged and could not be opened. | text | a note over the toolbar when the store’s file cannot be read; Add is then greyed |
| `files.search` | Search files… | placeholder | the search field, while empty |
| `files.search.name` | Search files | accessible name | the search field |
| `files.filter` | Filter | text | the word on the filter’s button, before what is chosen |
| `files.filter.all` | All | text | on the filter’s button while nothing is chosen, and the first line of its menu |
| `files.filter.both` | {author} · {location} | text | on the filter’s button when an author and a location are both chosen (one alone reads as its line of the menu does) |
| `files.filter.author` | Author | accessible name, text | the small heading over the authors in the filter’s menu, when the list has a file; also the accessible name of that group |
| `files.filter.location` | Location | accessible name, text | the small heading over the locations in the filter’s menu; also the accessible name of that group |
| `files.place.private` | Files (private) | tooltip, accessible name, text | in the filter’s menu: the private files of dApps, and the files a previous build left. Also tooltip and accessible name of the icon of a dApp’s folder |
| `files.place.swarm` | Swarm | tooltip, accessible name, text | the name of the Swarm node’s folder, and tooltip and accessible name of its icon. In the filter’s menu: what the Swarm node holds, and the files of Files it holds a copy of |
| `files.place.radicle` | Radicle | tooltip, accessible name, text | the name of the Radicle node’s folder, and tooltip and accessible name of its icon. In the filter’s menu: the repositories the Radicle node seeds |
| `files.place.shared` | Files (shared) | text | in the filter’s menu: the files in Shared |
| `files.folder.shared` | Shared | tooltip, accessible name, text | the name of the first folder, which holds every shared file; also tooltip and accessible name of its icon |
| `files.folder.held` | {dApp} (previous build) | text | the name of the folder at the end of a dApp’s folder: the private files a build left when its dApp was re-added after a signing-key change. While the dApp is added the name is a link to its details page |
| `files.folder.held.icon` | Previous build | tooltip, accessible name | tooltip and accessible name of that folder’s icon |
| `files.folder.open` | Open {name} | accessible name | the accessible name of the arrow at the start of a closed folder’s row (the whole row opens the folder) |
| `files.folder.close` | Close {name} | accessible name | its accessible name while the folder is open |
| `files.folder.empty` | Empty | text | the one line of an open folder of a node that runs and holds nothing |
| `files.node.swarm.off` | Swarm node is not running | tooltip, accessible name, text | the one line of the Swarm folder, open, while the node does not run or Swarm is switched off. For that time also tooltip and accessible name of the dimmed Swarm icon in the Location of a file Freedom itself published |
| `files.node.radicle.off` | Radicle node is not running | text | the one line of the Radicle folder, open, while the node does not run or Radicle is switched off |
| `files.add` | Add | text | the first button at the right of the toolbar |
| `files.add.errors` | {file}: {reason} | alert | the system’s alert box after Add, a line for each file that could not be added |
| `files.export` | Export | text | the second button at the right of the toolbar |
| `files.export.all` | All {count} files | text | the first line of Export’s menu (“All 1 file” for one) |
| `files.export.shown` | The {count} files shown | text | the second line of Export’s menu, when the filter or the search shows fewer files than there are (“The 1 file shown” for one) |
| `files.column.name` | Name | text | a heading of the list, a button that sorts by its column |
| `files.column.author` | Author | text | a heading of the list, a button that sorts by its column |
| `files.column.location` | Location | text | a heading of the list, a button that sorts by its column |
| `files.column.added` | Added | text | a heading of the list, a button that sorts by its column |
| `files.column.size` | Size | text | a heading of the list, a button that sorts by its column |
| `files.sort.up` | ↑ | text | after the heading the list is sorted by, ascending |
| `files.sort.down` | ↓ | text | after the heading the list is sorted by, descending |
| `files.column.kind` | Type | accessible name | the accessible name of the column of icons |
| `files.column.actions` | Actions | accessible name | the accessible name of the last column |
| `files.kind.folder` | Repository | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: a repository the Radicle node seeds, by the entry’s type and, failing that, its name |
| `files.kind.image` | Image | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: an image, by the entry’s type and, failing that, its name |
| `files.kind.video` | Video | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: a video, by the entry’s type and, failing that, its name |
| `files.kind.audio` | Audio | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: a sound, by the entry’s type and, failing that, its name |
| `files.kind.pdf` | PDF | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: a PDF, by the entry’s type and, failing that, its name |
| `files.kind.archive` | Archive | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: an archive, by the entry’s type and, failing that, its name |
| `files.kind.code` | Code | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: code or data (JSON, HTML, a script), by the entry’s type and, failing that, its name |
| `files.kind.text` | Document | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: text, by the entry’s type and, failing that, its name |
| `files.kind.sheet` | Spreadsheet | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: a table (CSV, a spreadsheet), by the entry’s type and, failing that, its name |
| `files.kind.file` | File | tooltip, accessible name | tooltip and accessible name of the icon at the start of an entry’s row: any other type, by the entry’s type and, failing that, its name |
| `files.facts.type-unknown` | unknown type | tooltip | the first line of the tooltip of a file’s name, for a file with no type (its type otherwise) |
| `files.facts.cid` | CID {cid} | tooltip | the second line of that tooltip |
| `files.facts.added` | Added {time} | tooltip | a line of that tooltip: when the file was added, written as `format.time` gives (“2 Nov 2026 09:30”) |
| `files.facts.modified` | Modified {time} | tooltip | the fourth line: when it last changed |
| `files.facts.verified` | {provider} {reference} (verified by Freedom) | tooltip | a line for each place the file is published to, when Freedom made or checked the publication |
| `files.facts.reported` | {provider} {reference} (dApp-reported) | tooltip | that line when the dApp said so and Freedom did not check |
| `files.added.tooltip` | {time} | tooltip | the tooltip of a row’s date: when the entry was added, written as `format.time` gives (“2 Nov 2026 09:30”) |
| `files.added` | {day} {month} | text | the Added column: the day and the month’s first three letters (“2 Nov”), with the year once it is another year’s. Empty for a node entry Freedom has no record of |
| `files.author.user` | User | text | the Author column of what the user added, published or seeded, and of a node entry Freedom has no record of; the user’s line in the filter’s menu |
| `files.author.agent.word` | Agent | text | the Author column of what Freedom Agent added or published; its line in the filter’s menu |
| `files.author.dapp` | dApp | text | the Author column of a dApp’s file, Swarm entry or repository (a dApp’s folder has no Author: its name is the link); who it is, is its tooltip. With the dApp’s own icon it is a link to the details page. With a grey bin (a dApp the user removed) or a grey question mark (a site that published and was never added) it is no link |
| `files.author.dev` | {name} (DEV) | tooltip, accessible name | tooltip and accessible name of the Author of a `dev:` dApp’s entry, and of the name of its folder and of its previous build’s folder (the name alone for any other added dApp) |
| `files.author.removed` | {name} (removed) | tooltip, text | the tooltip of the Author of an entry of a dApp the user removed: its last name, or its key where none is kept. Also that dApp’s line in the filter’s menu |
| `files.author.unknown` | {address} (not added) | tooltip, text | the tooltip of the Author of a Swarm entry a site published that was never added as a dApp: the site’s address. Also that site’s line in the filter’s menu |
| `files.author.outside` | Added outside Freedom | tooltip | the tooltip of the Author (User) of a Swarm entry the publish history does not know: a pin put on the node by other means. A repository with no seed record has no such tooltip |
| `files.author.also` | Also: {names} | tooltip | a further line of the Author tooltip of a Swarm entry several publishes made: the others, by name |
| `files.tag.held` | previous build | text | after the name of a previous build’s file in the flat list, muted |
| `files.kind.folder-of-files` | Folder | tooltip, accessible name | tooltip and accessible name of the icon at the start of a Swarm entry that is a folder of files |
| `files.pin.address` | bzz://{reference}/ | tooltip | the tooltip of a Swarm entry’s name: its address |
| `files.location.swarm` | On Swarm | tooltip, accessible name | tooltip and accessible name of the Swarm icon in Location: the Swarm node holds the entry now (a Swarm entry; a file of Files whose publication Freedom verified and the node still pins) |
| `files.location.radicle` | On Radicle | tooltip, accessible name | tooltip and accessible name of the Radicle icon in a repository’s Location |
| `files.more` | Actions | tooltip | the tooltip of a row’s three dots |
| `files.more.name` | Actions for {name} | accessible name | the accessible name of a row’s three dots |
| `files.more.copied` | Copied | tooltip | the tooltip of a row’s button for a short time after Copy (1.2 seconds on the reference pages), while it shows a check in place of the dots |
| `files.more.copied.name` | {name} copied | accessible name | its accessible name for that time |
| `files.menu.publish` | Publish to Swarm | text | the first line of the menu of a file in Shared, while the Swarm node runs and does not already hold the file |
| `files.menu.to-shared` | Copy to Shared | text | a line of the menu of a dApp’s private file, of a previous build’s file, and of a Swarm entry that is one file with no copy in Shared yet |
| `files.menu.export` | Export | text | a line of the menu of a previous build’s file |
| `files.menu.copy` | Copy | text | a line of an entry’s menu: a file goes on the clipboard as a file; a Swarm entry’s address and a repository’s id, as text |
| `files.menu.open` | Open | text | the first line of the menu of a Swarm entry and of a repository |
| `files.menu.delete` | Delete | text | the last line of a row’s menu, in red, after a rule |
| `files.delete.confirm` | Delete {name}? This cannot be undone. | confirm | the system’s confirm box after Delete in the menu of a private file |
| `files.delete.confirm.shared` | Delete {name}? This cannot be undone. dApps reading a shared file will see it disappear. | confirm | that box for a shared file |
| `files.delete.confirm.tied` | Delete {name}? This cannot be undone. dApps reading a shared file will see it disappear. The copy on your Swarm node stays. | confirm | that box for a shared file the Swarm node holds a copy of |
| `files.pin.delete.confirm` | Delete {name}? This removes it from your Swarm node. It stays on the Swarm network until its postage runs out. | confirm | that box for a Swarm entry |
| `files.pin.delete.failed` | It is still on your Swarm node: the node could not remove it. Is the Swarm node running? | alert | the system’s alert box when the node did not remove the entry |
| `files.unseed.confirm` | Delete {name}? This unseeds the repository on this node. | confirm | that box for a repository |
| `files.unseed.failed` | The repository is still seeded: Radicle could not unseed it. Is the Radicle node running? | alert | the system’s alert box when the node did not unseed the repository |
| `files.copy.repository.failed` | The repository’s id could not be put on the clipboard. | alert | the system’s alert box when Copy of a repository fails |
| `files.copy.address.failed` | The address could not be put on the clipboard. | alert | the system’s alert box when Copy of a Swarm entry fails |
| `files.refused.development` | A file of the development realm is not copied to Shared. | alert | the system’s alert box after Copy to Shared, were it asked for a file of a `dev:` dApp (the menu does not offer it) |
| `files.refused.private` | A private file is not published to Swarm. | alert | the system’s alert box after Publish to Swarm, were it asked for a private file (the menu offers it in Shared only) |
| `files.refused.missing.pin` | Your Swarm node did not give that file. | alert | the system’s alert box after Copy to Shared on a Swarm entry the node no longer holds or cannot read |
| `files.refused.private-window` | Publishing is unavailable in private windows. | alert | the system’s alert box after Publish to Swarm in a private window |
| `files.refused.clipboard` | This file could not be put on the clipboard. Use Export instead. | alert | the system’s alert box after Copy, where the system’s clipboard cannot take a file |
| `files.refused.missing` | That file is no longer in your files. | alert | the system’s alert box after Publish to Swarm, Copy or Copy to Shared of a file that went meanwhile |
| `files.refused.failed` | {action} failed: {reason} | alert | the system’s alert box when Publish to Swarm, Copy or Copy to Shared fails: the line’s own words, then the reason (“{action} failed.” when there is none) |
| `files.empty` | No files yet | text | the one line of Shared, open, while it holds no file |
| `files.empty.search` | No file matches | text | in place of the flat list when the filter and the search show nothing |
| `files.held.confirm` | Delete {name} of the previous build? This cannot be undone. | confirm | that box for a file of a previous build |
| `publish.staged.publish` | Publish | text | freedom://publish with a file sent from freedom://files: the button under the file’s name and size |
| `publish.staged.cancel` | Cancel | text | the button under it |
| `publish.staged.uploading` | Uploading file… | text | over the bar on freedom://publish once Publish is pressed |
| `publish.staged.sending` | Sending file… | text | over the bar while the node sends the file to the network |
| `publish.staged.failed` | Upload failed. | text | the page’s error, when the upload fails with no words of its own |
| `picker.files` | Export files to a folder | picker title | the title of the system’s own box after a line of Export’s menu on freedom://files, and Export of a previous build’s file |
| `picker.add` | Add files to your shared folder | picker title | the title of the system’s own box after Add on freedom://files |
<!-- /generated:strings -->

## 8. Not captured

<!-- generated:unreached files; do not edit, run tools/check-surfaces.py . --write -->
| Not captured | What it is | Why |
|---|---|---|
| `files/confirmations` | What freedom://files asks before it deletes (“Delete {name}? This cannot be undone.”, with a second sentence for a shared file and a third for one the Swarm node holds a copy of; “Delete {name} of the previous build? …”; “Delete {name}? This removes it from your Swarm node. …” for a Swarm entry; “Delete {name}? This unseeds the repository on this node.”) and what it says when something is refused or fails (a publish in a private window, a file gone, a file the Swarm node did not give, a clipboard that takes no file, an address or an id that could not be copied, an entry still on the Swarm node, a repository still seeded, a file of the development realm, the files Add could not take). | Dialogs of the system, outside the page. Their words are in strings.json; the run reads and checks the confirmations it raises. |
| `files/pickers` | The system’s boxes for choosing files or a folder: “Add files to your shared folder”, “Export files to a folder”; on the details page “Export a safe to a folder”, “Export dApp data to a folder”; on the log page “Export the activity log”. | Drawn by the system, outside the window. The run answers them with a stand-in; their titles are in strings.json (picker.*). |
| `files/copied` | A row’s ⋯ button just after Copy: a tick in place of the dots, its tooltip “Copied”. | It lasts about a second and nothing holds it. The words are in strings.json. |
| `files/publish-progress` | freedom://publish while a staged file is sent: “Uploading file…”, then “Sending file…” with its bar; and “Upload failed.” when the node refuses. | The node is stood in for and answers at once, so the progress view is gone before a capture; a refusal would need the node to fail. The page’s other views are upstream Freedom’s (files/publish-not-ready, files/publish-result). |
<!-- /generated:unreached -->
