# Writing a Freedom dapp

A practical guide for dapp authors, and the one page to start from: §4
lists every call a dapp can make, each with a link to the place that
defines it. The normative text is [`SPEC.md`](SPEC.md) and the provider
documents under [`providers/`](providers/); where this guide and those
disagree, they win.

**If this page is all you have.** It is `AUTHORING.md` at the root of the
specification package, <https://github.com/0x-noad/FreedomBrowserDappSpec>.
Every link below is a path in that package:

| Path | What it is |
|---|---|
| [`SPEC.md`](SPEC.md) | the core specification: the manifest, grants, `window.dapp`, errors |
| [`providers/safe.md`](providers/safe.md), [`providers/files.md`](providers/files.md) | the two providers on `window.dapp`, each method with its params, returns and rules |
| [`providers/swarm.md`](providers/swarm.md), [`providers/radicle.md`](providers/radicle.md) | how the shipped `window.swarm` and `window.radicle` sit under the same grants |
| [`types/dapp.d.ts`](types/dapp.d.ts) | TypeScript types for all of `window.dapp` (§5) |
| [`schemas/freedom-manifest-2.schema.json`](schemas/freedom-manifest-2.schema.json) | the manifest's JSON Schema |
| [`registry.json`](registry.json) | every capability and its methods, for a machine to read |
| [`examples/starter/`](examples/starter/) | a minimal complete dapp to copy (§1.2, §6) |
| [`tools/check-dapp.js`](tools/check-dapp.js) | checks your own project before you ship it (§7.2) |
| [`tools/sign-manifest.js`](tools/sign-manifest.js) | signs and verifies a manifest (§2.3) |

