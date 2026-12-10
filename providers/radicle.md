# Provider: `radicle` — Radicle

`window.radicle` ships in Freedom today and **stays as shipped**: its
methods, tiers, errors and events are those of upstream
`docs/radicle-provider-api.md` (draft v0.1; `radicle_getCapabilities`
reports `specVersion: '0.2'`), which this document treats as normative for
the API and summarises. What this document adds are the **integration
points**: a `capabilities.radicle` manifest block (new; upstream reads no
manifest for Radicle), grants written by the unified consent sheet, per-call
prompts in the dApps pane, per-dapp seed records, and the details-page
listing.

Reads of repository data are not part of the provider: any page fetches
`rad:<rid>/…` JSON from the user's in-process storage, world-readable P2P
content that needs no consent. The provider covers what is not a public
read: seeding, syncing, identity disclosure, collaborative-object writes
and node introspection.

Everything not stated here is inherited from `SPEC.md` §7 where it applies
to `window.dapp`, and from the upstream document where it applies to
`window.radicle`.

## 1. Identity

| Field | Value |
|---|---|
| id | `radicle` |
| display name | Radicle |
| icon | [`providers/icons/radicle.svg`](icons/radicle.svg); a host MUST use it, unaltered, wherever it marks this provider with an icon (`SPEC.md` §12.2). It is pixel art on a grid of eleven squares a side |
| surface | `window.radicle` (as shipped); nothing is added to `window.dapp.radicle` |
| status | `stable` |
| since | core `specVersion` `1` |
| version | `0.2` (upstream's `radicle_getCapabilities.specVersion`) |

## 2. Host dependencies

- **Subsystem.** The profile's in-process Radicle node and storage
  (`libradicle` addon, `radicle-data/`), enabled in the profile.
- **When absent.** As shipped: every call rejects `4900` (integration
  disabled, node stopped, or not ready); `radicle_getCapabilities` reports
  `reason` `profile-disabled`, `node-stopped` or `node-not-ready`.
  `dapp_getProviders` reports `status: "unavailable"` with the same reason
  to an added dapp (`SPEC.md` §7.4; a site without a record gets neither).
  `window.radicle` itself is always present on a dapp page.
- **Identity vault.** None for signing: writes sign with the Radicle
  **node identity**, which is the node's own key, not the wallet vault, so
  the lock gates no Radicle call (as shipped). The vault must exist for
  any grant, as for every provider (`SPEC.md` §6.11). Before the first
  unlock of a session no added dapp is connected: every call that needs
  the connection or a row waits on the unlock prompt, and only
  `radicle_getCapabilities` answers (`SPEC.md` §6.11).
- **Offline.** `radicle_getCapabilities`, `radicle_listSeededRepos`,
  `radicle_getSeedStatus` and `radicle_disconnect` work without peers;
  seeding, syncing and writes need the node running and announce over the
  network, failing fast with `4900` when it is stopped.
- **Other providers.** None.

## 3. Capabilities

The two shipped tiers beyond connection are this provider's capabilities;
the manifest block (§6) is new in `/2`.

| id | tier | scope shape | always-allow | consent string | (i) line |
|---|---|---|---|---|---|
| `radicle:node` | `per-call` | none | eligible, except unseed of a repo this dapp did not seed (never) | "Seed and sync repositories on your node" | "Allows this dApp to maintain local copies of code repositories, share them with peers, and fetch updates." |
| `radicle:signing` | `per-call` | none | eligible | "Read, write and comment as you" | "Allows this dApp to see your Radicle identity, and to create or update issues and comments signed with it." |

How the unified sheet maps to the shipped grant model:

- Ticking **either** row connects the dapp key (the shipped *connection*
  grant), which unlocks `radicle_getNodeStatus`, `radicle_listSeededRepos`,
    `radicle_getSeedStatus` and `radicle_disconnect`. The connection is a
  consequence of a ticked row, never a grant of its own: ticking none
  leaves it unconnected, and a later `radicle_requestAccess` from a dapp
  that has a record MUST open the unified sheet with the manifest's Radicle
  rows instead of the shipped connect prompt, and MUST reject `4100
  not_in_manifest` when the manifest declares none. The shipped connect
  prompt is for sites without a record (`SPEC.md` §4.8).
- `radicle:node` ticked grants the tier with the shipped `node`
  auto-approve **off**: each seed and unseed prompts per repository, as
  shipped (§9.5). The row's always-allow, which the user sets on a
  call's prompt or on the details page and never on the sheet (`SPEC.md`
  §6.2), is that auto-approve: with it on, `radicle_seed` and
  `radicle_unseed` run without a per-repo prompt. `radicle_sync` never
  prompts and is limited to already-seeded repos.
