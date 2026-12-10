#!/usr/bin/env python3
"""Checks AUTHORING.md against the package it is the entry point to.

    python3 tools/check-authoring.py .

1. Every method a document defines (SPEC.md §7.4 and each provider
   document's §4 table) has an anchor of its own name on its row.
2. Every one of those methods is linked from AUTHORING.md, at that anchor.
3. Every core event has an anchor, and AUTHORING.md links to it.
4. Every relative link in AUTHORING.md, README.md and examples/README.md
   leads to a file that exists and, where it names one, to an anchor or a
   heading that exists there.
5. The methods agree with registry.json (both ways for `dapp`, Safe and
   Files; a shipped provider's ungated calls are upstream's and are not in
   the registry) and with types/dapp.d.ts.

No dependency beyond the standard library.
"""
import json
import re
import sys
from pathlib import Path

root = Path(sys.argv[1] if len(sys.argv) > 1 else '.')
failures = 0


def fail(msg):
    global failures
    failures += 1
    print('FAIL ' + msg)


def read(p):
    return (root / p).read_text(encoding='utf-8')


LINK = r'\[[^\]]*\]\(<?([^)\s>]+)>?(?:\s+"[^"]*")?\)'


def links_of(text):
    """Every link target of a document: inline, reference-style and <a href>."""
    text = prose(text)
    found = re.findall(LINK, text)
    found += re.findall(r'^ {0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s|$)', text, re.M)
    found += re.findall(r'<a\s[^>]*href="([^"]+)"', text)
    return found


def prose(text):
    """The document without its fenced code blocks."""
    out, fence = [], None
    for line in text.split('\n'):
        m = re.match(r' {0,3}(```+|~~~+)', line)
        if m and fence is None:
            fence = m.group(1)[0]
        elif m and m.group(1)[0] == fence:
            fence = None
        elif fence is None:
            out.append(line)
    return '\n'.join(out)


def slug(heading):
    """GitHub's anchor for a heading: its text as rendered, not as written."""
    s = re.sub(r'\[([^\]]*)\]\([^)]*\)', r'\1', heading.strip())
    s = re.sub(r'(?<![\w])([_*]{1,2})(?=\S)(.+?)(?<=\S)\1(?![\w])', r'\2', s)
    s = re.sub(r'[^a-z0-9_\- ]', '', s.lower()) if s.isascii() else re.sub(r'[^\w\- ]', '', s.lower())
    return s.replace(' ', '-')


def anchors(path):
    text = prose(read(path))
    ids = re.findall(r'<a id="([^"]+)"></a>', text)
    for i in sorted({i for i in ids if ids.count(i) > 1}):
        fail(f'{path}: the anchor {i} is there {ids.count(i)} times')
    found = set(ids)
    seen = {}
    for line in text.split('\n'):
        m = re.match(r'#{1,6} (.+)$', line)
        if m:
            s = slug(m.group(1))
            n = seen.get(s, 0)
            seen[s] = n + 1
            found.add(s if n == 0 else f'{s}-{n}')
    return found


def section(text, start, end):
    a = text.index(start)
    return text[a:text.index(end, a + len(start))]


# 1. the methods each document defines, and their anchors
TABLES = {
    'SPEC.md': ('dapp', '### 7.4 Core methods', '### 7.5 Events'),
    'providers/safe.md': ('safe', '## 4. Methods', '### 4.1'),
    'providers/files.md': ('files', '## 4. Methods', '### 4.1'),
    'providers/swarm.md': ('swarm', '## 4. Methods', '### 4.1'),
    'providers/radicle.md': ('radicle', '## 4. Methods', '### 4.1'),
}
defined = {}
for path, (prefix, start, end) in TABLES.items():
    for row in section(read(path), start, end).split('\n'):
        if not row.startswith('| '):
            continue
        cell = row.split(' | ')[0]
        for name in re.findall(r'`(%s_[A-Za-z]+)`' % prefix, cell):
            defined[name] = path
            if f'<a id="{name}"></a>`{name}`' not in cell:
                fail(f'{path}: no anchor on the row of {name}')
