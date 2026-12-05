# Provider: `<id>` — <Display name>

> Copy this file to `providers/<id>.md`. Keep the eleven sections in this
> order; delete nothing, write "none" where a section has nothing to say.
> Everything not stated here is inherited from `SPEC.md` §7 (wire, naming,
> events, binary, pagination, jobs, timeouts, rate limits, errors) and bound
> by `SPEC.md` §11 (security rules). A provider document may tighten a core
> convention; it may never weaken §11.

## 1. Identity

| Field | Value |
|---|---|
| id | `<id>` — the method prefix (`<id>_<verb>`), the manifest key (`capabilities.<id>`), the capability prefix (`<id>:<name>`) and the event prefix (`<id>:<event>`) |
| display name | <Name shown on the consent sheet and the details page> |
| icon | `providers/icons/<id>.svg`, the icon a host MUST use wherever it marks this provider with one (`SPEC.md` §12.2), or none |
| surface | `window.dapp` (this specification) or `window.<global>` (as shipped) |
| status | `experimental` \| `stable` |
| since | core `specVersion` `<n>` |
| version | `<provider version string>`, reported by `dapp_getProviders` |

## 2. Host dependencies

- **Subsystem.** <Which node, service or key material the provider needs.>
- **When absent.** <What the dapp sees: `4900` with which `data.reason`
  values, and what `dapp_getProviders` reports as `status`.>
- **Identity vault.** <Which capabilities need the vault unlocked, so that
  `SPEC.md` §6.11 applies to them; "none" if none. Say too whether the
  provider's data waits only on the first unlock of a session (sealed).
  Before that first unlock no added dapp is connected, whatever the
  provider (`SPEC.md` §6.11); name the methods that still answer.
  The vault's existence is required for every grant by the core, not by
  the provider.>
- **Offline.** <What works with no network (`SPEC.md` §1.5).>
- **Other providers.** <Each provider this one integrates with, by id,
  the pattern of `SPEC.md` §12.5 it uses, and what happens when that
  provider is absent or unavailable; "none" if none.>

## 3. Capabilities

| id | tier | scope shape | always-allow eligible | consent string | (i) line |
|---|---|---|---|---|---|
| `<id>:<name>` | `public` \| `consent` \| `per-call` | `none` or a JSON shape | yes \| no \| never | "<a few plain words: what the dapp may do>" | "<one or two sentences behind the row's (i): what that allows and what it costs or exposes>" |

Both strings are required for every capability and are shown as written
on the consent sheet and the details page (`SPEC.md` §6.5, §10.4).
Neither names the provider: the host shows the provider's tag beside
them (`SPEC.md` §12.2).

Notes: <what each capability unlocks; which are never auto-approvable
(`SPEC.md` §6.2); how scopes narrow results (`SPEC.md` §6.3).>

## 4. Methods

| method | params | returns | requires | user gesture | rate limit | timeout |
|---|---|---|---|---|---|---|
| `<id>_<verb>` | `{ … }` | `{ … }` | `<id>:<name>` (or `public`) | yes \| no | <per `SPEC.md` §7.12> | <per `SPEC.md` §7.11> |

A provider documented *as shipped* (its own global, `SPEC.md` §12.1) MAY
fill `params` and `returns` with a reference to the upstream document that
defines them, but MUST keep every other column.

Sugar: `window.dapp.<id>.<verb>(params)`, generated from this table, with
the binary conversions of `SPEC.md` §7.7 unless §7 below says otherwise.
Long-running methods return `{ jobId }` and report through the core job
events (`SPEC.md` §7.10).

## 5. Events

| event | payload | needs |
|---|---|---|
| `<id>:<event>` | `{ … }` | `<id>:<name>` (the capability a dapp must hold to receive it) |

Subscription methods, if any, and their per-document limits.

## 6. Manifest block

The JSON Schema of `capabilities.<id>`, published as
`schemas/providers/<id>.schema.json` and composed into
`schemas/freedom-manifest-2.schema.json`. Show it here:

```json
{
  "$id": "…/schemas/providers/<id>.schema.json",
  "type": "object",
  "additionalProperties": false,
  "properties": {
    "<name>": {
      "type": "object",
      "additionalProperties": false,
      "required": ["why"],
      "properties": {
        "why": { "type": "string", "maxLength": 140 },
        "scope": { "…": "…" }
      }
    }
  }
}
```

## 7. Errors

`data.reason` strings this provider adds, each under the core code it
belongs to (`SPEC.md` §7.13). No new numeric codes, except that a provider
documented *as shipped* lists the codes and event names it already emits
as legacy exceptions.