- **Never auto-approvable:** `radicle_unseed` of a repo the calling
  origin did **not** seed: one with no seed record of its key's (§8),
  whether the user seeded it by hand or another origin did. It prompts
  whatever always-allow says, and its prompt offers no Auto-approve
  row. The same holds for a site that was never added, on the host's
  own unseed screen (§9.5).
- `radicle:signing` ticked grants the shipped signing tier
  (`radicle_getIdentity` and every COB write) with the `signing`
  auto-approve off; the row's always-allow is that auto-approve, so with
  it on writes do not prompt. The row's string says the dapp acts as the
  user, and each write's prompt says the write cannot be recalled; the
  identity is the user's one Radicle identity, with no per-dapp
  sub-identity (§11).

## 4. Methods

As shipped; see upstream for parameters, returns and errors.

Params and returns for every row are those of upstream
`docs/radicle-provider-api.md` ("Methods"), which this document was
written against at v0.8.8:
<https://github.com/solardev-xyz/freedom-browser/blob/v0.8.8/docs/radicle-provider-api.md#methods>.
The "prompts" column is this specification's view of the shipped tier. Timeouts are the shipped shim's,
which follows the Swarm table (`SPEC.md` §7.11).

| method | params / returns | requires | prompts | user gesture | rate limit | timeout |
|---|---|---|---|---|---|---|
| <a id="radicle_getCapabilities"></a>`radicle_getCapabilities` | upstream (`{ specVersion, canUseNode, reason, writes }`) | none | never | no | none | 60 s |
| <a id="radicle_requestAccess"></a>`radicle_requestAccess` | upstream | — | none when the key is connected; the unified sheet with the manifest's rows for a dapp with a record; else the shipped connect prompt | no | none | 60 s; 300 s when it opens the sheet (`SPEC.md` §7.11) |
| <a id="radicle_disconnect"></a>`radicle_disconnect` | upstream | connected | never | no | none | 60 s |
| <a id="radicle_getNodeStatus"></a>`radicle_getNodeStatus` | upstream (`nid` only once signing is granted) | connected | never | no | none | 60 s |
| <a id="radicle_listSeededRepos"></a>`radicle_listSeededRepos` | upstream (node-global list) | connected | never | no | none | 60 s |
| <a id="radicle_getSeedStatus"></a>`radicle_getSeedStatus` | upstream (replication snapshot) | connected | never | no | none | 60 s |
| <a id="radicle_seed"></a>`radicle_seed` | upstream (resolves at once; progress via `seedStatus`) | `radicle:node` | per repo unless always-allow | no | host-set write budget, §4.1 | 300 s |
| <a id="radicle_unseed"></a>`radicle_unseed` | upstream (cancels a fetch in flight) | `radicle:node` | per repo unless always-allow; **always** for a repo this dapp did not seed | no | host-set write budget, §4.1 | 300 s |
| <a id="radicle_sync"></a>`radicle_sync` | upstream | `radicle:node` | never; seeded repos only (`not_seeded`) | no | host-set write budget, §4.1 | 60 s |
| <a id="radicle_getIdentity"></a>`radicle_getIdentity` | upstream (`{ did, nid, alias }`) | `radicle:signing` | never for an added dapp (`4100` without the row, §7); for a site without a record, as shipped, the first call may prompt | no | none | 300 s |
| <a id="radicle_createIssue"></a>`radicle_createIssue`, <a id="radicle_commentIssue"></a>`radicle_commentIssue`, <a id="radicle_editIssueState"></a>`radicle_editIssueState`, <a id="radicle_commentPatch"></a>`radicle_commentPatch` | upstream (announce before returning; irrevocable once gossiped) | `radicle:signing` | per write unless always-allow | no | host-set write budget, §4.1 | 300 s |

