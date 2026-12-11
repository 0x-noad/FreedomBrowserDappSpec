# About this folder

`mocks/` is a copy of the **surface gallery** of the reference
implementation, the `dappspec` branch of the Freedom Browser fork that
implements this specification. It is here so that a reader can see every
dApps surface in every state without building anything. It is
informative: `SPEC.md` and `surfaces/` rule (`surfaces/README.md`).

Copied from the fork's `docs/dapps-gallery/` at commit `74eb03dc8`
(2026-12-10) with `tools/copy-gallery.sh`. The fork pins the commit
of this specification it implements; the gallery was made against
`95c9157` (`draft-2026-12-10`), as its `index.json` says under
`specification`. Nothing here is edited by hand; this notice is the
one file that is the specification's own.
[`README.md`](README.md) is the gallery's own account of what each file
is and how it is made, and [`index.html`](index.html) pages through it.
Where the gallery's files speak of "FEEDBACK rows" they mean the working
log kept between the specification and the fork, which is not published.

## Licence

This folder is **not** covered by the repository's CC0 dedication.

- `css/` holds copies of Freedom Browser's stylesheets, and the saved
  pages (`<surface>/<state>.html`) hold markup the application rendered.
  Freedom Browser is under the Mozilla Public License 2.0, and these
  files stay under it. The gallery's `README.md` says which stylesheets
  are upstream's and which are the dApps work's.
- The screenshots show that application's interface.
- `index.json`, `strings.json` and `controls.json` were written for the
  gallery. The words of `strings.json` are the specification's and are
  under CC0 in `surfaces/strings.json`.
- The dApps the pages show (Field Notes, Weather Log and the rest) are
  the gallery's own fixtures and stand for nothing real.