print(f'{"OK  " if not failures else "    "} {len(defined)} methods defined in {len(TABLES)} documents')

# 2. each is linked from the guide
guide = read('AUTHORING.md')
links = links_of(guide)
n = failures
for name, path in sorted(defined.items()):
    if f'{path}#{name}' not in links:
        fail(f'AUTHORING.md: no link to {path}#{name}')
linked_methods = {l.split('#')[1] for l in links if '#' in l and re.match(r'(dapp|safe|files|swarm|radicle)_', l.split('#')[1])}
for name in sorted(linked_methods - set(defined)):
    fail(f'AUTHORING.md links to a method no document defines: {name}')
if failures == n:
    print('OK   AUTHORING.md links to every one of them')

# 3. core events
n = failures
registry = json.loads(read('registry.json'))
spec_anchors = anchors('SPEC.md')
for event in registry['coreEvents']:
    a = 'event-' + event.replace(':', '-')
    if a not in spec_anchors:
        fail(f'SPEC.md: no anchor {a}')
    elif not event.startswith('job:') and f'SPEC.md#{a}' not in links:
        fail(f'AUTHORING.md: no link to SPEC.md#{a}')
if failures == n:
    print(f'OK   {len(registry["coreEvents"])} core events anchored and linked')

# 4. every relative link resolves
cache = {}
for doc in ('AUTHORING.md', 'README.md', 'examples/README.md'):
    n = failures
    text = read(doc)
    here = (root / doc).parent
    count = 0
    for target in links_of(text):
        if re.match(r'[a-z][a-z0-9+.-]*:', target):
            continue  # an absolute URL
        count += 1
        path, _, frag = target.partition('#')
        file = (here / path) if path else (root / doc)
        if not file.exists():
            fail(f'{doc}: link to a missing path: {target}')
            continue
        if frag:
            if file.is_dir() or file.suffix != '.md':
                fail(f'{doc}: an anchor on something that is no document: {target}')
                continue
            key = str(file.relative_to(root)) if file.is_relative_to(root) else str(file)
            if key not in cache:
                cache[key] = anchors(key)
            if frag not in cache[key]:
                fail(f'{doc}: no such anchor: {target}')
    if failures == n:
        print(f'OK   {doc}: {count} relative links resolve')

# 5. the same methods in the registry and in the types
n = failures
reg = set(registry['coreMethods']['public'])
for p in registry['providers'].values():
    reg.update(p.get('publicMethods', []))
for c in registry['capabilities']:
    reg.update(c['methods'])
for name in sorted(reg - set(defined)):
    fail(f'registry.json names a method no document defines: {name}')
# The other way for what this specification defines. The registry names a
# shipped provider's methods only where a capability gates them: its
# connection calls and its public reads are upstream's (SPEC.md §6.14).
OWN = ('SPEC.md', 'providers/safe.md', 'providers/files.md')
for name in sorted(m for m, p in defined.items() if p in OWN and m not in reg):
    fail(f'{defined[name]} defines {name}, which registry.json does not name')
types = read('types/dapp.d.ts')
typed = set(re.findall(r'^\s+((?:dapp|safe|files)_[A-Za-z]+): \{', section(types, 'interface Methods {', 'type MethodName'), re.M))
on_dapp = {m for m, p in defined.items() if p in ('SPEC.md', 'providers/safe.md', 'providers/files.md')}
for name in sorted(on_dapp - typed):
    fail(f'types/dapp.d.ts: Methods has no {name}')
for name in sorted(typed - on_dapp):
    fail(f'types/dapp.d.ts: Methods has {name}, which no document defines')
if failures == n:
    print(f'OK   registry.json and types/dapp.d.ts name the same methods ({len(typed)} typed)')

print('FAILURES (authoring):', failures)
sys.exit(1 if failures else 0)