For an added dapp, every method but `radicle_getCapabilities` shows the
unlock prompt while the identity vault is sealed (§2) and rejects `4100
locked` when it is dismissed (`SPEC.md` §6.11).

Progress for seeding stays the shipped
`seedStatus` event and `radicle_getSeedStatus` snapshot; the core job events
are not used. Sugar is upstream's; no `window.dapp` sugar exists for this
provider.

### 4.1 Limits (as shipped)

RIDs are `z` plus base58, 20–60 characters; COB ids hex, 6–40 characters;
issue titles ≤ 200 bytes, descriptions ≤ 64 KiB (`payload_too_large`).
Upstream v0.8.8 has no write rate limit. For an added dapp the host MUST
limit write methods to 60 per fixed minute per dapp key, reported as
`-32005` with `data.retryAfterMs` (`SPEC.md` §7.12): this is the host's
limit under this specification, not a shipped one, so it takes the core
code.

## 5. Events

| event | surface | payload | needs | when |
|---|---|---|---|---|
| `connect` | `window.radicle` | `{ origin }` | none | the shipped connect prompt was approved (not when the unified sheet connected the key) |
| `disconnect` | `window.radicle` | `{ origin }` | none | the key was disconnected, by the user or by `radicle_disconnect` |
| `seedStatus` | `window.radicle` | the `radicle_getSeedStatus` shape | connected (`radicle:node` to have started the action) | a replication transition for a seed or sync this key started |
| `capabilitiesChanged` | `window.dapp` | the core payload | none | a Radicle row was granted, revoked, paused or resumed through the unified model |

## 6. Manifest block

New in `/2`. `schemas/providers/radicle.schema.json`:

```json
{
  "$id": "https://freedom.example/schemas/providers/radicle.schema.json",
  "title": "capabilities.radicle",
  "type": "object",
  "additionalProperties": false,
  "minProperties": 1,
  "properties": {
    "node":    { "$ref": "#/$defs/row" },
    "signing": { "$ref": "#/$defs/row" }
  },
  "$defs": {
    "row": {
      "type": "object", "additionalProperties": false, "required": ["why"],
      "properties": { "why": { "type": "string", "minLength": 1, "maxLength": 140 } }
    }
  }
}
```

Example:

```json
"radicle": {
  "node":    { "why": "Seeds the repositories you open so they load from your node." },
  "signing": { "why": "Files issues and comments in your name when you submit them." }
}
```

Update rules are the core's (`SPEC.md` §5.5): a removed key withdraws the
grant it created on approval; a `why`-only change re-prompts nothing.

## 7. Errors

As shipped. Reason strings under the core codes:

| code | reason | when |
|---|---|---|
| `4001` | (no `data`) | the user rejected a prompt |
| `4100` | (no `data`) | no connection grant, grant revoked, or tier not granted, as shipped |
| `4100` | `agent_custody` | for an added dapp: a write (seed, unseed and the COB writes) the user refused on a tab Freedom Agent holds, or one a grant would have answered there (`SPEC.md` §9.2) |
| `4100` | `disabled`, `update_pending`, `locked` | the core's rules (`SPEC.md` §6.9, §5.4, §6.11) applied to a Radicle call |
| `4900` | (no `data`) | integration disabled, node stopped, or node not ready |
| `-32602` | `invalid_rid`, `invalid_id`, `invalid_title`, `invalid_body` | a parameter fails validation before the addon boundary |
| `-32602` | `not_seeded` | `radicle_sync` of a repo with no seeding policy |
| `-32602` | `repo_not_found`, `announce_failed` | the node does not have the repo, or announcing the write failed |
| `-32602` | `payload_too_large` | a title over 200 bytes or a description over 64 KiB |
| `-32005` | (core) | the host's per-key write budget of §4.1, with `data.retryAfterMs` |
| `-32603` | (addon error text) | internal and addon errors |

