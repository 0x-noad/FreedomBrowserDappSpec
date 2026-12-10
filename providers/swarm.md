# Provider: `swarm` — Swarm

`window.swarm` ships in Freedom today and **stays as shipped**: its method
table, parameters, tiers, limits, identities, errors and events are those of
upstream `docs/swarm-provider-api.md` (spec version `1.0`), which this
document treats as normative for the API and summarises rather than
restates. What this document adds are the **integration points** by which a
dapp's Swarm rights are declared in the `/2` manifest, granted on the
unified consent sheet, prompted for in the dApps pane, listed on the details
page, and linked back to the dapp's files.

Everything not stated here is inherited from `SPEC.md` §7 where it applies
to `window.dapp`, and from the upstream document where it applies to
`window.swarm`.

## 1. Identity

| Field | Value |
|---|---|
| id | `swarm` |
| display name | Swarm |
| icon | [`providers/icons/swarm.svg`](icons/swarm.svg); a host MUST use it, unaltered, wherever it marks this provider with an icon (`SPEC.md` §12.2) |
| surface | `window.swarm` (as shipped); nothing is added to `window.dapp.swarm` |
| status | `stable` |
| since | core `specVersion` `1` (API unchanged since Freedom's `swarm_getCapabilities` `specVersion: '1.0'`) |
| version | `1.0` |

## 2. Host dependencies

- **Subsystem.** The user's own Bee node (bundled or external) with a
  usable postage batch for writes; the identity vault for app-scoped
  publisher identities.
- **When absent.** As shipped: every call rejects `4900` with
  `data.reason` `node-stopped`, `node-not-ready`, `ultra-light-mode` or
  `no-usable-stamps` (the four setup reasons also open Freedom's publish
  setup screen on a write), or `4900` without `data` when the provider is
  disabled (Settings → Advanced → Enable Identity & Wallet off).
  `dapp_getProviders` reports `status: "unavailable"` with the same reason
  to an added dapp (`SPEC.md` §7.4; a site without a record gets neither).
  `window.swarm` itself is always present on a dapp page.
- **Identity vault.** `swarm:feeds` and `swarm:signing` need the vault
  unlocked (feed and SOC writes are signed); `SPEC.md` §6.11 applies.
  `swarm:publish` and `swarm:messaging` do not. Before the first unlock
  of a session no added dapp is connected: every call that needs the
  connection or a row waits on the unlock prompt, and only the methods
  that require nothing answer (`SPEC.md` §6.11).
- **Offline.** `swarm_listFeeds` and `swarm_getCapabilities` work without
  the node; everything else needs it and fails fast with `4900`.
- **Other providers.** `files`, optional, by the annotation pattern of
  `SPEC.md` §12.5: a publish of a stored file's bytes writes a Swarm
  publication record on the file (§10 item 5; `providers/files.md` §8.6).
  And by the slot pattern, in `freedom://files` (§9.4): the host itself
  reads a shared file's bytes for **Publish to Swarm** and adds a file to
  the pool for **Copy to Shared**; Swarm's own code touches no file.
  Without Files nothing is recorded or listed and Swarm is unaffected.

## 3. Capabilities

The four keys of the shipped manifest block are this provider's
capabilities. Their tiers are upstream's.

| id | tier | scope shape | always-allow | consent string | (i) line |
|---|---|---|---|---|---|
| `swarm:publish` | `per-call` | none | eligible | "Publish from your node" | "Allows this dApp to upload files to the Swarm network through your node. Spends your Swarm postage." |
| `swarm:feeds` | `per-call` | none | eligible | "Create and update Feeds" | "Allows this dApp to maintain an address that points to changing content. Spends your Swarm postage." |
| `swarm:signing` | `per-call` | none | eligible | "Sign chunks with an identity for this dApp" | "Allows this dApp to sign and publish data, so others can verify who published it. Spends your Swarm postage." |
| `swarm:messaging` | `per-call` | none | eligible | "Send and receive messages" | "Allows this dApp to exchange messages with other participants over Swarm. Spends your Swarm postage." |

How the unified sheet maps to the shipped grant model:

- Ticking **any** Swarm row connects the dapp key (the shipped *connection*
  grant). The connection is a consequence of a ticked row, never a grant
  of its own: ticking none leaves it unconnected, and a later
  `swarm_requestAccess` from a dapp that has a record MUST open the unified
  sheet with the manifest's Swarm rows instead of the shipped connect
  prompt, and MUST reject `4100 not_in_manifest` when the manifest declares
  none, so the Swarm store and the dapp record never disagree. The shipped
  connect prompt is for sites without a record (`SPEC.md` §4.8).
- A ticked row grants the tier **without** its `autoApprove.<tier>` flag
  (upstream's *Connect, but ask each time*): each publish, feed write,
  signing or messaging action prompts (§9.6). The flag (upstream's *Allow
  all* for that tier) is the row's always-allow, which the user sets on a
  call's prompt or on the details page and never on the sheet (`SPEC.md`
  §6.2).
- `swarm:feeds` and `swarm:signing` share **one** feed grant and one
  app-scoped publisher identity, created on first grant if the key has
  none; they differ only in which auto-approve flag applies.
- Public reads (`swarm_readChunk`, `swarm_readData`,
  `swarm_readSingleOwnerChunk`, `swarm_readFeedEntry`, `swarm_listFeeds`,
  `swarm_getCapabilities`) need no capability and are not rows.

## 4. Methods

As shipped; see upstream for parameters, returns and errors. Tiers in this
table are upstream's; the "requires" column names the capability in this
specification's terms.

Params and returns for every row are those of upstream
`docs/swarm-provider-api.md` ("Methods"), which this document was
written against at v0.8.8:
<https://github.com/solardev-xyz/freedom-browser/blob/v0.8.8/docs/swarm-provider-api.md#methods>.
The "prompts" column is this specification's view of the shipped tier.

| method | params / returns | requires | prompts | user gesture | rate limit | timeout |
|---|---|---|---|---|---|---|
| <a id="swarm_getCapabilities"></a>`swarm_getCapabilities` | upstream | none | never | no | none | 60 s |
| <a id="swarm_readChunk"></a>`swarm_readChunk`, <a id="swarm_readData"></a>`swarm_readData`, <a id="swarm_readSingleOwnerChunk"></a>`swarm_readSingleOwnerChunk`, <a id="swarm_readFeedEntry"></a>`swarm_readFeedEntry`, <a id="swarm_listFeeds"></a>`swarm_listFeeds` | upstream | none | never | no | public-read budget, §4.1 | 60 s (`readData` 300 s) |
| <a id="swarm_requestAccess"></a>`swarm_requestAccess` | upstream | — | none when the key is connected; the unified sheet with the manifest's rows for a dapp with a record; else the shipped connect prompt | no | none | 60 s; 300 s when it opens the sheet (`SPEC.md` §7.11) |
| <a id="swarm_getUploadStatus"></a>`swarm_getUploadStatus` | upstream | connected | never | no | none | 60 s |
| <a id="swarm_publishData"></a>`swarm_publishData`, <a id="swarm_publishFiles"></a>`swarm_publishFiles`, <a id="swarm_publishChunk"></a>`swarm_publishChunk` | upstream | `swarm:publish` | per call unless always-allow | no | size limits, §4.1 | 300 s |
| <a id="swarm_createFeed"></a>`swarm_createFeed`, <a id="swarm_updateFeed"></a>`swarm_updateFeed`, <a id="swarm_writeFeedEntry"></a>`swarm_writeFeedEntry` | upstream | `swarm:feeds` | per call unless always-allow; unlock prompt if the vault is locked | no | none | 300 s |
| <a id="swarm_getSigningIdentity"></a>`swarm_getSigningIdentity`, <a id="swarm_writeSingleOwnerChunk"></a>`swarm_writeSingleOwnerChunk` | upstream | `swarm:signing` | as feeds | no | none | 300 s |
| <a id="swarm_getMessagingIdentity"></a>`swarm_getMessagingIdentity`, <a id="swarm_subscribe"></a>`swarm_subscribe` | upstream | `swarm:messaging` | never for an added dapp (`4100 messaging_not_granted` without the row, §7); for a site without a record, as shipped, the first call grants the tier | no | 32 subscriptions per key | 300 s |
| <a id="swarm_sendPss"></a>`swarm_sendPss`, <a id="swarm_sendGsoc"></a>`swarm_sendGsoc` | upstream | `swarm:messaging` | per send unless always-allow | no | 16 new GSOC topics per key per minute | 300 s |
| <a id="swarm_unsubscribe"></a>`swarm_unsubscribe` | upstream | connected | never | no | none | 60 s |

For an added dapp, every method that requires the connection or a
capability, `swarm_requestAccess` included, shows the unlock prompt while
the identity vault is sealed (§2) and rejects `4100 locked` when it is
dismissed (`SPEC.md` §6.11).

Sugar is upstream's (`window.swarm.publishData(...)` etc.). No `window.dapp`
sugar exists for this provider. Upload progress stays
`swarm_getUploadStatus` polling as shipped; the core job events are not
used.

### 4.1 Limits and rate limits (as shipped)

`maxDataBytes` 10 MiB, `maxFilesBytes` 50 MiB, `maxFileCount` 100,
`maxPathBytes` 100, `maxChunkPayloadBytes` 4096, `maxMessageBytes` 4000,
`maxTargetDepth` 3, `maxSubscriptions` 32 per key. Public-read budget per
key per fixed 60 s window: 600 requests / 5 MiB when connected, 120
requests / 512 KiB when not (`-32602 rate_limited`). New GSOC topics: 16 per
key per 60 s.

## 5. Events

| event | surface | payload | needs | when |
|---|---|---|---|---|
| `connect` | `window.swarm` | `{ origin }` | none | the shipped connect prompt was approved (not when the unified sheet or the shipped manifest sheet connected the key) |
| `disconnect` | `window.swarm` | `{ origin }` | none | the user disconnected the key; goes to the active tab's page |
| `message` | `window.swarm` | `{ type: 'swarm_subscription', subscription, result: { kind, key, data, encoding: 'base64', receivedAt } }` | `swarm:messaging` (a live `swarm_subscribe`) | a subscribed message arrived |
| `capabilitiesChanged` | `window.dapp` | the core payload | none | a Swarm row was granted, revoked, paused or resumed through the unified model (`SPEC.md` §7.5) |

Subscriptions are bound to the subscribing document and end on navigation,
tab close or revocation, as shipped.

## 6. Manifest block

`capabilities.swarm` is **byte-for-byte the block defined by
`freedom-manifest/1`**, so the shipped validator and auto-approve
fingerprint (schema plus sorted capability keys) run on it unchanged.
`schemas/providers/swarm.schema.json`, written from
`src/main/swarm/permission-manifests.js`:

```json
{
  "$id": "https://freedom.example/schemas/providers/swarm.schema.json",
  "title": "capabilities.swarm",
  "type": "object",
  "additionalProperties": false,
  "minProperties": 1,
  "properties": {
    "publish":   { "$ref": "#/$defs/row" },
    "feeds":     { "$ref": "#/$defs/row" },
    "signing":   { "$ref": "#/$defs/row" },
    "messaging": { "$ref": "#/$defs/row" }
  },
  "$defs": {
    "row": {
      "type": "object", "additionalProperties": false, "required": ["why"],
      "properties": { "why": { "type": "string", "minLength": 1, "maxLength": 140 } }
    }
  }
}
```

Differences from the shipped `/1` handling, all outside the block itself:
the `/2` manifest is fetched by the core fetcher on **all four schemes**, not
only `bzz://` (so an `ipfs://` or `web3://` dapp may declare Swarm rows,
which upstream's `/1` path never offered); it is fetched at load and cached
by root reference (`SPEC.md` §4.7) rather than on `swarm_requestAccess`; a
wording-only change to `why` still re-prompts nothing (`SPEC.md` §5.5); a
removed key still withdraws the grants it created (`SPEC.md` §5.5). A site
whose manifest is `/1` is not a dapp and keeps the shipped sheet
(`SPEC.md` §4.8).

## 7. Errors

As shipped. Reason strings under the core codes:

| code | reason | when |
|---|---|---|
| `4001` | (no `data`) | the user rejected a prompt |
| `4100` | `not_connected` | a non-public method without the connection grant |
| `4100` | `feed_not_granted`, `messaging_not_granted` | a feeds/signing or messaging method without that grant |
| `4100` | `tag_ownership_mismatch` | `swarm_getUploadStatus` for another key's tag, or one already `done` |
| `4100` | `disabled`, `update_pending`, `agent_custody`, `locked` | the core's rules (`SPEC.md` §6.9, §5.4, §9.2, §6.11) applied to a Swarm call; `locked` when a feeds or signing write's unlock prompt is dismissed |
| `4900` | `node-stopped`, `node-not-ready`, `ultra-light-mode`, `no-usable-stamps` | the node cannot serve the call; on a write these also open Freedom's publish setup |
| `4900` | `subscription_cancelled`, `cancelled`, `establish_timeout`, `node_subscription_limit` | a subscription was torn down, did not establish in 30 s, or the node's pool is full |
| `4900` | (no `data`) | the provider is disabled in Settings |
| `-32002` | (no `data`) | a hardware-wallet signature is in progress in the sidebar |
| `-32602` | `invalid_params`, `unsupported_option` | malformed params; `options` not `{}` |
| `-32602` | `payload_too_large`, `data_too_large`, `missing_content_type`, `empty_files`, `too_many_files`, `invalid_path`, `duplicate_path`, `invalid_index_document` | publish inputs outside §4.1's limits or rules |
| `-32602` | `invalid_reference`, `invalid_span`, `invalid_identifier`, `invalid_owner`, `chunk_not_found`, `chunk_type_mismatch` | chunk and blob reads and writes |
| `-32602` | `invalid_feed_name`, `invalid_topic`, `feed_not_found`, `feed_empty`, `entry_not_found`, `index_already_exists` | feed methods |
| `-32602` | `invalid_recipient`, `invalid_target`, `invalid_payload`, `invalid_address`, `invalid_kind`, `subscription_not_found`, `too_many_subscriptions` | messaging methods |
| `-32602` | `rate_limited` | the public-read budget or the new-GSOC-topic budget (§4.1) |
| `-32603` | `gsoc_mining_timeout`, `gsoc_mining_failed` | deriving a GSOC signer failed or ran past 15 s |
| `-32603` | (node error text) | Bee 5xx, network errors, timeouts |

**Legacy exceptions (as shipped, kept; `SPEC.md` §7.13 allows them for a
provider documented as shipped):** reads return `{ data, encoding:
'base64' }` rather than `Uint8Array` (`SPEC.md` §7.7); rate limiting is
`-32602
rate_limited` rather than `-32005`; the `-32002` code exists; `connect`,
`disconnect` and `message` events exist on `window.swarm`.

## 8. Storage and quota

- **What is stored per dapp key.** In `swarm-permissions.json`: the
  connection, the feed grant, the messaging grant and the three auto-approve
  flags; in `swarm-feeds.json`: the key's publisher identities (mode, index
  or address) and feed records (name, topic, owner, manifest reference,
  timestamps); in `publish-history.json`: each publish (reference, size,
  time, name). Upload tags live in memory for the session.
- **Quota.** None in this specification: Swarm writes spend the user's
  postage, bounded by the shipped size limits (§4.1).
- **Accounting.** The details page shows publish history with sizes and
  the feed list; the dApps pane's storage figures do not include Swarm.
- **On revoke** (a row revoked or the dapp paused): as the shipped
  disconnect for that tier: the grant and its auto-approve are removed,
  the key's live subscriptions close when messaging is revoked, `disconnect`
  fires on the active tab when the connection goes. Publisher identities
  and feed records are **kept**, as shipped, so a reconnected dapp signs
  with the same key and sees its old feeds.
- **On remove** (`SPEC.md` §8.4): the connection, grants and auto-approves
  are removed as above. Identities and feed records stay in the Swarm
  store, as upstream keeps them after a disconnect; the user clears them
  from Settings as today. Publish history stays.

## 9. Surfaces

### 9.1 Consent sheet

Up to four rows, each tagged **Swarm**, with the consent strings and the
(i) lines of §3 (`SPEC.md` §6.5). Each row's (i) line says it spends the
user's postage; the sheet adds no line of its own. The sheet's **Add**
itself needs the vault unlocked (`SPEC.md` §6.11), so no row is granted
while locked; when the vault locks later, a feeds or signing write shows
the unlock prompt (`SPEC.md` §6.11). The prompts these rows lead to are
§9.6; while one waits, the address-bar indicator shows the waiting
state.

### 9.2 Details page

The **Swarm** tile (`SPEC.md` §10.4) MUST show:

- the dapp's **publisher identity** (its address, with its mode at least
  in a tooltip, or a mark that there is none yet);
