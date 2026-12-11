# Example dapps

`starter/` is the one to copy: a minimal complete dapp, some 300 lines,
with one note in a private file, one setting in the safe, and a line for
every state a dapp can be in (`AUTHORING.md` §1.2 walks through it). It
passes `node tools/check-dapp.js examples/starter`, and `tools/tsconfig.json`
type-checks it against `types/dapp.d.ts`.

The other four are one minimal static dapp per provider. Each is a
conformance fixture for its provider document's §11 checklist: open it in
Freedom, press **Add** on the
consent sheet, press **Run**, and read the table. Rows marked *manual* need
the user to look at the dApps pane, the details page or `freedom://files`;
the page cannot see those.

| Folder | Exercises | Needs |
|---|---|---|
| `starter/` | what a dapp does first and most: discovery, the consent sheet, a file, a safe value, events, errors as states | nothing beyond Freedom |
| `safe/` | every `safe_*` method: JSON and byte values, conditional writes, key rules, the three quota errors, listing and paging | nothing beyond Freedom |
| `files/` | every `files_*` method: the shared and private marks, type-named queries, conditional writes, quota and type errors, a 48 MiB file written and read back, change events, relinquish | nothing beyond Freedom |
| `swarm/` | the four Swarm rows on the unified sheet, publishing data, a chunk and a collection, feeds and a feed update, a single-owner chunk, GSOC, the publication record written on a stored file, `swarm_requestAccess` on its own | a running Bee node with a usable postage batch (without one the steps that spend postage are skipped) |
| `radicle/` | the two Radicle rows, seed records, unseed prompting rules, an issue written, commented on and closed, `radicle_requestAccess` on its own | the Radicle integration enabled; a public RID to seed, and one you may write to for the issue |

Every example is plain HTML and JavaScript with relative paths, so it can be
served from any dapp scheme unchanged:

- **Development realm** (fastest): turn on the developer setting in the
  dApps pane's Developer settings section, run `node examples/serve.js`
  (port 8767 by default) and open `http://starter.localhost:8767/`,
  `http://safe.localhost:8767/`,
  `http://files.localhost:8767/`, `http://swarm.localhost:8767/` or
  `http://radicle.localhost:8767/`. The
  server maps each `<folder>.localhost` host to `examples/<folder>/`, so
  every example is its own origin with its own manifest at the root and
  its own dapp key (`dev:safe:8767`, `dev:files:8767`, `dev:swarm:8767`,
  `dev:radicle:8767`;
  the port is part of a dev key, SPEC.md §3.6). A plain
  one-folder server such as `python3 -m http.server` cannot do this: every
  `*.localhost` label would share one root and one manifest. Chromium
  resolves `*.localhost` to loopback by itself; no hosts entry is needed.
- **Swarm**: publish the folder with Freedom's publish tools
  (`swarm_publishFiles` with `indexDocument: "index.html"`), open the
  resulting `bzz://<reference>/`. A raw reference fetches its manifest once
  (SPEC.md §4.7); the reference check still runs but always matches
  (SPEC.md §3.3), so no update notice can appear.
- **IPFS**: `ipfs add -r --cid-version 1 files/` and open
  `ipfs://<cid>/`.

Each manifest validates against `schemas/freedom-manifest-2.schema.json`
(`python3 tools/check-schemas.py .` also checks these five files). The
fixtures ask, on purpose, for a capability their manifest does not
declare, to see it refused: `tools/check-dapp.js` reports that as the
failure it would be in a dapp of your own. The
icons are 32 × 32 PNGs well under the 16 KiB cap.

The pages use `window.dapp` as `types/dapp.d.ts` declares it. Until a host
ships it, every row reads *skipped: window.dapp absent*; that is the
expected result in today's Freedom.