**Legacy exceptions (as shipped, kept; `SPEC.md` §7.13 allows them for a
provider documented as shipped):** `4100` and `4900` without a
`data.reason` for the shipped cases; `connect`, `disconnect` and
`seedStatus` events on `window.radicle`. Rate limiting is not a legacy
exception: the limit is new and uses the core `-32005`.

## 8. Storage and quota

- **What is stored per key.** In `radicle-permissions.json`, under the
  key of each connected origin: the connection, the signing grant and
  the `node` / `signing` auto-approve flags; **new in this
  specification:** the list of RIDs this key's `radicle_seed` began the
  seeding of (the **seed record**). The key is a dapp's, or that of a
  site that connected the shipped way and was never added (`SPEC.md`
  §10.6): every connected origin's seed is recorded. A record is
  written when an approved `radicle_seed` starts the seeding: the node
  did not seed the repo before the call, and no key has a record of it.
  It is removed when the repo is unseeded by anyone. A repo thus has one
  seed record at most, its first seeder's. An approved `radicle_seed` of
  a repo the node already seeds, by hand or for another origin, succeeds
  and leaves no record: otherwise an origin with always-allow could seed
  a repo it did not bring to the node and then unseed it unasked (§3). A
  repo the user seeded by hand, or that was seeded before this record
  existed, has no key against it.
- **Quota.** None: seeding commits the user's disk and bandwidth per
  repository and is consented per repository or by always-allow.
- **Accounting.** The details page lists the repos the dapp seeded; the
  dApps pane's storage figures do not include Radicle storage.
- **On revoke** (a row revoked or the dapp paused): as the shipped
  disconnect for that tier: the grant and its auto-approve are removed,
  `disconnect` fires when the connection goes. Seeding policies are **not**
  changed: a revoked dapp's repos stay seeded until the user unseeds them.
  The seed record is kept so the details page can still offer **Unseed**:
  it outlives the connection. It is kept through the last Radicle row's
  revoke, through the origin's own `radicle_disconnect` and through a
  never-added site's disconnect in the sidebar, as a list under the key
  that nothing reads as a connection. A key connected again has its
  records still, so the repos are its own again (§3); nothing else of
  the old connection comes back.
- **On remove** (`SPEC.md` §8.4): connection, grants and auto-approves are
  removed as above. The remove confirm counts the repos seeded for the dapp
  and offers to **unseed them all**, default **keep** (the user may have
  come to rely on them). Repos kept lose their dapp attribution and become
  user-seeded.

## 9. Surfaces

### 9.1 Consent sheet

Up to two rows, each tagged **Radicle**, with the consent strings and the
(i) lines of §3 (`SPEC.md` §6.5). The prompts these rows lead to are
§9.5; each signed write's prompt says there that it cannot be recalled.

### 9.2 Details page

The **Radicle** tile (`SPEC.md` §10.4) MUST show:

- **Seeded repositories**: the repos this dapp seeded, each by its RID
  with **Unseed**. The tile is shown while the dapp has seed records,
  whether or not it holds a Radicle row (§8, on revoke); **Unseed** is
  the user's own act and needs no connection of the dapp's.

