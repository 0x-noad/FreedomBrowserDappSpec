#!/usr/bin/env python3
"""Checks surfaces/ against itself, registry.json and mocks/.

  python3 tools/check-surfaces.py .            check
  python3 tools/check-surfaces.py . --write    rewrite the generated tables
  python3 tools/check-surfaces.py . --only pane   one description alone
  python3 tools/check-surfaces.py . --import --force
                                               make surfaces/strings.json
                                               again from mocks/strings.json,
                                               losing every edit made to it

No dependencies. The catalogue (surfaces/strings.json) is the source of the
words; the tables in surfaces/<name>.md between the generated markers are
written from it and from mocks/index.json, and the check fails when they are
stale. mocks/ is a copy of the reference implementation's gallery
(tools/copy-gallery.sh): a word the catalogue has and the gallery does not yet
show is reported, and is not a failure.
"""
import json
import re
import sys
from pathlib import Path

# Which gallery surfaces each description covers, and the descriptions it
# rests on: a control that one of those describes (the pane's banner, which
# is under a sheet and a prompt on the reference pages) need not be described
# again. A description
# is checked once its file exists.
DOCS = {
    'pane': {'surfaces': ['indicator', 'pane']},
    'sheets': {'surfaces': ['sheet-consent', 'sheet-update', 'sheet-update-failed', 'sheet-key-change',
                            'sheet-remove'], 'on': ['pane']},
    'prompts': {'surfaces': ['prompt-per-call', 'prompt-custody', 'prompt-storage', 'unlock'],
                'on': ['pane', 'sheets']},
    'launcher': {'surfaces': ['launcher'], 'on': ['pane']},
    'details': {'surfaces': ['details'], 'on': ['pane', 'sheets']},
    'files': {'surfaces': ['files']},
    'log': {'surfaces': ['log'], 'on': ['pane']},
    'elsewhere': {'surfaces': ['other']},
}

ENTRY_KEYS = {'id', 'text', 'surface', 'where', 'when', 'registry'}
BEGIN = '<!-- generated:{kind} {name}; do not edit, run tools/check-surfaces.py . --write -->'
END = '<!-- /generated:{kind} -->'


def load(path):
    return json.loads(path.read_text(encoding='utf8'))


def registry_text(registry, pointer):
    """A pointer is a path into registry.json; 'a + b' joins two with a space."""
    parts = []
    for one in pointer.split(' + '):
        cur = registry
        for step in re.findall(r'[^.\[\]]+|\[\d+\]', one):
            cur = cur[int(step[1:-1])] if step.startswith('[') else cur[step]
        parts.append(cur)
    return ' '.join(parts)


def cell(text):
    return text.replace('|', '\\|').replace('\n', ' ')


def shown(entry):
    hows = []
    for w in entry['where']:
        if w['as'] not in hows:
            hows.append(w['as'])
    return ', '.join(hows)


def strings_table(strings, surfaces):
    rows = ['| id | Words | Shown as | Where and when |', '|---|---|---|---|']
    for e in strings:
        if set(e['surface']) & set(surfaces):
            rows.append(f"| `{e['id']}` | {cell(e['text'])} | {shown(e)} | {cell(e['when'])} |")
    return '\n'.join(rows)


def states_table(index, surfaces):
    rows = ['| State | What it shows | Page | Pictures |', '|---|---|---|---|']
    for s in index['states']:
        if s['surface'] in surfaces:
            f = s['files']
            rows.append(f"| `{s['id']}` | {cell(s['title'])} | [page](../mocks/{f['html']}) | "
                        f"[dark](../mocks/{f['dark']}), [light](../mocks/{f['light']}) |")
    return '\n'.join(rows)


def unreached_table(index, surfaces):
    rows = ['| Not captured | What it is | Why |', '|---|---|---|']
    for u in index.get('unreached', []):
        if u['surface'] in surfaces:
            rows.append(f"| `{u['id']}` | {cell(u['what'])} | {cell(u['why'])} |")
    return '\n'.join(rows)


def fill(doc, kind, name, body):
    """Returns the document with the block of that kind replaced, or None when
    the document has no such block."""
    begin, end = BEGIN.format(kind=kind, name=name), END.format(kind=kind)
    a = doc.find(begin)
    b = doc.find(end)
    if a < 0 or b < 0:
        return None
    return doc[:a] + begin + '\n' + body + '\n' + doc[b:]


