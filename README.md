# FreedomBrowserDappSpec

The specification for **dapps in Freedom Browser**: static sites served over
`bzz://`, `ipfs://`, `ipns://` or `web3://` that declare themselves with a
manifest, get a safe and a place for files, private or shared, and use the
user's own
Swarm and Radicle nodes with consent. specVersion `1`, draft 1 (2026-11-19),
written against upstream Freedom v0.8.8.

| File | What it is |
|---|---|
| [`SPEC.md`](SPEC.md) | the **core**: identity, manifest, updates, capabilities and grants, `window.dapp`, conventions, surfaces, security rules, the provider model |
| [`providers/TEMPLATE.md`](providers/TEMPLATE.md) | the fixed eleven-section template every provider document follows |
| [`providers/safe.md`](providers/safe.md) | the Safe provider: a per-dapp key-value store locked with the user's identity, seven methods |
| [`providers/files.md`](providers/files.md) | the Files provider: one pool of files, each marked shared or private, fourteen methods, the Freedom Agent controls, `freedom://files` |
| [`providers/swarm.md`](providers/swarm.md) | `window.swarm` as shipped, plus its integration points |
| [`providers/radicle.md`](providers/radicle.md) | `window.radicle` as shipped, plus its integration points and seed records |
| [`providers/icons/`](providers/icons/) | the icons hosts must use for Swarm and Radicle (`SPEC.md` §12.2). They are those projects' own marks and are not covered by this repository's CC0 dedication |
| [`schemas/`](schemas/) | `freedom-manifest-2.schema.json`, composed from one schema per provider, and `manifest-cases.json`, the manifests it must accept and must reject, for any validator to be run on |
| [`registry.json`](registry.json) | every capability: id, tier, scope, methods, and the words shown for it; every prompt a call can raise, with its wording |
| [`types/dapp.d.ts`](types/dapp.d.ts) | page-facing TypeScript types for `window.dapp` |
| [`surfaces/`](surfaces/README.md) | what is on each surface: one description per surface and `strings.json`, every string the dApps surfaces show |
| [`mocks/`](mocks/NOTICE.md) | the reference implementation's pages and pictures of every surface in every state, for reference. Not covered by this repository's CC0 dedication: see its notice |
| [`examples/`](examples/README.md) | `starter/`, a minimal complete dapp to copy, and one runnable conformance fixture per provider, with `serve.js` (one `<folder>.localhost` origin per folder) |
| [`AUTHORING.md`](AUTHORING.md) | the guide for dapp authors, and the page to start from: it lists every call a dapp can make, each linked to the row that defines it |
| [`tools/`](tools/) | `check-schemas.py` (schema compile, compose, accept/reject cases, example manifests, the files the registry names, and the registry's wording against the provider documents), `check-types.ts` with `tsconfig.json` (strict type-check fixture, and the starter example against the types), `sign-manifest.js` (sign, verify or keygen for §4.6; no dependencies), `check-dapp.js` (for authors: checks a dapp's folder, its manifest, icon, signature and what its code uses; no dependencies), `check-authoring.py` (every method a document defines is anchored and linked from the guide, and the guide's links resolve; no dependencies), `check-surfaces.py` (the catalogue, the surface descriptions and the reference pages against each other; no dependencies) and `copy-gallery.sh` (copies the reference implementation's gallery into `mocks/`) |
| [`LICENSE`](LICENSE) | CC0 1.0: no rights reserved |

**Snapshots.** `specVersion` changes only with a breaking change, and
the text is revised between those. Each published state of this
repository is tagged `draft-<date>`, as `draft-2026-12-10`; a second
one on the same day ends `.2`. An implementation should say which tag
or commit it follows, keep that in one file of its own, and take what
it copies from here (the fixtures, the schemas, the registry, the
catalogue of strings) at that commit.

**Cloning without the gallery.** `mocks/` is most of this repository's
size (about 30 MB of pages and pictures). A plain clone has it. To leave
it out (Git 2.25 or later):

```bash
git clone --filter=blob:none --sparse https://github.com/0x-noad/FreedomBrowserDappSpec.git
```

```bash
git sparse-checkout set providers surfaces schemas types tools examples
```

`git sparse-checkout disable` brings the gallery back. The descriptions
under `surfaces/` link to its pages, and `tools/check-surfaces.py` needs
it.

Checks:

```bash
python3 tools/check-schemas.py .     # needs: pip install jsonschema
```

```bash
python3 tools/check-surfaces.py .
```

```bash
python3 tools/check-authoring.py .
```

```bash
node tools/check-dapp.js --selftest
```

```bash
npx -p typescript tsc -p tools
```

```bash
node tools/sign-manifest.js examples/files/freedom-manifest.json --verify
```

```bash
node examples/serve.js
```

Reserved provider prefixes: `ipfs` (a future write surface), `chain` (a
future verified-read surface), `ethereum` (the wallet stays beside the
specification). Adding a provider is one new document under `providers/`
plus its schema and registry rows; the core does not change (`SPEC.md` §12).