The capability rows the dapp holds, each with its consent string and (i)
line (§3), its switch and **Auto-approve** (the row's always-allow), are
in the page's Permissions (`SPEC.md` §10.4).

The user's Radicle identity is not shown here: it is the user's, not the
dapp's. When the manifest's `source` is a Radicle RID (`rad:z…`), the
Source line of the page's **About** tile opens the host's own repository
page (`SPEC.md` §10.4).

### 9.3 `freedom://files`

The explorer's two slots (`SPEC.md` §10.5).

**Node entries.** The **Radicle** folder lists every repository the
user's node seeds: those a dapp seeded, those the user seeded by hand and
the user's own.

- **Asking the node.** The host reads the node's list of seeded
  repositories when the page opens and when it regains focus. A repository
  the node no longer seeds is no longer listed.
- **Name and kind.** The repository's name where the node gives one,
  with its RID as the tooltip, else its RID; drawn as a folder in
  Radicle's colour. The name is not a link (`SPEC.md` §10.5). The search
  reads the name and the RID. It has no date and no size: a seed record
  keeps neither.
- **Author.** The dapp whose seed record names the repository (§8): one
  at most. A seed record can also be a site's that connected the shipped
  way and was never added (`SPEC.md` §10.6): its repository reads **dApp**
  with the grey question mark and "{address} (not added)", as `SPEC.md`
  §10.5 says. A repository with no seed record is User's: the user's own,
  one seeded by hand, and one kept when its dapp was removed (§8). The
  host cannot tell where such a repository was seeded, so it carries no
  "Added outside Freedom" tooltip.
- **Tied to a Files entry.** None: no stored file is a repository.
- **Location.** The Radicle icon, tooltip "On Radicle". While the node is
  not running: the folder's one line, "Radicle node is not running" (no
  Files entry carries this icon, so none is dimmed).
- **Copy to Shared** is not offered: a repository is not a file.
- **Open** opens the host's repository page in a new tab. **Copy** puts
  the RID on the clipboard as text. **Delete** unseeds the repository, as
  **Unseed** on a details page does (§9.2), and removes its seed record
  (§8); for a repository seeded by hand it is the user's own unseed.
  Its confirm names the repository as its row does: "Delete {name}? This
  unseeds the repository on this node."

**Verb.** None: no stored file is published to Radicle in this revision.

### 9.4 Activity log

What the host records in the dapp activity log for an added dapp
(`SPEC.md` §6.12):

| method | target | size | detail |
|---|---|---|---|
| `radicle_seed`, `radicle_unseed`, `radicle_sync` | the RID | none | none |
| `radicle_createIssue` | the RID | the title's and description's bytes | the id of the issue created |
| `radicle_commentIssue`, `radicle_commentPatch` | the RID and the COB id | the body's bytes | none |
| `radicle_editIssueState` | the RID and the COB id | none | the new state |

Every row also records `via` and `outcome` as `SPEC.md` §6.12 defines: a call
the user refused, one that failed after it was authorised, and one that hit
a limit (§7) are entries too, with outcome `refused`, `failed` or `limited`.
No entry holds a title or a body. Reads are not recorded. `radicle_sync`
never prompts, so its `via` is `grant`. A COB write that rejects
`announce_failed` is recorded with outcome `failed` although its code is
`-32602`: the write was made before announcing it failed.

### 9.5 Prompts

For an added dapp each call below raises a per-call prompt in the dApps
pane, unless its capability's always-allow is on; on a tab Freedom Agent
holds it is prompted whatever always-allow says (`SPEC.md` §9.2). A site
without a record keeps the shipped screens. Each prompt is built as
`SPEC.md` §10.10 says: the header with the title and the line below;
then **Provider**, which reads **Radicle** with the icon of §1; then
**Action**, with its (i) line behind an (i); then the rows, each shown
when the call has that value; then **Auto-approve**, with the (i) line
given under each capability; then the content block, where there is one;
then **Reject** and **Allow**.

**`radicle:node`**

| method | title | line | Action | Action's (i) line | rows |
|---|---|---|---|---|---|
| `radicle_seed` | Confirm seeding | wants to seed a repository | Seed a repository | "Keeps a copy of this repository on your node, shares it with other peers and fetches its updates. Uses your device's storage and bandwidth." | Repository |
| `radicle_unseed` | Confirm unseeding | wants to unseed a repository | Unseed a repository | "Your node stops sharing this repository and stops fetching its updates." | Repository |

Auto-approve's (i) line: "Allows this dApp to seed and unseed
repositories without asking each time. Turn it off in this dApp's
settings."