def main():
    only = sys.argv[sys.argv.index('--only') + 1] if '--only' in sys.argv else None
    args = [a for a in sys.argv[1:] if not a.startswith('--') and a != only]
    root = Path(args[0] if args else '.')
    write = '--write' in sys.argv
    failures = 0

    def fail(msg):
        nonlocal failures
        failures += 1
        print('FAIL', msg)

    mocks = root / 'mocks'
    cat_path = root / 'surfaces' / 'strings.json'

    if '--import' in sys.argv:
        if cat_path.exists() and '--force' not in sys.argv:
            print(f'{cat_path} exists and is the source of the words; --import --force replaces it')
            return 1
        src = load(mocks / 'strings.json')
        out = {
            'about': ('Every string the dApps surfaces show the user (SPEC.md §10, surfaces/README.md). '
                      'text: {braces} hold what the host fills in; a word between backticks is drawn as code, '
                      'words between double asterisks in bold. surface: the surfaces that show it. '
                      'where: the element in the reference pages under mocks/ (its data-test, or that of its '
                      'nearest ancestor that has one) and how the string is given (text, tooltip, accessible '
                      'name, placeholder, confirm, alert, picker title). when: the condition. registry: the '
                      'string is registry.json\'s, at that place, and is repeated here for reference.'),
            'strings': [{k: e[k] for k in ('id', 'text', 'surface', 'where', 'when', 'registry') if k in e}
                        for e in src['strings']],
        }
        cat_path.parent.mkdir(exist_ok=True)
        cat_path.write_text(json.dumps(out, ensure_ascii=False, indent=1) + '\n', encoding='utf8')
        print(f"wrote {cat_path} ({len(out['strings'])} strings)")

    cat = load(cat_path)
    strings = cat['strings']
    registry = load(root / 'registry.json')
    index = load(mocks / 'index.json')
    controls = load(mocks / 'controls.json')['controls']
    known_surfaces = {s['surface'] for s in index['surfaces']}

    # 1. the catalogue's own shape
    seen = set()
    for e in strings:
        i = e.get('id', '?')
        if i in seen:
            fail(f'catalogue: id twice: {i}')
        seen.add(i)
        if set(e) - ENTRY_KEYS:
            fail(f'catalogue: {i}: unknown keys {sorted(set(e) - ENTRY_KEYS)}')
        for k in ('id', 'text', 'surface', 'where', 'when'):
            if k not in e:
                fail(f'catalogue: {i}: no {k}')
        if not isinstance(e.get('text'), str) or not e.get('text'):
            fail(f'catalogue: {i}: empty text')
        for s in e.get('surface', []):
            if s not in known_surfaces:
                fail(f'catalogue: {i}: unknown surface {s}')
        for w in e.get('where', []):
            if 'as' not in w or set(w) - {'test', 'as'}:
                fail(f'catalogue: {i}: a where entry is not {{test, as}} or {{as}}')
    print(f'OK   catalogue: {len(strings)} strings' if not failures else f'     catalogue: {len(strings)} strings')

    # 2. the registry's strings are repeated word for word
    n = 0
    for e in strings:
        if 'registry' in e:
            n += 1
            try:
                want = registry_text(registry, e['registry'])
            except (KeyError, IndexError, TypeError):
                fail(f"registry: {e['id']}: nothing at {e['registry']}")
                continue
            if want != e['text']:
                fail(f"registry: {e['id']} differs from registry.json {e['registry']}")
    print(f'OK   {n} catalogue strings are the registry\'s' if not failures else f'     {n} registry strings compared')

    # 3. the gallery against the catalogue (reported, not failed)
    shown_by_gallery = {e['id']: e['text'] for e in load(mocks / 'strings.json')['strings']}
    ahead = [i for i in seen if i not in shown_by_gallery]
    behind = [i for i in shown_by_gallery if i not in seen]
    differ = [e['id'] for e in strings if e['id'] in shown_by_gallery and shown_by_gallery[e['id']] != e['text']]
    for label, ids in (('in the catalogue, not in the gallery', ahead), ('in the gallery, not in the catalogue', behind),
                       ('worded differently in the gallery', differ)):
        if ids:
            print(f"NOTE {len(ids)} strings {label}: {', '.join(sorted(ids)[:8])}{' …' if len(ids) > 8 else ''}")
    if not (ahead or behind or differ):
        print('OK   the gallery shows the catalogue\'s words')

    # 4. each description
    covered = set()
    for name, entry in DOCS.items():
        surfaces = entry['surfaces']
        covered |= set(surfaces)
        path = root / 'surfaces' / f'{name}.md'
        if not path.exists() or (only and name != only):
            continue
        doc = path.read_text(encoding='utf8')
        below = ''.join((root / 'surfaces' / f'{o}.md').read_text(encoding='utf8')
                        for o in entry.get('on', []) if (root / 'surfaces' / f'{o}.md').exists())
        before = failures
        blocks = (('strings', strings_table(strings, surfaces)), ('states', states_table(index, surfaces)),
                  ('unreached', unreached_table(index, surfaces)))
        new = doc
        for kind, body in blocks:
            filled = fill(new, kind, name, body)
            if filled is None:
                fail(f'surfaces/{name}.md: no generated {kind} block')
            else:
                new = filled
        if new != doc:
            if write:
                path.write_text(new, encoding='utf8')
                doc = new
                print(f'     surfaces/{name}.md: generated tables rewritten')
            else:
                fail(f'surfaces/{name}.md: generated tables are stale (run with --write)')
        for c in controls:
            if set(c['surface']) & set(surfaces) and f"`{c['test']}`" not in doc and f"`{c['test']}`" not in below:
                fail(f"surfaces/{name}.md: control {c['test']} is not described")
        for link in re.findall(r'\]\((\.\./mocks/[^)#]+)', doc):
            if not (path.parent / link).exists():
                fail(f'surfaces/{name}.md: no file at {link}')
        for cited in set(re.findall(r'\(`([a-z][a-z0-9.-]*\.[a-z0-9.-]+)`\)', doc)):
            if cited not in seen:
                fail(f'surfaces/{name}.md: cites a string id the catalogue does not have: {cited}')
        if failures == before:
            print(f'OK   surfaces/{name}.md')

    for s in sorted(known_surfaces - covered):
        fail(f'no description covers the gallery surface {s}')
    for e in strings:
        if not e.get('surface'):
            fail(f"catalogue: {e['id']}: on no surface")
    print(f'FAILURES (surfaces): {failures}')
    return 1 if failures else 0


if __name__ == '__main__':
    sys.exit(main())
