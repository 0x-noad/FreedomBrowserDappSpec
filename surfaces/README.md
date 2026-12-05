# Surfaces

`SPEC.md` §10 says what each dApps surface is for and the rules it keeps.
This folder says what is on each one: every element in order, every word,
what each control does, and how the surface changes from state to state.
It is written from the reference implementation as built and is part of
the specification (`SPEC.md` §12.6).

| File | What it is |
|---|---|
| [`strings.json`](strings.json) | the **catalogue**: every string the dApps surfaces show the user, with an id, where it is shown and when |
| [`pane.md`](pane.md) | the address-bar indicator and the dApps pane at rest (`SPEC.md` §10.1, §10.2, §10.7, §10.8) |
| [`sheets.md`](sheets.md) | the sheets that open in the pane: Add dApp and Permissions update, the update notice, Update failed, Signing key changed, Remove dApp (`SPEC.md` §6.5, §5.3, §5.6, §5.7, §8.4) |
| [`prompts.md`](prompts.md) | the prompts that open in the pane: per-call, on a tab Freedom Agent holds, storage, and the unlock prompt (`SPEC.md` §10.10, §9.2, §6.11) |
| [`launcher.md`](launcher.md) | `freedom://dapps` (`SPEC.md` §10.3) |
| [`details.md`](details.md) | `freedom://dapps/<key>` (`SPEC.md` §10.4) |
| [`files.md`](files.md) | `freedom://files` (`SPEC.md` §10.5) |
| [`log.md`](log.md) | `freedom://dapps/log`, and the wording of every line of the log (`SPEC.md` §10.9, §6.12) |
| [`elsewhere.md`](elsewhere.md) | what the dApps work shows outside its own surfaces: the sidebar's tabs, the Wallet tab, the shipped connect screens, Freedom Agent's cards (`SPEC.md` §10.6) |

A sheet and a prompt open over the pane and cover it, and the pages'
lists of log lines are the log's: `sheets.md` and `prompts.md` rest on
`pane.md` for what is under them, and `pane.md` and `details.md` on
`log.md` for the lines. A description says so where it leaves something
to another. The **Words**
table of each lists every string its surface shows, so a string shown on
several surfaces is in several tables; the catalogue has it once.

## What binds a host

- **The words.** A host MUST show the strings of the catalogue as
  written, each where and when its entry says. `{braces}` hold what the
  host fills in; a word between backticks is drawn as code and words
  between double asterisks in bold. A plain apostrophe MAY be drawn
  typographically. A string that carries `registry` is `registry.json`'s
  (`SPEC.md` §12.2) and is repeated in the catalogue so that one file
  lists them all.
- **The elements.** A description's **Elements** lists what a surface
  holds, in order. A host MUST show those elements in that order and no
  others. Where the list says an element is absent in some state, it is
  absent and not greyed, unless the list says greyed. A glyph that only
  decorates an element that has words (the drawing beside a button's
  label, or over a title) is not an element: the list leaves it out and
  it is the host's own. An icon that says something no words beside it
  say (a provider's icon, a folder's, an author's) is listed.
- **The controls.** A description's **Controls** says what each control
  does, whether it first asks for the identity to be unlocked, what it
  asks the user to confirm, and what it writes to the session log
  (`SPEC.md` §6.12). A host MUST do the same. Where a control answers
  for a short time (a check after a copy), how long is the host's.
- **How a string is given.** *text* is drawn on the surface.
  *placeholder* is drawn in an empty field. *tooltip* and *accessible
  name* are given by whatever means the host's platform has for each.
  *confirm*, *alert* and *picker title* are the platform's own dialogs
  with the catalogue's words in them: a host does not draw its own.

## What is the host's own

Sizes, spacing, type (its face, weight and emphasis), colours and the
drawing of glyphs are the host's, except what `SPEC.md` rules: the state
colours (§10.1), the provider icons (§12.2), the **DEV** tag (§10.8),
and an icon a section of §10 describes for its own surface (the folder
and author icons of §10.5). A description repeats such a rule and names
the section; it adds none of its own. So are motion, the pointer's hover
states, and how a menu is placed. The reference pages under
[`../mocks/`](../mocks/) show how Freedom draws each state; a host with
another look keeps the elements, their order and their words. Each
description's **The host's own** names what the reference pages draw
that binds no host.

The ids in a description (`files-add`, `files-row-delete`) are the
`data-test` attributes of the reference pages. They let a description
point at one element; a host need not carry them.

## Which text rules

`SPEC.md` rules a description, and a description rules the reference
pages: the pages are one implementation at one commit, and where they
differ from a description the description is right. A difference found is
an error in one of them and is to be reported, not chosen between.

## The template

Every description has these sections, in this order.

1. **What it is.** The surface, how the user reaches it, and the sections
   of `SPEC.md` and of the provider documents that rule it.
2. **States.** Every state the gallery captured, with its reference page
   and pictures. Generated from `mocks/index.json`.
3. **Elements.** Everything on the surface, top to bottom, each with its
   id where the reference pages give it one, and when it is present.
4. **Controls.** One row per control: what it does, its unlock, its
   confirm, its log entry, and when it is absent or greyed.
5. **By state.** What differs in each state from the surface at rest,
   the states no reference page holds among them.
6. **The host's own.** What on this surface a host may do differently,
   beyond the general list above.
7. **Words.** Every string of the surface. Generated from the catalogue.
8. **Not captured.** What the surface can show that no reference page
   holds, and why. Generated from `mocks/index.json`.

In a description, a string is quoted as the catalogue has it and followed
by its id where the reader might need to find it (`files.empty`).

## Keeping it in step

```bash
python3 tools/check-surfaces.py .
```

The check fails when the catalogue is malformed, when a string marked
`registry` differs from `registry.json`, when a generated table is stale,
when a description leaves out a control of its surface, or when it links
to a reference page that is not there. It reports, without failing, any
string the catalogue words differently from the reference pages: the
catalogue is ahead of them until they are captured again. A description
can be ahead of them in the same way, where a rule was settled after
they were captured; it then says that the pages predate the rule.
`python3 tools/check-surfaces.py . --write` rewrites the generated tables.