A `radicle_unseed` of a repository the dapp did not seed always prompts
(§3). That prompt has no Auto-approve row, and its (i) line has a second
sentence: "This dApp did not seed this repository, so unseeding it
always asks." (`infoWhenSeededByHand` in `registry.json`, which keeps
its name from when the rule covered hand-seeded repositories alone.)
A site that was never added keeps the host's own unseed screen
(`SPEC.md` §6.14), which says in that case alone that the site did not
seed the repository, and always asks then. `radicle_sync` raises no
prompt.

**`radicle:signing`**

| method | title | line | Action | Action's (i) line | rows |
|---|---|---|---|---|---|
| `radicle_createIssue` | Confirm issue | wants to open an issue as you | Open an issue | "Opens an issue on the repository, signed with your Radicle identity. It can't be recalled once announced." | Repository, Title, Labels; content block **Description** |
| `radicle_commentIssue` | Confirm comment | wants to comment as you | Comment on an issue | "Posts a comment on the issue, signed with your Radicle identity. It can't be recalled once announced." | Repository, Issue, In reply to; content block **Comment** |
| `radicle_editIssueState` | Confirm change | wants to change an issue as you | Change an issue's state | "Changes an issue's state, signed with your Radicle identity. The change can't be recalled once announced." | Repository, Issue, New state |
| `radicle_commentPatch` | Confirm comment | wants to comment as you | Comment on a patch | "Posts a comment on a patch, signed with your Radicle identity. It can't be recalled once announced." | Repository, Patch, Revision; content block **Comment** |

Auto-approve's (i) line: "Allows this dApp to create or update issues
and comments as you without asking each time. Turn it off in this dApp's
settings."

`radicle_getIdentity` raises no prompt for an added dapp (§4).

**The rows.** **Repository** is the RID. **Issue**, **Patch**,
**Revision** and **In reply to** are the ids the call gives; **Labels**
are listed with commas; **New state** is the state asked for. The
content block holds the text the user is putting their name to: the
issue's description or the comment's body.

**Every parameter is shown.** A signed write's prompt MUST show every
parameter the write is signed with: one the prompt left out is one the
page could steer unseen. The host SHOULD show the content whole, and
MUST caption it when it is cut (`SPEC.md` §10.10). A signed write this table
has no row for is still prompted: title **Confirm write**, line "wants to write
as you", the method's name as the Action with no (i) line, the Repository row,
and a content block **Parameters** holding the call's parameters as JSON. This
is the fallback of a host whose shipped Radicle provider is newer than its copy
of the registry: a method that provider treats as a signed write and the
registry does not list falls under `radicle:signing` and is asked this way,
never run unasked and never refused for want of a row. A host that takes its
methods from the registry alone never raises it, and no listed method does:
`radicle_getIdentity` raises no prompt.