| code | reason | when |
|---|---|---|
| `4100` | … | … |
| `4300` | … | … |
| `4900` | … | … |
| `-32602` | … | … |

Binary or other conventions that differ from `SPEC.md` §7: <state them, or
"none">.

## 8. Storage and quota

- **What is stored per dapp key**, and where in the host's data (opaque,
  encrypted at rest per `SPEC.md` §8.1 where the provider holds dapp bytes).
- **Quota**: the `<id>_getQuota` shape (`SPEC.md` §8.2) and the limits.
- **Accounting**: what the details page and the dApps pane show for this
  provider (`SPEC.md` §8.3).
- **On revoke**: what ends (subscriptions), what stays (data).
- **On remove** (`SPEC.md` §8.4): what is deleted, what is offered for
  export, what remains and why.
- **After a signing-key change** (`SPEC.md` §5.7), where the provider
  holds dapp data: what is held for the user, how it is shown, and that
  the re-added dapp gets none of it.

## 9. Surfaces

- **Consent sheet**: the rows this provider contributes, with the
  strings of §3, and anything the sheet must do for them beyond
  `SPEC.md` §6.5.
- **Details page**: what this provider's own section MUST show
  (`SPEC.md` §10.4): at least its capability rows with their strings,
  enabled, Auto-approve where eligible and revoke; the dapp's usage and
  facts under the provider; and every control it has for this dapp
  (unseed, allowance, delete, export, …). Nothing outside its section.
- **`freedom://files`**: what this provider puts in each of the
  explorer's two slots (`SPEC.md` §10.5): its node entries (what of the
  user's node is listed, how the host asks, what ties an entry to a stored
  file, the Location tooltips, which entries offer Copy to Shared, and
  what Open, Copy and Delete do), and a verb in the menu of a file in
  Shared; or "none". A provider that writes
  publication records says here when the host writes one and what a
  valid `ref` is (`providers/files.md` §8.6).
- **Other pages**: any page or pane section this provider owns.
- **Activity log**: a table with one row per method the host records in
  the dapp activity log (`SPEC.md` §6.12): every write, every action that
  leaves the device or commits the user's node, and every read that
  reaches what another dapp stored on this device. For each: its `target`, its
  `size`, any `detail`, and what MUST NOT be recorded (a secret name, any
  content). "None" only for a provider with no such method.
- **Prompts**: every prompt a call of this provider can raise, built as
  `SPEC.md` §10.10 says. One table per capability, a row per method (or
  per case of a method, where the action differs by parameter):

  | method | title | line | Action | Action's (i) line | rows |
  |---|---|---|---|---|---|
  | `<id>_<verb>` | <the sheet's title> | <"wants to …", read after the dapp's name> | <the action, as a noun phrase> | "<what this one action does and costs>", or none | <the fact rows, in order, and a content block where the call carries text> |

  Under each `per-call` capability eligible for always-allow, its
  **Auto-approve (i) line**: what switching it on allows, and where it
  is switched off. Then: what each row's value is; any standing note or
  warning a prompt carries, verbatim; which calls raise no prompt; what
  differs on a tab Freedom Agent holds (`SPEC.md` §9.2), including the
  custody prompts of a provider whose capabilities are not `per-call`.
  "None" only for a provider no call of which is ever put to the user.

## 10. Host implementation requirements

Numbered MUST / SHOULD statements for the host, specific to this provider:
main-process service, how the dapp key is applied, isolation, lock
behaviour, offline behaviour, the logging its §9 table defines
(`SPEC.md` §6.12), Agent custody (`SPEC.md` §9.2) where writes exist.

*Informative:* where in upstream Freedom this lands (modules to extend).

## 11. Security considerations and conformance checklist

- Threats specific to this provider and how the rules above meet them.
- Which core rules (`SPEC.md` §11) bear most on it.

Conformance checklist (each item testable by the provider's example dapp
under `examples/<id>/`):

- [ ] every method in §4 behaves as specified for a dapp holding the grant;
- [ ] every method rejects `4100 unauthorized` without it;
- [ ] every capability's scope narrows results and nothing outside scope is
      observable;
- [ ] every `data.reason` in §7 is produced by the stated condition;
- [ ] quota and caps in §8 are enforced and reported;
- [ ] the consent strings and (i) lines of §3 appear as written, on the
      sheet and on the details page;
- [ ] every prompt of §9 shows its title, line, action, (i) line and rows
      as written, with **Reject** and **Allow**;
- [ ] revoke and remove behave as §8 says;
- [ ] …