- its **feeds** (name, with the `bzz://` manifest link);
- its **publish history** (reference, size).

The capability rows the dapp holds, each with its consent string and (i)
line (§3), its switch and **Auto-approve** (the row's always-allow), are
in the page's Permissions (`SPEC.md` §10.4).

Nothing new is stored for this; the index reads the three Swarm stores.

### 9.3 Sidebar

The Wallet tab's Swarm status row is unchanged for an added dapp; the dApps
pane's connection banner (`SPEC.md` §10.2) shows the dapp's Swarm
capabilities beside it. Nothing else in the wallet UI depends on the dapp
record, the Swarm permission screen that row opens apart: for an added dapp
it shows **Managed in dApps** and **Open dApp details** in place of its
controls (`SPEC.md` §10.6, `surfaces/elsewhere.md` §3.2).

### 9.4 `freedom://files`

The explorer's two slots (`SPEC.md` §10.5).

**Node entries.** The **Swarm** folder lists what the user's node has
pinned:

- **Listed.** Each pin whose root the host can read as a file or as a
  folder of files (a site, a `swarm_publishFiles` bundle). **Not listed:**
  a single chunk, a single-owner chunk and a feed update, which dapps pin
  in numbers through the signing and feed methods and which have no name;
  and whatever the node merely caches or stores for others.
- **Asking the node.** The host reads the node's list of pins when the
  page opens and when it regains focus. A pin that is gone is no longer
  listed.
- **What the host keeps.** The publish history of §8 is the one record
  of who published what, and the host keeps no other for this page. It
  holds, for each publish made through the host, the reference, what kind
  of thing was published, its name, size and time, and where the publish
  came from: the host's publish page (User), a tool of Freedom Agent's
  (Agent), or any other origin (the dapp of that key, or a site that was
  never added). From the first publish of a reference an entry takes its
  **Name**, **Added**, **Size** and **Author**; later publishers of the
  same reference are named in the Author tooltip ("Also: …"). A reference
  whose every entry in the history is a chunk, a single-owner chunk or a
  feed update is not listed. An entry's author is who published it, which
  need not be whose file it is: a dapp's shared file that the user
  publishes from `freedom://files` is User's in this folder, and carries
  no **DEV** tag even when the file is a `dev:` dapp's.
- **A site that was never added.** A site can publish through the shipped
  Swarm connection without being a dapp (`SPEC.md` §10.6). Its entries
  read **dApp** with the grey question mark and the tooltip "{address}
  (not added)", the address as the history holds it (`SPEC.md` §10.5).
- **A pin the history does not know** was put on the node outside the
  host, or the history has been cleared. The host reads its root once to
  tell what it is, going no further into a manifest than its second file:
  one file (named by the file name the manifest gives, with its path where
  it is not at the root, else by the reference), a folder of files (named
  by the reference), or neither, which is not listed. A root that could
  not be read is tried again later, not at every look at the page; one
  that was only slow, its read ended after a few seconds, is tried again
  at the next look. Such an entry's author is User, with the tooltip "Added
  outside Freedom"; it has no date and no size.
- **Clearing the publish history** (the host's own control on its publish
  page) therefore turns the host's own pins into such entries: User,
  "Added outside Freedom", no date, no size. A file in Files keeps its
  Swarm icon, since that tie is the file's verified record and not the
  history.
- **Tied to a Files entry.** A pin is a Files entry's own when that file
  carries a verified `publications.swarm` (`providers/files.md` §8.6)
  whose `ref` is the pin's reference. That file then shows the Swarm icon
  in its Location; a dapp-reported record ties nothing. The confirm for
  deleting such a file ends "The copy on your Swarm node stays.".
- **Publication record.** `publications.swarm` (`providers/files.md`
  §8.6). A valid `ref` is a Swarm reference, 64 hexadecimal characters;
  `files_setPublication` refuses anything else (`invalid_reference`). The
  host writes the record, `verified: true`, on a CID match in the publish
  path (§10 item 5), after **Publish to Swarm** and for a copy to Shared
  (both below). What a dapp publishes some other way, a bundle of
  `swarm_publishFiles` for one, it reports itself with
  `files_setPublication`.
- **Location.** The Swarm icon, tooltip "On Swarm". While the node is not
  running: the folder's one line, "Swarm node is not running", and the
  icon dimmed on each Files entry with a verified `publications.swarm`,
  that line as its tooltip.
- **Copy to Shared** is offered on an entry that is one file, and not on
  a folder: the pool has no folders. The host reads the file from the
  node, adds it to Shared as `SPEC.md` §10.5 says, and writes the copy's
  `publications.swarm` with the entry's reference and `verified: true`.
  The copy is named as its row is, made a valid name of
  `providers/files.md` §8.3: the last part of a path, the characters that
  section refuses taken out, composed, cut to 255 bytes. A row that has
  only its reference to show takes the node's name for the file, else the
  reference. The node's own file name is never preferred to the row's
  (text published on the publish page is listed under its own name, not
  the "data" it was uploaded as). The copy's type is the content type the
  node gives, where it gives one. The host reads no further than the
  per-file cap: a file that passes it is refused (`file_too_large`)
  without being read whole, and what the pool cap or §8.4 refuses is
  refused too, with nothing added. An entry that was published encrypted
  is copied like any other, read with the whole reference the history
  holds; the record written on the copy carries the pin's address, the
  half of the reference the node pins, and never the key.
  It is absent on a pin that is the own pin of a file already in Shared.
- **Open** opens `bzz://<ref>/` in a new tab. **Copy** puts that address
  on the clipboard as text. **Delete** unpins the reference on the user's
  node and changes nothing else: no publication record, no feed, no file.
  Its confirm: "Delete {name}? This removes it from your Swarm node. It
  stays on the Swarm network until its postage runs out."

**Verb.** **Publish to Swarm**, in the menu of a file in Shared that the node
does not hold. A dapp's private file is published by copying it to Shared first,
and the host refuses to stage a private file whatever asks (`SPEC.md` §10.5 slot
2): the file's mark decides, not its author or its realm, and the refusal comes
before any of its bytes are read, so nothing is decrypted and no unlock is asked
for. While the pool cannot be read at all (§2) that is the answer instead, since
the mark is not known. The host stages a decrypted copy of the file in the main
process under an opaque single-use id, good for ten minutes, and opens its
publish page in a new tab with that file chosen. Nothing is uploaded until the
user publishes there, with that page's own postage and identity choices. When
the publish succeeds and the file's CID has not changed since, the host writes
the file's `publications.swarm` with `verified: true`, on the user's authority
(`providers/files.md` §8.6). The pin's author is User, whoever authored the
file. In a private window the host stages nothing and the page says so in an
alert ("Publishing is unavailable in private windows.").

### 9.5 Activity log

What the host records in the dapp activity log for an added dapp
(`SPEC.md` §6.12):

| method | target | size | detail |
|---|---|---|---|
| `swarm_publishData`, `swarm_publishFiles`, `swarm_publishChunk` | the reference produced | the bytes published | the content type, or the file count |
| `swarm_createFeed`, `swarm_updateFeed`, `swarm_writeFeedEntry` | the feed's name | the payload's bytes | the reference written, where there is one |
| `swarm_writeSingleOwnerChunk` | the identifier | the payload's bytes | none |
| `swarm_sendPss`, `swarm_sendGsoc` | the kind and the topic | the payload's bytes | none |

Every row also records `via` and `outcome` as `SPEC.md` §6.12 defines: a call
the user refused, one that failed after it was authorised, and one that hit
a limit (§7) are entries too, with outcome `refused`, `failed` or `limited`.
No entry holds a payload. Reads and subscriptions are not recorded: what
they reach is the network's, not another dapp's data on this device. The
publish history of §9.2 is the shipped store and is kept as it is; the log
is the record this specification adds.

### 9.6 Prompts

For an added dapp each call below raises a per-call prompt in the dApps
pane, unless its capability's always-allow is on; on a tab Freedom Agent
holds it is prompted whatever always-allow says (`SPEC.md` §9.2). A site
without a record keeps the shipped screens. Each prompt is built as
`SPEC.md` §10.10 says: the header with the title and the line below;
then **Provider**, which reads **Swarm** with the icon of §1; then
**Action**, with its (i) line behind an (i); then the rows, each shown
when the call has that value; then **Auto-approve**, with the (i) line
given under each capability; then **Reject** and **Allow**.

**`swarm:publish`**

| method | title | line | Action | Action's (i) line | rows |
|---|---|---|---|---|---|
| `swarm_publishData` | Confirm publish | wants to publish | Publish a file when the call gives a `name`, else Publish data | "Uploads data to the Swarm network through your node. Spends your Swarm postage." | Name, Type, Size |
| `swarm_publishFiles` | Confirm publish | wants to publish | Publish files | "Uploads these files to the Swarm network through your node. Spends your Swarm postage." | Files, Paths, Index, Size |
| `swarm_publishChunk` | Confirm publish | wants to publish | Publish a chunk | "Uploads data to the Swarm network through your node. Spends your Swarm postage." | Type, Size |

Auto-approve's (i) line: "Allows this dApp to upload to the Swarm network
without asking each time. Turn it off in this dApp's settings."

**`swarm:feeds`**

| method | title | line | Action | Action's (i) line | rows |
|---|---|---|---|---|---|
| `swarm_createFeed` | Confirm feed | wants to create a Feed | Create a Feed | "Creates a static address that points to this dApp's latest content. Spends your Swarm postage." | Feed |
| `swarm_updateFeed` | Confirm feed | wants to update a Feed | Update a Feed | "Points the Feed at this reference, so the Feed's address shows the new content. Spends your Swarm postage." | Feed, Reference |
| `swarm_writeFeedEntry` | Confirm feed | wants to write to a Feed | Write a Feed entry | "Adds this data to the Feed as a new entry. Spends your Swarm postage." | Feed, Index, Size |

Auto-approve's (i) line: "Allows this dApp to create and update its Feeds
without asking each time. Turn it off in this dApp's settings."

**`swarm:signing`**

| method | title | line | Action | Action's (i) line | rows |
|---|---|---|---|---|---|
| `swarm_writeSingleOwnerChunk` | Confirm signing | wants to sign a chunk | Sign a chunk | "Signs data with this dApp's signing identity and publishes it, so others can verify who published it. Spends your Swarm postage." | Identifier, Size |
| `swarm_getSigningIdentity` | Confirm signing | wants to read its signing identity | Read the signing identity | "Tells the dApp the public address of its own signing identity." | none |

Auto-approve's (i) line: "Allows this dApp to sign and publish data
without asking each time. Turn it off in this dApp's settings."

**`swarm:messaging`**

| method | title | line | Action | Action's (i) line | rows |
|---|---|---|---|---|---|
| `swarm_sendPss` | Confirm message | wants to send a message | Send a private message | "Sends this data over Swarm to one recipient, encrypted for them. Spends your Swarm postage." | Topic, Recipient, Targets, Size |
| `swarm_sendGsoc` | Confirm message | wants to send a message | Broadcast a message | "Sends this data over Swarm to everyone listening on the topic. Spends your Swarm postage." | Topic, Size |

Auto-approve's (i) line: "Allows this dApp to send messages over Swarm
without asking each time. Turn it off in this dApp's settings."

`swarm_getMessagingIdentity` and `swarm_subscribe` raise no prompt for an
added dapp (§4).

**The rows.**

- **Name** is the call's `name`. **Type** is its `contentType`, or
  "unknown" when it gives none; for a chunk it reads "Swarm chunk".
- **Size** is the payload's bytes; for `swarm_publishFiles`, the total.
- **Files** is the count ("3 files"); **Paths** the first three paths
  and then "…and 4 more"; **Index** the `indexDocument`.
- **Feed** is the feed's name, or its id where the call gives no name.
  **Reference**, **Identifier**, **Topic**, **Recipient** and
  **Targets** are the call's own values.

No Swarm prompt has a content block, a note or a warning: a payload is
named by its type and size and is never shown.

On a tab Freedom Agent holds the Action carries "*with Freedom Agent in
control", no Auto-approve row is offered, and **Reject** is `4100
agent_custody`; elsewhere **Reject** is the shipped `4001`. While the
vault is locked a feed or signing prompt follows the unlock prompt
(§9.1).

## 10. Host implementation requirements

1. The host MUST leave `window.swarm`'s API, tiers, limits and stores as
   shipped; nothing in this specification changes a Swarm method's
   parameters, return shape or error.
2. On **Add** with Swarm rows ticked, the host MUST write the corresponding
   connection and grants into the Swarm store for the dapp key exactly as
   the shipped manifest sheet would with every auto-approve flag off, and
   MUST write a flag when the user sets that row's always-allow, so that
   `swarm_requestAccess` resolves without a prompt and the tier methods
   behave as after a shipped grant.
3. The host MUST fetch and validate the `/2` manifest's `swarm` block with
   the shipped validator and fingerprint, on all four schemes, through the
   core fetcher (`SPEC.md` §4.7), and MUST keep the shipped `/1` path for
   `/1` sites.
4. The host MUST show the per-call prompts of an added dapp as sheets of
   the dApps pane (`SPEC.md` §10.2, §10.10), in the words of §9.6 and
   with the rows it lists, and MUST keep the shipped prompt surfaces for
   `/1` sites.
5. The host MUST, in the main-process `swarm_publishData` path and
   without touching the provider API, hash the payload to a CIDv1
   (`providers/files.md` §8.5) and look it up in the Files sidecar index
   (`providers/files.md` §8.7); when a file authored by the same dapp, of
   either mark, has that CID, the host writes the Swarm publication record
   on it with `verified: true` (`providers/files.md` §8.6). One hash
   per publish. An added dapp's publish never runs while the vault is
   sealed (item 12), so the index is readable whenever the match is made.
   Safe values are never matched: a safe holds no files.
6. The host MUST apply the dapp key as the Swarm permission key. They are
   the same function (`SPEC.md` §3.2), in the development realm too, where
   it emits `dev:<label>:<port>` (`SPEC.md` §3.6), so no store re-keys, nothing
   maps between two spellings, and feed topics
   (`keccak256("<key>/<feed name>")`) are unchanged.
7. The host MUST record every publish, feed write, SOC write and send in
   the dapp activity log as §9.5 says (`SPEC.md` §6.12).
8. On a tab Freedom Agent holds, the host MUST apply the custody rule to
   every Swarm write: each is prompted, and for an added dapp a refused
   one is `4100 agent_custody` (`SPEC.md` §9.2).
9. The host MUST reject every non-public Swarm call for the dapp while an
   update notice is pending (`4100 update_pending`), and while the dapp or
   the row is paused (`4100 disabled`).
10. The host MUST NOT mark `swarm:publish` or any Swarm row as never
    auto-approvable; the shipped always-allow rules stand.
11. The host MUST NOT reset the identity vault's idle timer after a feed or
    SOC write that ran under always-allow (`autoApprove.feeds`,
    `autoApprove.signing`); it MAY reset it after a write the user approved
    on its prompt (`SPEC.md` §6.11). *Informative:* upstream v0.8.8 resets
    the timer after every signed Swarm operation in
    `swarm-provider-ipc.js`, so a site with auto-approve on could hold the
    vault open by writing; this closes that.
12. While the identity vault is sealed the host MUST NOT answer any call
    of an added dapp that needs the connection or a row: it shows the
    unlock prompt first, under always-allow too (`SPEC.md` §6.11).
    Methods that require nothing, and sites without a record, are as
    shipped.

*Informative.* Upstream modules: `src/main/swarm/swarm-provider-ipc.js`
(authority), `permission-manifests.js` (generalised by the core fetcher),
`swarm-permissions.js`, `feed-store.js`, `publish-service.js` (the
publication-record CID match, §10 item 5),
`src/renderer/lib/swarm-provider.js` (consent routing to the dApps pane for
`/2` dapps).

## 11. Security considerations and conformance checklist

- **Postage spend.** Every write spends the user's postage; the rows' (i)
  lines and each prompt's say so, and every write is per-call unless the
  user chose always-allow against a fetchable manifest (N5).
- **Identity linkage.** App-scoped identities are per key and unlinkable;
  `bee-wallet` and `ethereum-wallet` modes link origins and are the user's
  explicit choice, shown on the details page.
- **Cross-origin reads.** Feed topics are keyed by the dapp key; upload
  tags refuse other keys; `swarm_listFeeds` returns only the caller's; the
  messaging identity discloses two bytes of overlay. PSS and GSOC topics are
  global and the authoring guide says so.
- **Manifest on non-bzz schemes.** Declaring Swarm rows from an `ipfs://`
  or `web3://` dapp is new surface; it is bound by the same fetch, validate,
  fingerprint and update rules as any `/2` block.
- **Core rules bearing most:** N1, N2, N5, N6, N8, N10.

Conformance checklist (`examples/swarm/`):

- [ ] a `/2` manifest with all four Swarm rows, all ticked, makes
      `swarm_requestAccess` resolve without a prompt and
      `swarm_getCapabilities` report the granted state;
- [ ] each tier method then prompts in the dApps pane, under the title,
      line, action, (i) line and rows of §9.6, with **Reject** and
      **Allow**; the four consent strings and their (i) lines appear as
      written;
- [ ] **Allow** with Auto-approve on sets that row's always-allow, the
      next call of that tier shows no prompt, and the details page shows
      it and switches it off;
- [ ] no Swarm row ticked leaves the key unconnected and
      `swarm_requestAccess` opens the unified sheet again, never the
      shipped connect prompt;
- [ ] a `/1` site is not listed in `freedom://dapps` and sees the shipped
      sheet;
- [ ] a feeds row with the vault locked yields the unlock prompt on the
      first `swarm_createFeed`, then the write;
- [ ] before the first unlock of a session, an added dapp's
      `swarm_requestAccess`, publish or send shows the unlock prompt, under
      always-allow too, and `4100 locked` on dismiss; the public reads are
      unaffected;
- [ ] on an Agent-held tab a write refused on its prompt is `4100
      agent_custody` for an added dapp;
- [ ] `swarm_publishData` of a stored file's bytes writes
      `publications.swarm` with `verified: true` and the file reads
      `location: "published"` (§10 item 5);
- [ ] `freedom://files` lists in its **Swarm** folder the files and
      folders pinned on the node, including one pinned outside the host,
      and no single chunk or feed update; a file of the pool shows the
      Swarm icon only while the node holds its verified reference, and
      never for a dapp-reported record; **Delete** there unpins and
      leaves the file and its record; **Copy to Shared** on a pinned file
      adds it to Shared with a verified record, and **Publish to Swarm**
      is offered on files in Shared only (§9.4);
- [ ] revoking a row removes its grant and auto-approve and keeps the
      identity and feed records; removing the dapp does the same;
- [ ] the details page lists identity, feeds and publish history, under a
      header that shows the provider's icon (§1) unaltered;
- [ ] the Wallet-tab Swarm row is unchanged for the added dapp and for a
      `/1` site;
- [ ] an update that removes the `publish` key withdraws that grant on
      approval; a `why`-only change re-prompts nothing.