On a tab Freedom Agent holds the Action carries "*with Freedom Agent in
control", no Auto-approve row is offered, and **Reject** is `4100
agent_custody`; elsewhere **Reject** is the shipped `4001`.

## 10. Host implementation requirements

1. The host MUST leave `window.radicle`'s API, tiers and errors as
   shipped.
2. On **Add** with Radicle rows ticked, the host MUST write the
   corresponding connection and grants into the Radicle store for the
   dapp key with both auto-approve flags off, and MUST write a flag when
   the user sets that row's always-allow, so that
   `radicle_requestAccess` resolves without a prompt and the tier methods
   behave as after a shipped grant.
3. The host MUST record the key of the connected origin, a dapp's or a
   never-added site's, against each RID whose seeding its approved
   `radicle_seed` began (§8), keep the record when the connection ends,
   remove it on unseed, and never attribute to a key a repo the node
   already seeded.
4. The host MUST prompt every `radicle_unseed` of a repo that has no
   seed record of the calling origin's, whatever the `node` always-allow
   state.
5. The host MUST show the per-call prompts of an added dapp as sheets of
   the dApps pane (`SPEC.md` §10.2, §10.10), in the words of §9.5 and
   with the rows it lists, and keep the shipped surfaces for non-dapp
   origins. The dapp key is the Radicle permission key in the
   development realm too (`SPEC.md` §3.6).
6. The host MUST validate RIDs and COB ids before crossing the addon
   boundary, as shipped.
7. The host MUST record every seed, unseed, sync and COB write in the
   dapp activity log as §9.4 says (`SPEC.md` §6.12).
8. On a tab Freedom Agent holds, the host MUST apply the custody rule to
   every Radicle write (seed, unseed and the COB writes; `radicle_sync`
   never prompts, as shipped): each is prompted, and for an added dapp a
   refused one is `4100 agent_custody` (`SPEC.md` §9.2).
9. The host MUST reject every non-public Radicle call for the dapp while an
   update notice is pending (`4100 update_pending`) and while the dapp or
   the row is paused (`4100 disabled`).
10. The host MUST rate-limit write methods to 60 per fixed minute per dapp
    key, `-32005` with `data.retryAfterMs` (§4.1).
11. While the identity vault is sealed the host MUST NOT answer any call
    of an added dapp but `radicle_getCapabilities`: it shows the unlock
    prompt first, under always-allow too (`SPEC.md` §6.11). Sites without
    a record are as shipped.

*Informative.* Upstream modules: the Radicle provider IPC and
`radicle-permissions.js` (grants, now also seed records),
`src/main/radicle/rad-protocol.js` (reads, untouched), the consent routing
in the renderer for `/2` dapps.

## 11. Security considerations and conformance checklist

- **One identity.** Every dapp granted `radicle:signing` acts as the user's
  single Radicle identity; there are no per-dapp sub-identities, by design
  (a forge is a reputation system). The DID is a persistent cross-site
  identifier and is disclosed only behind that grant; `radicle_getNodeStatus`
  withholds the NID until then.
- **Irrevocable writes.** COB writes are announced before returning and
  cannot be recalled; every write's prompt says so, and shows every
  parameter the write is signed with (§9.5).
- **Disk and bandwidth.** Seeding is a standing commitment; it is consented
  per repository unless the user chose always-allow, and a dapp can never
  silently drop a policy the user made (§3).
- **Node introspection.** The seeded-repo list and node status are private
  and stay behind the connection grant, as shipped.
- **Core rules bearing most:** N1, N2, N3, N3b, N5, N7.

Conformance checklist (`examples/radicle/`):

- [ ] a `/2` manifest with both rows ticked makes `radicle_requestAccess`
      resolve without a prompt;
- [ ] seed, unseed and each write then prompt in the dApps pane, under
      the title, line, action, (i) line and rows of §9.5, with **Reject**
      and **Allow**; the two consent strings and their (i) lines appear
      as written;
- [ ] **Allow** with Auto-approve on sets that row's always-allow:
      `radicle_seed` then runs without a per-repo prompt, or
      `radicle_createIssue` writes without one, and the details page
      shows it and switches it off;
- [ ] no Radicle row ticked leaves the key unconnected and
      `radicle_requestAccess` opens the unified sheet again, never the
      shipped connect prompt;
- [ ] `radicle_unseed` of a repo the dapp did not seed (seeded by hand,
      or by another dapp) prompts even with `node` always-allow on, with
      no Auto-approve row and the second sentence of §9.5 in its (i)
      line;
- [ ] the Radicle section's header on the details page shows the
      provider's icon (§1) unaltered;
- [ ] a dapp-seeded repo appears on the details page with Unseed, and a
      user-seeded one does not;
- [ ] revoking `radicle:node` leaves the repos seeded and the Unseed
      actions available; removing the dapp offers to unseed them all with
      keep as the default;
- [ ] `radicle_sync` of an unseeded RID is `-32602 not_seeded`;
- [ ] `radicle_disconnect` drops connection, signing and auto-approves and
      emits `disconnect`;
- [ ] each signed write's prompt shows every parameter of the call, its
      content block, and the sentence that it cannot be recalled;
- [ ] on an Agent-held tab a seed, an unseed and a COB write each prompt
      whatever the always-allow state, and a refused one is `4100
      agent_custody` for an added dapp;
- [ ] before the first unlock of a session, every call of an added dapp
      but `radicle_getCapabilities` shows the unlock prompt, under
      always-allow too, and `4100 locked` on dismiss.