Contents: [1. Quickstart](#1-quickstart) ·
[2. Manifest and permissions](#2-manifest-and-permissions) ·
[3. API discovery](#3-api-discovery) ·
[4. API reference](#4-api-reference) ·
[5. TypeScript integration](#5-typescript-integration) ·
[6. Runnable examples](#6-runnable-examples) ·
[7. Testing and conformance](#7-testing-and-conformance) ·
[8. Deployment and updates](#8-deployment-and-updates)

## 1. Quickstart

### 1.1 What a dapp is

A dapp is a static site, served over `bzz://`, `ipfs://`, `ipns://` or
`web3://`, that ships a `freedom-manifest.json` and talks to Freedom through
`window.dapp`. There is no server. Your users' data lives in their browser:
in a **safe**, a small key-value store only your dapp can open and that
locks with their identity, and in **files**, which sit in their shared
folder for other dapps to read unless you mark them private. Anything you
put on a network goes through
the user's own node (`window.swarm`, `window.radicle`) or wallet
(`window.ethereum`), with their consent.

Three things follow from "no server" that are worth internalising early:

- **Your identity is where you are served from.** Freedom keys everything
  (your safe, your files, grants, the recorded build) by the **dapp key**: the
  bare name for a named host (`myapp.eth`, `myapp.wei`, `myapp.gwei`,
  `myapp.tez`, `myapp.box`), the scheme-qualified reference for a raw address
  (`bzz://<ref>`, `ipfs://<cid>`), contract plus chain for `web3://`. Nothing
  in your manifest or your code can change that.
- **A raw address never changes.** If you deploy to `ipfs://<cid>` or
  `bzz://<ref>`, the user knows your dapp cannot change under them; that is
  a feature. The cost is in the box below.
- **A named dapp's builds are tracked.** Freedom records the build it added
  and tells the user when it changes (§8). Give every build a `version`.

> **Warning: deploying to a raw address.** Every redeploy to `ipfs://<cid>` or
> `bzz://<ref>` is a *different dapp*. The new build has a new key, an empty
> safe, no files, no grants and no activity log, and your users must find it
> and add it again; nothing carries over, and nothing can, because the address
> is the identity. Use a name (`myapp.eth`, `myapp.box`, …) or a `web3://`
> contract for anything whose data or grants must outlive a build. Raw
> addresses are for one-off builds and for the content a named dapp points at.

### 1.2 The smallest dapp

Three files at the root of a static site make a dapp:
`freedom-manifest.json`, an icon, and a page that talks to `window.dapp`.
[`examples/starter/`](examples/starter/) is exactly that, written to be
copied: one note kept in a private file, one setting kept in the safe,
and a line for every state a dapp can be in. Its manifest:

```json
{
  "schema": "freedom-manifest/2",
  "name": "Starter notes",
  "description": "A minimal complete dapp to copy: one note in a file, one setting in the safe.",
  "icon": "./icon.png",
  "version": "1.0.0",
  "capabilities": {
    "safe":  { "store": { "why": "Remembers your text size on this device." } },
    "files": { "own":   { "why": "Stores your note as a file you can see in Freedom." } }
  }
}
```

And the whole shape of its code
([`examples/starter/app.js`](examples/starter/app.js) is the full file,
some 290 lines with every state and error handled):

```js
const dapp = window.dapp;
if (!dapp) {
  showPlainSite();              // another browser, an iframe, a private window
} else {
  const wanted = [{ id: 'safe:store' }, { id: 'files:own' }];

  // 1. See what you hold. Public: it answers before the dapp is added.
  let grant = await dapp.getCapabilities();
  const missing = wanted.some((w) => !grant.capabilities.some((c) => c.id === w.id));

  // 2. Ask only when something is missing, from the user's click.
  if (missing) grant = await dapp.requestCapabilities({ capabilities: wanted });

  // 3. Use what you were given.
  await dapp.files.write({ name: 'note.md', data: text, type: 'text/markdown', visibility: 'private' });
  await dapp.safe.set({ key: 'settings', value: { size: 'large' } });

  // 4. Every rejection is { code, message, data?: { reason } }: show it, never loop.
  // 5. The user can pause, revoke or update at any time: listen.
  dapp.on('capabilitiesChanged', render);
}
```

### 1.3 Run it

Turn on the **developer setting**, under **Developer settings** at the
bottom of Freedom's dApps pane (sidebar), then:

```bash
node examples/serve.js
```

Open `http://starter.localhost:8767/` in Freedom and press **Add this
dApp**. To start your own, copy the folder, change the manifest, and
check it (§7.2):

```bash
node tools/check-dapp.js examples/starter
```

§7.1 has the rest of developing locally; §8 is what changes when you
ship.

## 2. Manifest and permissions

### 2.1 The manifest

Put `freedom-manifest.json` at the root of your site. Nothing else is
checked; `/.well-known/` is not.

```json
{
  "schema": "freedom-manifest/2",
  "name": "Notebook",
  "description": "Encrypted notes you can share with other dapps.",
  "icon": "./icon.png",
  "version": "1.4.0",
  "capabilities": {
    "safe": {
      "store": { "why": "Keeps your settings and sign-in on this device." }
    },
    "files": {
      "own":  { "why": "Stores your notes and shares the ones you export." },
      "read": { "why": "Imports images other dapps shared." }
    },
    "swarm": {
      "publish": { "why": "Publishes a note as a page when you ask." }
    }
  },
  "releaseNote": { "text": "Notes now sync between your devices." },
  "homepage": "https://notebook.example",
  "source": "rad:z3gqcJUoA1n9HaHKufZs5FCSGazv5",
  "author": { "name": "Ada" }
}
```

Rules that bite:

- **Required:** `schema`, `name` (≤ 32), `description` (≤ 160), `icon`,
  `version` (≤ 32), `capabilities` (may be `{}`).
- **Unknown fields are rejected.** A typo makes your manifest invalid and
  your site a non-dapp. Lint it against
  `schemas/freedom-manifest-2.schema.json` before every deploy. The one
  foreign key allowed is `$schema`, the editor hint pointing at that schema,
  in the served `freedom-manifest.json` only (strip it from an inline
  `web3://` manifest).
- **8 KiB** for the served file. Each `why` is ≤ 140 characters and is
  shown on the consent sheet under the capability's own words, so write it
  for the user, not for yourself.
- **The icon** is PNG, JPEG or WebP, ≤ 16 KiB, 8–512 px square-ish. No SVG.
  Freedom re-encodes it to 128 px and strips metadata. On served schemes
  `icon` is a relative path; on `web3://` it is a `data:` URI.
- **Declare everything you may ever ask for.** A runtime request for a
  capability not in the manifest fails with `4100 not_in_manifest`. You may
  request a subset at any time, so declaring more than you ask for up front
  is fine; asking for more than you declared is not.
- **`releaseNote` is your message on an update.** Optional: `text` (plain, ≤
  500 characters and not blank, line breaks kept) and a `url` to the full
  notes. Freedom shows it on the update notice, in the row "Release notes",
  when the text differs from the last build the user approved, so change it
  with each release you want to explain, and leave it alone otherwise. It is
  shown as your words, never as Freedom's, links in it are not clickable, and
  it cannot change what the notice asks. Your `url` is offered beneath it as
  the link "More from the author". It is not shown when the signing key changes
  without the old key's endorsement (below): that warning carries Freedom's
  words only, so a `rotation` is also what keeps your note in front of your
  users.
- **Your URLs open only for some schemes.** `homepage`, `author.url`,
  `releaseNote.url` and a `source` URL open on the user's click when they are
  `https`, `bzz`, `ipfs`, `ipns`, `web3` or `rad` (`http` too while you develop
  on `localhost`). Any other is valid in the manifest and is shown as text.
- **`name` is display only.** The consent sheet and every page name your
  dapp by its key first, your name second. Pick a name that matches what
  users will see in the address bar.

### 2.2 On `web3://`

An onchain app cannot serve a sidecar file, so the manifest goes inline in
the `html()` document, as the first element of this form:

```html
<script type="application/freedom-manifest+json">
{ "schema": "freedom-manifest/2", "name": "…", "icon": "data:image/png;base64,…", … }
</script>
```

The cap is 32 KiB there, to fit the icon. On every other scheme the inline
form is ignored. `web3://` pages cannot `fetch()`; on those origins only,
`window.dapp.fetch({ url })` reads `bzz://`, `ipfs://`, `ipns://` and
`web3://` URLs through Freedom's own verified handlers and resolves a
`Response`. It is absent everywhere else, where `fetch()` already works.

### 2.3 Signing (do it from your first release)

Add `publicKey` (Ed25519, multibase `z…`) and `signature` (over the RFC 8785
canonical JSON of the manifest without `signature`). Freedom shows "signed" on
the sheet and, on every later build, tells the user the contents were changed
by their author. An unsigned dapp carries the warning "This dApp is not signed
by its author." on the sheet, on the details page and on every update notice.
If a name you own is ever lost or sold, the new owner's builds will fail that
check and users will be warned and asked to re-add from scratch.

**Sign before anyone adds your dapp.** Adding a signature later counts as
a signing change too: every user is asked to re-add, and the re-added dapp
starts **empty**, with no way to give it back the safe and private files
of the unsigned build (§8). An unsigned dapp can stay unsigned without
that cost, but then nothing tells your users a new build is yours.

**Rotating your key** is safe if the old key endorses the new one. Sign
the first build under the new key with `--rotate-from old.key`: the
manifest gains `rotation: { from, signature }`, Freedom shows an ordinary
update notice reading "signing key rotated", and every grant survives.
Keep the field until that build has reached your users (one hop: a user
who misses it and meets a second rotation sees the warning). Changing the
key without it, or dropping the signature, triggers the warning.
Do not compute this by hand. `tools/sign-manifest.js` in the specification
package signs a manifest file with an Ed25519 seed (or generates one), and
verifies a signed file:

```bash
node tools/sign-manifest.js --keygen --out dapp.key   # once; keep this file private
```

```bash
node tools/sign-manifest.js freedom-manifest.json --key dapp.key
```

```bash
node tools/sign-manifest.js freedom-manifest.json --key new.key --rotate-from dapp.key
```
```bash
node tools/sign-manifest.js freedom-manifest.json --verify
```

Ed25519 over RFC 8785 is the scheme of specVersion 1; a later version may
swap it, so keep the tool, not the maths, in your build.

### 2.4 Capabilities you can ask for

| id | tier | what it unlocks |
|---|---|---|
| `safe:store` | consent | your own key-value **safe**: JSON or bytes under keys you choose, 64 MB in all, 8 MB per value, 1 000 keys; locked whenever the user's identity is |
| `files:own` | consent | store, read, mark, rename and delete **your own** files (default 1 GB of an 8 GB pool; the user can raise either, to 8 GB and 32 GB; 512 MB per file). They are in the user's shared folder unless you mark them private |
| `files:read` | consent | read the files **other dapps shared**, listing them by file type (never all at once) |
| `swarm:publish`, `swarm:feeds`, `swarm:signing`, `swarm:messaging` | per-call | the shipped `window.swarm` tiers; each use prompts unless the user switched on Auto-approve for it |
| `radicle:node`, `radicle:signing` | per-call | the shipped `window.radicle` tiers |

**Consent** means the user is asked once, when they add your dapp, and never
again for that capability. **Per-call** means every use prompts unless the
user switched on **Auto-approve** for that capability, which they can do
on one of its prompts or on your dapp's details page and nowhere else:
the consent sheet has no such switch, so expect a prompt on first use.
`dapp_getCapabilities` reports it as `alwaysAllow`. The words of every
prompt are the browser's (the provider documents list them); what you
supply is the call's own values, so name files and feeds as you would
want a user to read them. The safe and files never prompt per call:
nothing leaves the device.

The wallet is not a capability. Call `eth_requestAccounts` as you would on
any site; the user sees the wallet's own prompt. Signatures and transactions
always go through the wallet's approvals.

### 2.5 Where your data goes

Three places, by what the data is:

- **The safe**, for what must stay secret: sign-in tokens, keys, settings,
  a profile, a save state. Small on purpose. Nobody but your dapp and the
  user reads it, Freedom Agent never does, and it is unreadable whenever
  the user's identity is locked.
- **A private file**, for bulk data that is only yours: drafts, caches,
  working copies. No other dapp and no Agent tool can see it. The mark is
  access control, not a lock: the user sees the file in `freedom://files`,
  and it stays readable to your dapp while the identity is locked. Do not
  put secrets there.
- **A shared file**, the default, for everything else: documents, media,
  anything another dapp might use. The consent sheet tells the user, in
  these words, under your `files:own` row: **"Files this dApp stores go in
  your shared folder, where dApps you allow can read them, unless the dApp
  marks them private."** And under any `files:read` row: **"Everything in
  your shared folder, including which dApp added each file, is visible to
  every dApp you allow to read it."** Treat a shared file as published.

Marking a shared file private later stops further reads; it does not
recall what another dapp already read.

## 3. API discovery

Nothing here needs a grant, and none of it prompts: these are the calls
a dapp makes first, to learn where it is and what it may do.

### 3.1 Is this a dapp page?

```js
if (!window.dapp) {
  // Not a dapp page (wrong scheme, iframe, worker, private window), or a
  // host without the spec. Degrade: your page still works as a plain site.
  showPlainSite();
}
```

`window.dapp` exists only in the **top frame** of a dapp-scheme page
(`bzz://`, `ipfs://`, `ipns://`, `web3://`, and `http://<label>.localhost`
while you develop). Iframes and workers get nothing: a same-origin iframe
posts to its parent, a worker posts bytes to the page. Two properties
are there at once, with no call: `window.dapp.specVersion` (`"1"`) and,
on Freedom, `window.dapp.isFreedomBrowser === true`. Test for
`window.dapp`, not for Freedom: another browser that implements this
specification sets `specVersion` and not `isFreedomBrowser`
([`SPEC.md` §7.1](SPEC.md#71-injection-and-detection)).

### 3.2 What this browser offers

```js
const { specVersion, host, providers } = await window.dapp.getProviders();
// providers: [{ id: 'files', version: '1', experimental: false,
//               methods: ['files_list', 'files_read', …],
//               limits: { fileBytes: 536870912 },
//               status: 'available' }, …]
const offers = (method) => providers.some((p) => p.methods.includes(method));
if (!offers('files_copy')) hideImport();
```

[`dapp_getProviders`](SPEC.md#dapp_getProviders) names every provider
this build of the browser has, the wire methods each answers and its
fixed limits. Go by `methods` to decide whether a call exists; a method
the host does not know rejects `4200`. `status` (`"available"` or
`"unavailable"`, with a `reason`) is there only once your dapp is added:
whether the user's node is running is theirs to tell. `host` is
`"freedom"` on Freedom.

### 3.3 What you hold, and asking for more

```js
const held = await window.dapp.getCapabilities();
// { enabled: true, capabilities: [{ id: 'files:own', tier: 'consent',
//                                    alwaysAllow: false, enabled: true }, …] }
```

[`dapp_getCapabilities`](SPEC.md#dapp_getCapabilities) is the grant as it
stands: empty before the dapp is added, one row per capability after.
`enabled: false` on a row means the user paused that capability; on the
whole answer, that they paused your dapp. Ask for what you need when you
need it, behind a button if you like:

```js
const grant = await window.dapp.requestCapabilities({
  capabilities: [
    { id: 'safe:store' },
    { id: 'files:own' },
    { id: 'files:read' },   // only if you read what other dapps shared
  ],
});
```

- On the first call the consent sheet opens in Freedom's dApps pane. Until
  the user answers, any capability-gated call rejects `4100 unauthorized`;
  nothing prompts on its own.
- On a later visit, if you ask for **exactly** what you hold, it resolves at
  once with no sheet. Ask for anything different, wider or narrower, and the
  whole sheet comes back. So check first:

```js
const held = await window.dapp.getCapabilities();
const missing = wanted.filter((w) => !held.capabilities.some((h) => h.id === w.id && h.enabled));
if (missing.length) await window.dapp.requestCapabilities({ capabilities: wanted });
```

- A decline is `4001` and is cached for the document: do not re-prompt in a
  loop; tell the user they can reopen the sheet from the **dApp** label in the
  address bar, or reload.
- [`dapp_relinquish`](SPEC.md#dapp_relinquish) gives back what you no
  longer need, the named capabilities or all of them.

### 3.4 The identity and the build

```js
const { exists, locked, sealed } = await window.dapp.getIdentityState();
const { version, pending } = await window.dapp.getManifest();
```

[`dapp_getIdentityState`](SPEC.md#dapp_getIdentityState) says, once you
are added, whether the user's identity is open: the safe is closed while
it is `locked`, and nothing of yours connects while it is `sealed`
(§4.10). [`dapp_getManifest`](SPEC.md#dapp_getManifest) is the build
Freedom has on record; `pending` names the notice that is waiting for
the user, if one is (`update`, `missing`, `invalid` or `key-change`, §8),
so a blocked dapp can say why.

### 3.5 Changes while you run

The user can change any of the above at any time from Freedom's own
pages. Listen, and render from the payload:

| Event | Payload | Fires when |
|---|---|---|
| [`capabilitiesChanged`](SPEC.md#event-capabilitiesChanged) | the new `getCapabilities()` answer | a grant, revoke, pause, resume or relinquish |
| [`providersChanged`](SPEC.md#event-providersChanged) | the new `getProviders()` answer | a provider became available or unavailable (added dapps only) |
| [`identityChanged`](SPEC.md#event-identityChanged) | `{ exists, locked, sealed }` | the identity was created, deleted, unlocked or locked (added dapps only) |
| [`updatePending`](SPEC.md#event-updatePending) | `{ fromVersion, toVersion }` | an update notice was raised for your dapp (§8) |
| [`updateApplied`](SPEC.md#event-updateApplied) | `{ version }` | the user approved the update |

```js
window.dapp.on('capabilitiesChanged', (grant) => render(grant));
window.dapp.on('providersChanged', ({ providers }) => renderProviders(providers));
window.dapp.on('identityChanged', ({ locked }) => { if (!locked) flushQueue(); });
```

`on`, `addListener` and `removeListener` are EIP-1193's. Events are a
convenience, not the only truth: a call that rejects `4100` tells you
the same thing.

### 3.6 The shipped globals

`window.swarm`, `window.radicle` and `window.ethereum` are on every web
page's top frame, dapp or not (never in a private window), and keep
their own discovery calls:

```js
const swarm = await window.swarm?.getCapabilities();     // { canPublish, reason, limits, … }
const radicle = await window.radicle?.getCapabilities(); // { canUseNode, reason, writes, … }
const hasWallet = typeof window.ethereum?.request === 'function';
```

Both `getCapabilities` calls are public and never prompt (§4.5, §4.6).
For a dapp with a manifest, what those two globals may do is granted on
the same consent sheet as everything else: declare the `swarm` and
`radicle` rows (§2.4) and ask for them with `requestCapabilities`.

### 3.7 Start-up in one piece

```js
async function start() {
  const dapp = window.dapp;
  if (!dapp) return showPlainSite();

  const [{ providers }, grant, manifest] = await Promise.all([
    dapp.getProviders(),
    dapp.getCapabilities(),
    dapp.getManifest().catch(() => null),   // 4100 no_manifest: no record and no valid manifest
  ]);

  if (!providers.some((p) => p.id === 'files')) return show('This browser has no Files.');
  if (manifest?.pending) return show(`Waiting for you in Freedom: ${manifest.pending}`);

  // The user switches each row on or off: need only what you cannot do without.
  const row = (id) => grant.capabilities.find((c) => c.id === id);
  const own = row('files:own');
  if (!own) return showAddButton();          // its click calls requestCapabilities
  if (!grant.enabled || !own.enabled) return show('Paused in Freedom.');

  await run({ safe: Boolean(row('safe:store')?.enabled) });
}

for (const event of ['capabilitiesChanged', 'providersChanged', 'identityChanged', 'updatePending', 'updateApplied']) {
  window.dapp?.on(event, start);
}
start();
```

The events can arrive close together, and a start that is still running
when the next one comes should not run twice at once:
[`examples/starter/app.js`](examples/starter/app.js) folds them into one
more pass (`refresh`). It also keeps text the user has typed and not
saved when the file changes elsewhere, keeps the text and says so when
the user deletes the file in Freedom, and disables a button while its
call is on its way, so that a second click cannot reject with `4409` or
`sheet_busy` and be read as something the user did.

## 4. API reference

Every call a dapp can make, by surface. Each wire method links to the
row that defines it: its params, what it returns, the capability it
needs, its limits and its timeout. This guide does not repeat those;
the "in practice" notes under each table are what the rows do not say.

| Surface | Global | Defined in | Capabilities |
|---|---|---|---|
| [Core](#42-core) | `window.dapp` | [`SPEC.md` §7.4](SPEC.md#74-core-methods), [§7.5](SPEC.md#75-events) | none: every core method is public |
| [Safe](#43-safe) | `window.dapp.safe` | [`providers/safe.md` §4](providers/safe.md#4-methods) | `safe:store` |
| [Files](#44-files) | `window.dapp.files` | [`providers/files.md` §4](providers/files.md#4-methods) | `files:own`, `files:read` |
| [Swarm](#45-swarm) | `window.swarm` | [`providers/swarm.md` §4](providers/swarm.md#4-methods), and upstream | `swarm:publish`, `swarm:feeds`, `swarm:signing`, `swarm:messaging` |
| [Radicle](#46-radicle) | `window.radicle` | [`providers/radicle.md` §4](providers/radicle.md#4-methods), and upstream | `radicle:node`, `radicle:signing` |
| [Ethereum](#47-ethereum) | `window.ethereum` | EIP-1193; not part of this specification | none: the wallet asks for itself |

### 4.1 How a call works

Every `window.dapp` method is reachable two ways
([`SPEC.md` §7.2](SPEC.md#72-request-and-sugar)):

```js
await window.dapp.request({ method: 'files_read', params: { name: 'a.txt' } });   // the wire
await window.dapp.files.read({ name: 'a.txt' });                                  // sugar
```

The wire name is `<provider>_<verb>` (`dapp_<verb>` for core); the sugar
is `window.dapp.<provider>.<verb>(params)`, or `window.dapp.<verb>(params)`
for core. Same method, same params. The sugar also converts bytes for
you ([§7.7](SPEC.md#77-binary-convention)): the Files sugar reads give
you a `Blob` and writes take a string, `Uint8Array`, `ArrayBuffer` or
`Blob`. The safe is different on two points: a string you store is a
JSON string, not bytes, and bytes come back as a `Uint8Array`.

Every call returns a promise. It resolves with the method's result or
rejects with `{ code, message, data?: { reason, … } }` (§4.9). Lists
page with `limit` and `cursor`
([§7.9](SPEC.md#79-pagination)); a read times out after 60 s and a large
write, or any call that waits on the user, after 300 s
([§7.11](SPEC.md#711-timeouts)).

### 4.2 Core

`window.dapp`. None of these needs a capability. The four discovery
calls (`getCapabilities`, `getProviders`, `getManifest`,
`getIdentityState`) answer always: before the dapp is added, while it is
paused, while a notice is waiting. `requestCapabilities` is the one the
dapp's state can refuse (a decline remembered for the page, no identity
yet, a signing-key warning unanswered: §3.3, §4.10, §8).

| Call | Wire method | What it does |
|---|---|---|
| `dapp.requestCapabilities({ capabilities })` | [`dapp_requestCapabilities`](SPEC.md#dapp_requestCapabilities) | Opens the consent sheet, or resolves at once when you ask for exactly what you hold; resolves with the grant (§3.3) |
| `dapp.getCapabilities()` | [`dapp_getCapabilities`](SPEC.md#dapp_getCapabilities) | The grant as it stands: each capability with its tier, `alwaysAllow` and `enabled` (§3.3) |
| `dapp.getProviders()` | [`dapp_getProviders`](SPEC.md#dapp_getProviders) | What this browser offers: providers, their methods and limits and, once added, whether each is available (§3.2) |
| `dapp.getManifest()` | [`dapp_getManifest`](SPEC.md#dapp_getManifest) | The build on record, and which notice is waiting for the user, if one is (§3.4, §8) |
| `dapp.getIdentityState()` | [`dapp_getIdentityState`](SPEC.md#dapp_getIdentityState) | `{ exists, locked, sealed }`: whether the user's identity is open (§3.4, §4.10) |
| `dapp.relinquish({ capabilities? })` | [`dapp_relinquish`](SPEC.md#dapp_relinquish) | Gives up the named grants, or all of them |
| `dapp.cancelJob({ jobId })` | [`dapp_cancelJob`](SPEC.md#dapp_cancelJob) | Cancels a job you started. No provider of this version starts one ([§7.10](SPEC.md#710-jobs)) |
| `dapp.fetch({ url })` | [`dapp_fetch`](SPEC.md#dapp_fetch) | On `web3://` pages only, where `fetch()` cannot: reads a `bzz://`, `ipfs://`, `ipns://` or `web3://` URL and resolves a `Response` (§2.2) |
| `dapp.request({ method, params })` | [§7.2](SPEC.md#72-request-and-sugar) | The one wire under every call above and below (§4.1) |
| `dapp.on(event, handler)`, `dapp.removeListener(event, handler)` | [§7.5](SPEC.md#75-events) | Events (§3.5, §4.8) |

### 4.3 Safe

`window.dapp.safe`: a small key-value store only your dapp can open,
locked whenever the user's identity is. Needs `safe:store`. Limits, the
events and every error are in [`providers/safe.md`](providers/safe.md)
([§5](providers/safe.md#5-events), [§7](providers/safe.md#7-errors),
[§8](providers/safe.md#8-storage-and-quota)).

| Call | Wire method | What it does |
|---|---|---|
| `safe.get({ key })` | [`safe_get`](providers/safe.md#safe_get) | The value with its facts (`kind`, `etag`, `size`, `mtime`), or `null` when the key is absent |
| `safe.set({ key, value, ifMatch?, ifNoneMatch? })` | [`safe_set`](providers/safe.md#safe_set) | Stores a JSON value or bytes; conditional on an etag, or create-only |
| `safe.delete({ key })` | [`safe_delete`](providers/safe.md#safe_delete) | Deletes a key; an absent key is not an error |
| `safe.keys({ prefix?, limit?, cursor? })` | [`safe_keys`](providers/safe.md#safe_keys) | Lists your keys with their facts, never their values |
| `safe.subscribe({ prefix? })` | [`safe_subscribe`](providers/safe.md#safe_subscribe) | Starts `safe:changed` events for matching keys |
| `safe.unsubscribe({ subscriptionId })` | [`safe_unsubscribe`](providers/safe.md#safe_unsubscribe) | Stops them |
| `safe.getQuota()` | [`safe_getQuota`](providers/safe.md#safe_getQuota) | Used, free and the fixed limits. Public: needs no grant |

**The safe in practice**

```js
const safe = window.dapp.safe;

await safe.set({ key: 'settings', value: { theme: 'dark', lang: 'en' } });   // any JSON value
await safe.set({ key: 'saves/slot1', value: sramBytes });                     // or bytes
const item = await safe.get({ key: 'settings' });        // { value, kind, etag, size, mtime } or null
const settings = item?.kind === 'json' ? item.value : { theme: 'light' };

// Optimistic concurrency with the etag
if (item) await safe.set({ key: 'settings', value: next(settings), ifMatch: item.etag });   // 4409 conflict if changed

// Group with prefixes; listing returns keys and sizes, never values
const { items } = await safe.keys({ prefix: 'saves/' });
await safe.delete({ key: 'saves/slot1' });
```

Things to know:

- A key is 1–128 characters from letters, digits and `. _ : / -`. The
  store is flat; `/` is just a character you can group by.
- 64 MB in all, 8 MB per value, 1 000 keys, fixed. Over them is `4300`
  with `value_too_large`, `too_many_keys` or `safe_quota`.
- **Every safe call needs the identity unlocked** (§4.10). Keep
  what you need for rendering in memory after you read it.
- The user can see your keys and their sizes on your details page, delete
  them and export them. They cannot read values there; do not rely on
  that as secrecy from the user, who can export.
- A value is what `JSON.stringify` makes of it: `undefined` members and
  functions vanish, a `Date` becomes a string, and something it cannot
  serialise is `-32602 invalid_value`. Bytes go in as a `Uint8Array`,
  `ArrayBuffer` or `Blob`.
- On a tab Freedom Agent is driving, the user is warned before your first
  safe read, because the Agent can see what you then display; if they
  reject it you get `4100 agent_custody` until the page reloads or the
  Agent lets go of the tab. Every write there is put to the user too, and
  a user can switch Freedom Agent control off for your dapp altogether,
  which answers all of these `4100 agent_custody` at once. Show a plain
  "not available while Freedom Agent is in control" state.

### 4.4 Files

`window.dapp.files`: the user's files, each `{ author, name }` with a
mark, `shared` or `private`. `files:own` is your own files; `files:read`
is what other dapps shared. Names, types, quotas, the event and every
error are in [`providers/files.md`](providers/files.md)
([§5](providers/files.md#5-events), [§7](providers/files.md#7-errors),
[§8](providers/files.md#8-storage-and-quota)).

| Call | Wire method | Needs | What it does |
|---|---|---|---|
| `files.list({ author: 'self' })`, `files.list({ types })` | [`files_list`](providers/files.md#files_list) | `files:own` for your own; `files:read` otherwise | Lists your own files whole, or shared files by type |
| `files.read({ name, author? })`, `files.readText(…)` | [`files_read`](providers/files.md#files_read) | your own file: `files:own`, or `files:read` when it is shared; another author's: `files:read` | The bytes as a `Blob`, or decoded as UTF-8 text |
| `files.stat({ name, author? })` | [`files_stat`](providers/files.md#files_stat) | as `read` | The file's facts: size, type, CID, mark, publications |
| `files.readJson({ name, author? })` | [`files_readJson`](providers/files.md#files_readJson) | as `read` | `{ value, cid }`: the file parsed as JSON |
| `files.write({ name, data, type, visibility?, ifMatch?, ifNoneMatch? })` | [`files_write`](providers/files.md#files_write) | `files:own` | Creates or overwrites your file; shared unless you say `private` |
| `files.writeJson({ name, value, … })` | [`files_writeJson`](providers/files.md#files_writeJson) | `files:own` | The same for a JSON value |
| `files.delete({ name })` | [`files_delete`](providers/files.md#files_delete) | `files:own` | Deletes your file |
| `files.rename({ from, to })` | [`files_rename`](providers/files.md#files_rename) | `files:own` | Renames your file; the CID and the mark stay |
| `files.copy({ from, to, visibility?, ifNoneMatch? })` | [`files_copy`](providers/files.md#files_copy) | `files:own`, and `files:read` for another author's | Copies a file you may read into your own, without the bytes entering the page |
| `files.setVisibility({ name, visibility })` | [`files_setVisibility`](providers/files.md#files_setVisibility) | `files:own` | Marks your file `shared` or `private` |
| `files.setPublication({ name, provider, ref })` | [`files_setPublication`](providers/files.md#files_setPublication) | `files:own` | Records where you published your file (§4.5) |
| `files.subscribe({ author: 'self' })`, `files.subscribe({ types })` | [`files_subscribe`](providers/files.md#files_subscribe) | as `list` | Starts `files:changed` events for matching files |
| `files.unsubscribe({ subscriptionId })` | [`files_unsubscribe`](providers/files.md#files_unsubscribe) | either | Stops them |
| `files.getQuota()` | [`files_getQuota`](providers/files.md#files_getQuota) | none: public | Used, your allowance, free, and the per-file limit |

**Files in practice**

```js
const files = window.dapp.files;

const { author: me } = await files.write({ name: 'notes.md', data: text, type: 'text/markdown' });   // shared by default; `me` is your dapp key
await files.write({ name: 'draft.md', data: text, type: 'text/markdown', visibility: 'private' });
const blob = await files.read({ name: 'cover.png' });   // your own file: Blob, type image/png
img.src = URL.createObjectURL(blob);

// Optimistic concurrency with the CID as etag
const { value, cid } = await files.readJson({ name: 'doc.json' });
await files.writeJson({ name: 'doc.json', value: next(value), ifMatch: cid }); // 4409 conflict if changed

// Publish a draft to other dapps, or withdraw it
await files.setVisibility({ name: 'draft.md', visibility: 'shared' });

// Shared files by type (needs files:read): everyone's, your own shared ones included
const { items } = await files.list({ types: ['image/*'] });
const theirs = items.find((f) => f.author !== me);        // me: the author on any file you wrote
if (theirs) await files.copy({ from: { author: theirs.author, name: theirs.name }, to: { name: 'imported.png' } });

// Stay in sync across tabs and with the user's own edits in freedom://files
await files.subscribe({ author: 'self' });
// Fires for every tab's changes, this one's included: compare the cid before reloading.
window.dapp.on('files:changed', (e) => { if (e.name === 'notes.md' && e.cid !== current.cid) reload(); });
```

**Other dapps' files are read by type.** `files:read` covers every shared
file, whoever added it, and the consent row says so. What bounds you is the
query: a `list` or `subscribe` beyond your own files must name the MIME
types you want, exact (`image/png`) or one family at a time (`image/*`);
asking for nothing, or for `*/*`, is `-32602 types_required`. Only the
user's own `freedom://files` lists everything. Your **own** files are the
exception: `files.list({ author: 'self' })` lists them whole, both marks.
Add `author` to narrow a type query to one dapp's files, and `prefix` or
`suffix` to narrow by name. Give your own file kinds a specific type
(`application/vnd.myapp.state+json`) so they list in one call; reach for
`suffix: '.state'` under a broad type only for files whose writer did not.
A shared file you already know by `{ author, name }` reads directly,
whatever its type; another dapp's private file is simply `not_found`.

Things to know:

- The pool is **flat** and a name may not contain `/`. Encode hierarchy in
  names some other way (`photos.2026.01.jpg`, `photos--2026--01.jpg`).
  Names are exact and case-sensitive. Your names never collide with
  another dapp's: a file is `{ author, name }`.
- **A new file is shared unless you say `visibility: 'private'`.** An
  overwrite keeps the file's mark. A copy of your own file keeps its
  source's mark; a copy of another dapp's shared file is shared unless
  you say otherwise. Copies never carry publication records.
- **On a tab Freedom Agent is driving, nothing you write is silent.**
  Every write, to files or the safe, is shown to the user first and fails
  with `4100 agent_custody` if they decline. Show it as a state; do not
  retry in a loop. Decide per file; when in doubt for
  something only your dapp uses, mark it private.
- Declare a real `type`. Freedom sniffs images, audio, video, PDF, archives
  and fonts and rejects a declaration that contradicts the bytes.
- Every file has a CIDv1 of its bytes, the same CID `ipfs add` would give.
  Use it as an etag and as a stable id you can hand to other dapps.
- **Quotas are the user's**, never a manifest's. Your allowance covers all
  your files, both marks. A write that needs more room than your allowance
  asks the user for you, in the dApps pane, while your call waits (up to 300
  s): you get the normal result if they raise it, or `4300 dapp_quota` if they
  decline, as if nothing had been asked. Wrap writes in try/catch and treat
  `4300` as "no room"; never retry it in a loop, a decline is remembered until
  reload. The prompt needs a recent user gesture, so save on the user's
  action, not on a timer. `files.getQuota()` tells you where you stand.
- **Rate limits** are per dapp key, so every open tab of your dapp shares
  one budget: 600 Files calls and 512 MB read per minute, and 600 safe
  calls. Over it is `-32005` with `retryAfterMs`; wait that long, do not
  retry in a loop. Save state once per change, not per keystroke; one
  `files.list` with a `prefix` beats a `stat` per file; read a file once
  and keep it in memory.
- To get a file in from the user's disk, use `<input type="file">` and
  `files.write`; to get one out, offer a download. There are no import or
  export methods.

### 4.5 Swarm

`window.swarm`, as Freedom ships it. Its params, returns and errors are
upstream's, and this specification was written against them at v0.8.8:
[`docs/swarm-provider-api.md`](https://github.com/solardev-xyz/freedom-browser/blob/v0.8.8/docs/swarm-provider-api.md#methods).
What this specification adds is in
[`providers/swarm.md`](providers/swarm.md): the capability each method
needs, when it prompts, and what Freedom shows the user. Every method is
`window.swarm.request({ method, params })` or, without the `swarm_`
prefix, `window.swarm.<verb>(params)`; there is no `window.dapp` sugar.

| Wire method | Needs | What it does |
|---|---|---|
| [`swarm_getCapabilities`](providers/swarm.md#swarm_getCapabilities) | nothing | What the node can do now: `canPublish`, why not, the limits (§3.6) |
| [`swarm_requestAccess`](providers/swarm.md#swarm_requestAccess) | nothing | Connects. Once the Swarm rows of your manifest are granted it resolves with no prompt; while they are not held it opens the consent sheet again, so make `requestCapabilities` your first call. Rejects `4100 not_in_manifest` when your manifest has no Swarm row |
| [`swarm_readChunk`](providers/swarm.md#swarm_readChunk), [`swarm_readData`](providers/swarm.md#swarm_readData), [`swarm_readSingleOwnerChunk`](providers/swarm.md#swarm_readSingleOwnerChunk), [`swarm_readFeedEntry`](providers/swarm.md#swarm_readFeedEntry), [`swarm_listFeeds`](providers/swarm.md#swarm_listFeeds) | nothing | Reads from the network, and your own feeds listed; never prompt |
| [`swarm_publishData`](providers/swarm.md#swarm_publishData), [`swarm_publishFiles`](providers/swarm.md#swarm_publishFiles), [`swarm_publishChunk`](providers/swarm.md#swarm_publishChunk) | `swarm:publish` | Publishes bytes, a bundle of files, or one chunk; prompts per call unless Auto-approve is on |
| [`swarm_getUploadStatus`](providers/swarm.md#swarm_getUploadStatus) | connected | The progress of a `publishFiles` upload, by its `tagUid` |
| [`swarm_createFeed`](providers/swarm.md#swarm_createFeed), [`swarm_updateFeed`](providers/swarm.md#swarm_updateFeed), [`swarm_writeFeedEntry`](providers/swarm.md#swarm_writeFeedEntry) | `swarm:feeds` | Creates a feed, points it at a reference, writes an entry |
| [`swarm_getSigningIdentity`](providers/swarm.md#swarm_getSigningIdentity), [`swarm_writeSingleOwnerChunk`](providers/swarm.md#swarm_writeSingleOwnerChunk) | `swarm:signing` | The address your dapp signs as, and a chunk signed with it |
| [`swarm_getMessagingIdentity`](providers/swarm.md#swarm_getMessagingIdentity), [`swarm_subscribe`](providers/swarm.md#swarm_subscribe) | `swarm:messaging` | Where to send you a PSS message, and a subscription to PSS or GSOC messages |
| [`swarm_sendPss`](providers/swarm.md#swarm_sendPss), [`swarm_sendGsoc`](providers/swarm.md#swarm_sendGsoc) | `swarm:messaging` | Sends a message; prompts per send unless Auto-approve is on |
| [`swarm_unsubscribe`](providers/swarm.md#swarm_unsubscribe) | connected | Ends a subscription |

Its events (`connect`, `disconnect`, `message`) and its error reasons are
upstream's too; [`providers/swarm.md` §5](providers/swarm.md#5-events)
and [§7](providers/swarm.md#7-errors) say what a dapp with a manifest
sees.

**Publishing one of your files**

Read a file, pass the bytes:

```js
const blob = await files.read({ name: 'page.html' });
const { reference } = await window.swarm.publishData({ data: await blob.arrayBuffer(), contentType: 'text/html' });
```

Freedom notices that those bytes were one of your files and records the
reference on it as `publications.swarm`, verified; `files:changed` fires
with `kind: 'published'` and the record as `publication`. For a multi-file
`publishFiles` bundle, record the root reference yourself with
`files.setPublication({ name, provider: 'swarm', ref })`; the user sees it
among the file's facts as dApp-reported. A record says a publication was
made, not that the bytes are still there: the Location column of
`freedom://files` shows only what the user's own node holds now, and never
goes by a record. A future provider that publishes (IPFS, say) gets its own
key beside `swarm`; your code never has to change for it.

### 4.6 Radicle

`window.radicle`, as Freedom ships it. Params, returns and errors are
upstream's, at v0.8.8:
[`docs/radicle-provider-api.md`](https://github.com/solardev-xyz/freedom-browser/blob/v0.8.8/docs/radicle-provider-api.md#methods).
[`providers/radicle.md`](providers/radicle.md) adds the capability each
method needs and when it prompts. Every method is
`window.radicle.request({ method, params })` or
`window.radicle.<verb>(params)`; there is no `window.dapp` sugar.
Reading a repository is not here: any page fetches `rad:<rid>/…`.

| Wire method | Needs | What it does |
|---|---|---|
| [`radicle_getCapabilities`](providers/radicle.md#radicle_getCapabilities) | nothing | Whether the node can be used now, and why not (§3.6) |
| [`radicle_requestAccess`](providers/radicle.md#radicle_requestAccess) | nothing | Connects. Once the Radicle rows of your manifest are granted it resolves with no prompt; while they are not held it opens the consent sheet again, so make `requestCapabilities` your first call. Rejects `4100 not_in_manifest` when your manifest has no Radicle row |
| [`radicle_disconnect`](providers/radicle.md#radicle_disconnect) | connected | Gives up every Radicle permission you hold |
| [`radicle_getNodeStatus`](providers/radicle.md#radicle_getNodeStatus), [`radicle_listSeededRepos`](providers/radicle.md#radicle_listSeededRepos), [`radicle_getSeedStatus`](providers/radicle.md#radicle_getSeedStatus) | connected | The node's state, the repositories it seeds, and how far one has replicated |
| [`radicle_seed`](providers/radicle.md#radicle_seed), [`radicle_unseed`](providers/radicle.md#radicle_unseed) | `radicle:node` | Starts or stops seeding a repository; prompts per repository unless Auto-approve is on, and unseeding a repository you did not seed always asks |
| [`radicle_sync`](providers/radicle.md#radicle_sync) | `radicle:node` | Fetches a seeded repository now; never prompts |
| [`radicle_getIdentity`](providers/radicle.md#radicle_getIdentity) | `radicle:signing` | The user's Radicle identity: `{ did, nid, alias }` |
| [`radicle_createIssue`](providers/radicle.md#radicle_createIssue), [`radicle_commentIssue`](providers/radicle.md#radicle_commentIssue), [`radicle_editIssueState`](providers/radicle.md#radicle_editIssueState), [`radicle_commentPatch`](providers/radicle.md#radicle_commentPatch) | `radicle:signing` | Writes signed as the user and announced to the network, which cannot be taken back; prompts per write unless Auto-approve is on |

Its events (`connect`, `disconnect`, `seedStatus`) are upstream's;
[`providers/radicle.md` §5](providers/radicle.md#5-events) and
[§7](providers/radicle.md#7-errors) say what a dapp with a manifest sees.

### 4.7 Ethereum

`window.ethereum` is Freedom's wallet, an
[EIP-1193](https://eips.ethereum.org/EIPS/eip-1193) provider as on any
site. It is beside this specification, not in it
([`SPEC.md` §6.14](SPEC.md#614-rows-for-the-shipped-providers-and-the-wallet)):
the wallet is not a capability, a manifest has no row for it, and the
consent sheet never mentions it.

```js
const [account] = await window.ethereum.request({ method: 'eth_requestAccounts' });
```

The user sees the wallet's own connect prompt, and every signature and
transaction goes through the wallet's own approvals. Pausing or removing
your dapp disconnects the wallet from it; ask again with
`eth_requestAccounts`.

### 4.8 Events

Core events are in §3.5. A provider's events are named
`<provider>:<event>` and arrive on `window.dapp` once you subscribe:

| Event | Payload | Subscribe with | Defined in |
|---|---|---|---|
| `safe:changed` | `{ key, change: 'set' or 'deleted', etag? }` | `safe.subscribe` | [`providers/safe.md` §5](providers/safe.md#event-safe-changed) |
| `files:changed` | `{ author, name, kind, cid, visibility, from?, publication? }` | `files.subscribe` | [`providers/files.md` §5](providers/files.md#event-files-changed) |
| `job:progress`, `job:done`, `job:failed` | `{ jobId, provider, … }` | nothing: no provider of this version starts a job | [`SPEC.md` §7.5](SPEC.md#event-job-progress) |

A subscription ends with the document. Events fire for every tab's
changes, your own included, and for what the user does in Freedom's own
pages. None is delivered, and none is replayed afterwards, while a
notice is waiting for the user, while your build has no valid manifest,
while your dapp or the capability is paused, or while the identity is
sealed (for `safe:changed`, locked too): read again on
`capabilitiesChanged`, `identityChanged` and `updateApplied`.

### 4.9 Errors

Every rejection is `{ code, message, data?: { reason, … } }`. The codes are
the EIP-1193 ones plus three:

| code | meaning | typical `data.reason` |
|---|---|---|
| `4001` | user rejected | `user_rejected`, `cooldown`, `sheet_busy`, `navigated` |
| `4100` | not authorized | `unauthorized`, `disabled` (paused), `locked`, `no_identity`, `update_pending`, `no_manifest`, `not_in_manifest`, `agent_custody` |
| `4200` | unknown method | |
| `4300` | quota | files: `file_too_large`, `dapp_quota`, `pool_quota` (your own limit comes before the pool's, so free your files first); safe: `value_too_large`, `too_many_keys`, `safe_quota` |
| `4409` | conflict | `conflict`, `exists` |
| `4900` | provider unavailable | node down, store unavailable |
| `-32602` | invalid params | `invalid_name`, `invalid_key`, `type_mismatch`, `types_required`, `not_found`, `invalid_json`, … |
| `-32005` | rate limited | `retryAfterMs` |
| `-32603` | internal | `timeout`, `disk_full`, `io_error` |

Freedom never tells a dapp whether something it cannot see exists:
`not_found` and an empty list are the only answers about what is absent.

The full table is [`SPEC.md` §7.13](SPEC.md#713-errors); each provider's
reasons are in its §7 ([Safe](providers/safe.md#7-errors),
[Files](providers/files.md#7-errors), [Swarm](providers/swarm.md#7-errors),
[Radicle](providers/radicle.md#7-errors)). A `data.reason` belongs to the
provider that raised it, so read it against the method you called.

### 4.10 The identity vault and the lock

Freedom keeps dapp data under the user's **identity**: the safe and the
files are encrypted with keys derived from their recovery phrase, which is
also what makes them survive a reinstall. Three consequences for you:

- A user who has not yet created an identity cannot add your dapp. Your
  first `requestCapabilities` opens Freedom's identity setup for them and
  then the consent sheet; if they back out you get `4100 no_identity`.
  Nothing for you to do but show a plain message and try again later.
- After a browser launch the identity is **sealed** and your dapp is not
  connected until the user unlocks it once. Your first call beyond the
  public tier, on `window.dapp`, `window.swarm` or `window.radicle`
  (usually `requestCapabilities`), shows the unlock prompt in the tab the
  user is looking at and completes after it; once you are added,
  `getIdentityState().sealed` tells you without prompting. One unlock
  lasts the session.
- After a while idle (Freedom's own setting) the identity **locks**, and
  with it your **safe**. Your files stay readable, private ones included.
  A safe call from the tab the user is looking at shows the unlock prompt
  and then completes; from a background tab it waits for an unlock from
  anywhere and fails with `4100 locked` only if none comes within the
  timeout. A dismissed prompt is remembered for the page, so a retry loop
  gets `locked` at once instead of nagging. Listen for `identityChanged`
  to pause background writes and refresh after unlock, and keep safe
  writes small and resumable:

```js
window.dapp.on('identityChanged', ({ locked }) => { if (!locked) flushQueue(); });
const { exists, locked, sealed } = await window.dapp.getIdentityState();
```

Your own calls never keep the identity open; only the user's acts do.

## 5. TypeScript integration

[`types/dapp.d.ts`](types/dapp.d.ts) declares all of `window.dapp`: every
method's params and result, the events, the error codes and reasons, and
the manifest. There is no package to install. Copy the file into your
project, at a release of the specification you build against, and point
the compiler at it.

**In TypeScript**, list it in `tsconfig.json` (the `dom` library is
needed, since the file extends `Window`):

```json
{
  "compilerOptions": { "strict": true, "lib": ["es2022", "dom"] },
  "include": ["src", "types/dapp.d.ts"]
}
```

or name it at the top of one source file:

```ts
/// <reference path="../types/dapp.d.ts" />
```

**In plain JavaScript**, the same line plus `// @ts-check` gives you the
same checking in an editor, or from `tsc --allowJs --checkJs --noEmit`.
[`examples/starter/app.js`](examples/starter/app.js) is written this way.
Its reference line points at this package's own `types/dapp.d.ts`: when
you copy the folder, copy that file too and change the path.

```js
// @ts-check
/// <reference path="./types/dapp.d.ts" />

/** @type {FreedomDapp.CapabilityRequest[]} */
const wanted = [{ id: 'safe:store' }, { id: 'files:own' }];
```

What the types give you:

```ts
const dapp = window.dapp;                 // FreedomDapp.Dapp | undefined
if (dapp) {
  // Sugar and the wire are both typed, by method name.
  const entry = await dapp.files.write({ name: 'a.txt', data: 'hi', type: 'text/plain' });
  const list = await dapp.request({ method: 'files_list', params: { author: 'self' } });
  const first: FreedomDapp.FileEntry | undefined = list.items[0];

  // A listing beyond your own files must name types: this does not compile.
  // await dapp.files.list({});

  // Events carry their payload's type.
  dapp.on('files:changed', (e) => console.log(e.kind, e.name));

  // A rejection is a FreedomDapp.ProviderError.
  try {
    await dapp.safe.set({ key: 'k', value: { n: 1 } });
  } catch (err) {
    const e = err as FreedomDapp.ProviderError;
    if (e.code === 4300 && e.data?.reason === 'safe_quota') showFull();
  }
}
```

Everything is in the global namespace `FreedomDapp`
(`FreedomDapp.Grant`, `FreedomDapp.FileEntry`, `FreedomDapp.Manifest`,
`FreedomDapp.Methods`, …). `window.swarm`, `window.radicle` and
`window.ethereum` are not declared there: they ship as before, with
upstream's shapes (§4.5 to §4.7), so declare what you use of them
yourself.

## 6. Runnable examples

All under [`examples/`](examples/), plain HTML and JavaScript with
relative paths, each its own dapp when served by `examples/serve.js`
(§1.3, §7.1):

| Folder | Open | What it is |
|---|---|---|
| [`starter/`](examples/starter/) | `http://starter.localhost:8767/` | The one to copy: a minimal complete dapp. Detects the host, shows every state (not a dapp page, not added, paused, an update waiting, locked, ready), asks from a click, keeps a note in a private file with conditional writes, keeps a setting in the safe, follows changes from other tabs, and turns every error into a line for the user |
| [`safe/`](examples/safe/) | `http://safe.localhost:8767/` | Every `safe_*` method, with the limits and the errors |
| [`files/`](examples/files/) | `http://files.localhost:8767/` | Every `files_*` method: both marks, type-named queries, conditional writes, events |
| [`swarm/`](examples/swarm/) | `http://swarm.localhost:8767/` | The four Swarm rows on the consent sheet, publish, feeds, and the publication record on a file. Needs a running Bee node with a usable postage batch |
| [`radicle/`](examples/radicle/) | `http://radicle.localhost:8767/` | The two Radicle rows, seeding and the unseed rules. Needs the Radicle integration enabled |

The last four are conformance fixtures: each runs its provider's
checklist against the browser and prints a table, so they are also the
fullest record of what each method does when it is called
([`examples/README.md`](examples/README.md)).

## 7. Testing and conformance

### 7.1 Developing locally

Turn on the **developer setting**, under **Developer settings** at the
bottom of Freedom's dApps pane (sidebar). Then serve your build at
`http://<label>.localhost[:port]`, for example
`http://notebook.localhost:8767/`. Freedom treats it as a dapp with the key
`dev:notebook:8767` (the port is part of the key: any local server can
answer for any `*.localhost` name, so a server on another port is another
dapp), with its own safe and files of its own in a separate development
pool, walled off from production. There is no build check; instead Freedom
watches the manifest itself and shows the update notice when it changes,
so edits to your capabilities reach the sheet. Everything else behaves as
in production: the manifest, the sheet, prompts, limits. If you serve
several dapps at once, give each its own label: `examples/serve.js` does
that for one folder per label. Bare `localhost`,
IP addresses and `https` are refused. Dev dapps carry a **DEV** tag on
every page and can be wiped in one action.

### 7.2 Checking your project

[`tools/check-dapp.js`](tools/check-dapp.js) reads a folder as Freedom
would read the site and says what is wrong with it before a user sees
it. It needs Node 18 or later and nothing else:

```bash
node tools/check-dapp.js path/to/your/site
```

It fails (exit code 1) on what Freedom would refuse, or would not show
as you meant:

- no `freedom-manifest.json` at the root, one that is not JSON, or one
  over 8 KiB;
- anything the manifest's schema refuses: a missing or unknown field, a
  `why` that is too long, a capability a provider does not have;
- an icon that is missing, not PNG, JPEG or WebP, over 16 KiB, or not
  8 to 512 px on each side (Freedom shows a monogram of your name in
  its place);
- a signature that does not verify, or a `rotation` that does not;
- a capability your code asks for and your manifest does not declare
  (asking rejects `4100 not_in_manifest`), or a method it calls whose
  capability the manifest does not declare (it can never be granted, so
  the call rejects `4100`).

And it warns about what is allowed and probably not meant: an unsigned
manifest, a provider this specification does not know, a declared
capability your code never uses, a URL Freedom will show but not open,
no `index.html`. The code check reads your `.js` files and the scripts
in your `.html` files for capability ids in quotes, `method: '…'` wire
names, and the
sugar on `window.dapp`, on `window.swarm` and `window.radicle`, and on
the names your code gives them (`const files = dapp.files`). A call on
anything else named `files` or `safe` is not counted, and neither is a
name you build at run time: it errs towards seeing less, so treat it as
a net, not a proof.

To check the manifest alone:

```bash
node tools/check-dapp.js --manifest path/to/freedom-manifest.json
```

Any JSON Schema validator will do the same with
[`schemas/freedom-manifest-2.schema.json`](schemas/freedom-manifest-2.schema.json),
given the four schemas under `schemas/providers/` that it refers to;
`"$schema"` in the served file points an editor at it (§2.1).

### 7.3 Conformance in the browser

The specification sets its rules for the host; it defines no
conformance class for a dapp. What a dapp can be is well behaved under
those rules. Each provider document ends with the host's checklist
([Safe §11](providers/safe.md#11-security-considerations-and-conformance-checklist),
[Files §11](providers/files.md#11-security-considerations-and-conformance-checklist),
[Swarm §11](providers/swarm.md#11-security-considerations-and-conformance-checklist),
[Radicle §11](providers/radicle.md#11-security-considerations-and-conformance-checklist)),
and the fixtures of §6 run them against the browser. For your own dapp,
walk these by hand in the development realm:

1. Open it in another browser, and in a private window: it works as a
   plain site.
2. Open it in Freedom and do not add it: the first screen makes sense.
3. Decline the consent sheet: one message, no second prompt.
4. Add it, then pause it on its details page: it shows a state, not an
   error. Resume it.
5. Revoke one capability: the rest of the dapp carries on.
6. Let the identity lock (Freedom's idle lock, or lock it yourself in
   Freedom): files still load, the safe waits, and unlocking brings it
   back.
7. Change the manifest and reload: the update notice appears and your
   dapp says an update is waiting.
8. Delete one of your files in `freedom://files`: your dapp notices.

### 7.4 Checklist before you publish

- [ ] `freedom-manifest.json` at the root, validates against the schema, ≤ 8 KiB
- [ ] every capability you will ever request is declared, each with a `why` written for the user
- [ ] `version` bumped
- [ ] icon is PNG/JPEG/WebP, ≤ 16 KiB, 8–512 px
- [ ] the page works with `window.dapp` undefined and before any grant
- [ ] `getCapabilities` is checked before `requestCapabilities`
- [ ] `4001` is not retried in a loop; `4100 update_pending` and `disabled` are shown as states, not errors
- [ ] secrets are in the safe, not in files; files only your dapp needs are marked private
- [ ] signed, and the key is stored somewhere you will still have it next release
- [ ] `node tools/check-dapp.js` on the folder you deploy reports no failure

## 8. Deployment and updates

**Deploy** to a raw address or a name. For `bzz://` and `ipfs://`, the
manifest is fetched once per build; for a name, Freedom resolves the root
reference on every load and fetches the manifest only when it changed.

**On the first visit** the user sees a yellow **dApp** label in the address bar
(just **d** where the bar is narrow). Nothing prompts until you call
`requestCapabilities` or they click the label and press Add; it turns purple
once your dapp is connected. Design your first screen to make sense before any
grant.

**When you ship a new build** under a name, Freedom notices the root reference
changed and shows an **update notice** before the new build may use anything:
old and new `version`, your `releaseNote` when its text is new, any new
capabilities (unticked; the user ticks them), and whether the signing key is
the same. Until the user approves, every call
beyond the public tier (discovery, `getCapabilities`, `getManifest`,
`safe.getQuota`, `files.getQuota`) rejects `4100 update_pending`. Handle it:
show "update waiting for approval" rather than an error. `updatePending` and
`updateApplied` events tell you when, and `getManifest().pending` says which
notice is waiting (`update`, `missing`, `invalid` or `key-change`). After a
`key-change` your grants are gone until the user re-adds you: gated calls
reject `unauthorized` and `requestCapabilities` rejects `update_pending`, so
read `pending` before asking again.

Rules of the update:

- Bump `version` on every build. It is what the user sees.
- A capability you remove loses its grant when the user approves. A
  capability you add is granted only if they tick it. Changing `why`, the
  name, the description or the icon needs no re-consent.
- A build with a missing or invalid manifest blocks everything beyond the
  public tier until a valid one is back. Lint before deploying.
- Changing the signing key without a rotation, going from signed to
  unsigned, or adding a first signature to an unsigned dapp withdraws
  every grant and asks the user to re-add from
  scratch, and the re-added dapp starts **empty**: the previous build's
  safe and private files are never handed over (the user keeps them, to
  export or delete), and its shared files become the user's. Rotate
  properly (§2.3) and keep your key safe; there is no way back.

**What the user can do at any time** from `freedom://dapps` and your
details page: pause a capability or the whole dapp (`4100 disabled`),
revoke, see every file you stored (private ones too) and the keys in your
safe, delete or export any of it, see every publish and feed, and remove
your dapp. They can also read a log of everything your dapp did, on your
details page and in the dApps pane: every write, everything you sent,
every call they refused or that failed, and your reads of other dapps'
shared files (counted by type, never your own data). Removal deletes your
safe and your private files (after offering an export) and asks whether to
remove your shared files too. Design for data the user controls: never
assume a file or a key is still there.
