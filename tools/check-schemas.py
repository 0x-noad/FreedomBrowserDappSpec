# Checks the five JSON Schemas compile, composes them, parses registry.json, runs
# accept/reject cases against freedom-manifest-2.schema.json, and checks that the
# files the registry names (documents, schemas, icons) exist, and checks the
# registry's wording against the provider documents.
# Usage: python3 tools/check-schemas.py <repo root>   (needs: pip install jsonschema)
import json, sys, copy
from pathlib import Path
from jsonschema import Draft202012Validator
from referencing import Registry, Resource
from referencing.jsonschema import DRAFT202012

root = Path(sys.argv[1])
def load(rel): return json.loads((root/rel).read_text())
schemas = {
  "schemas/freedom-manifest-2.schema.json": load("schemas/freedom-manifest-2.schema.json"),
  "schemas/providers/safe.schema.json": load("schemas/providers/safe.schema.json"),
  "schemas/providers/files.schema.json": load("schemas/providers/files.schema.json"),
  "schemas/providers/swarm.schema.json": load("schemas/providers/swarm.schema.json"),
  "schemas/providers/radicle.schema.json": load("schemas/providers/radicle.schema.json"),
}
for s in schemas.values(): Draft202012Validator.check_schema(s)
reg = Registry()
for s in schemas.values():
    reg = reg.with_resource(s["$id"], Resource.from_contents(s, default_specification=DRAFT202012))
v = Draft202012Validator(schemas["schemas/freedom-manifest-2.schema.json"], registry=reg)
registry = json.loads((root/"registry.json").read_text())
missing = [f"{pid}.{k}: {p[k]}" for pid, p in registry["providers"].items()
           for k in ("document", "schema", "icon") if k in p and not (root/p[k]).is_file()]

good = {
  "schema": "freedom-manifest/2", "name": "Notebook",
  "description": "Encrypted notes you can share with other dapps.",
  "icon": "./icon.png", "version": "1.4.0",
  "capabilities": {
    "safe": {"store": {"why": "Keeps your settings and sign-in on this device."}},
    "files": {"own": {"why": "Stores your notes and shares the ones you export."},
              "read": {"why": "Imports images other dapps shared."}},
    "swarm": {"publish": {"why": "Publishes a note as a page when you ask."}},
    "radicle": {"node": {"why": "Seeds repos."}, "signing": {"why": "Files issues."}}
  }
}
minimal = {"schema": "freedom-manifest/2", "name": "Hello", "description": "A static page.",
           "icon": "./icon.png", "version": "0.1.0", "capabilities": {}}
web3 = dict(minimal, icon="data:image/png;base64,iVBORw0KGgo=")
signed = dict(minimal, publicKey="z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK", signature="z"+"3"*88)
unknown_provider = dict(minimal, capabilities={"messaging": {"inbox": {"why": "Receives mail."}}})
optional = dict(minimal, homepage="https://example.org", source="rad:z3gqcJUoA1n9HaHKufZs5FCSGazv5", author={"name": "Ada", "url": "https://ada.example"}, minSpecVersion="1",
                releaseNote={"text": "Notes now sync between devices.\nExport moved to the File menu.", "url": "https://example.org/changelog"})

cases_ok = {"full": good, "minimal": minimal, "web3 inline icon": web3, "signed": signed,
            "editor $schema": dict(minimal, **{"$schema": "https://freedom.example/schemas/freedom-manifest-2.schema.json"}),
            "unknown provider": unknown_provider, "optional fields": optional,
            "reserved-but-unknown provider ipfs": dict(minimal, capabilities={"ipfs": {"pin": {"why": "Pins your files."}}}),
            "reserved-but-unknown provider ethereum": dict(minimal, capabilities={"ethereum": {"accounts": {"why": "x"}}})}
def bad(**kw):
    d = copy.deepcopy(minimal); d.update(kw); return d
cases_bad = {
  "unknown field": bad(quota=1),
  "name 33 chars": bad(name="x"*33),
  "author.name 65 chars": bad(author={"name": "a"*65}),
  "wrong schema id": bad(schema="freedom-manifest/1"),
  "publicKey without signature": bad(publicKey="z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"),
  "rotation without publicKey": bad(rotation={"from": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK", "signature": "z" + "2" * 88}),
  "rotation missing signature": bad(rotation={"from": "z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK"}, publicKey="z6MkhaXgBZDvotDkL5257faiztiGiC2QtKLGpbnnEGta2doK", signature="z" + "2" * 88),
  "reserved key dapp": bad(capabilities={"dapp": {"x": {"why": "x"}}}),
  "swarm unknown row": bad(capabilities={"swarm": {"pin": {"why": "x"}}}),
  "swarm empty block": bad(capabilities={"swarm": {}}),
    "files empty block": bad(capabilities={"files": {}}),
  "files row without why": bad(capabilities={"files": {"own": {}}}),
  "files:read takes no scope": bad(capabilities={"files": {"read": {"why": "x", "scope": {"types": ["image/*"]}}}}),
  "files old row private": bad(capabilities={"files": {"private": {"why": "x"}}}),
  "files old row read-shared": bad(capabilities={"files": {"read-shared": {"why": "x"}}}),
  "safe empty block": bad(capabilities={"safe": {}}),
  "safe unknown row": bad(capabilities={"safe": {"read": {"why": "x"}}}),
  "why too long": bad(capabilities={"safe": {"store": {"why": "w"*141}}}),
  "icon absolute path": bad(icon="/icon.png"),
  "icon dotdot": bad(icon="../icon.png"),
  "icon svg data uri": bad(icon="data:image/svg+xml;base64,PHN2Zz4="),
  "icon http url": bad(icon="https://x.example/i.png"),
  "source not rad or uri": bad(source="not a url"),
  "minSpecVersion zero": bad(minSpecVersion="0"),
  "releaseNote as a string": bad(releaseNote="Fixed things."),
  "releaseNote without text": bad(releaseNote={"url": "https://example.org/changelog"}),
  "releaseNote text 501 chars": bad(releaseNote={"text": "n"*501}),
  "releaseNote unknown key": bad(releaseNote={"text": "x", "severity": "critical"}),
  "releaseNote text only white space": bad(releaseNote={"text": " \n\n "}),
}
fails = 0
for name, doc in cases_ok.items():
    errs = sorted(v.iter_errors(doc), key=str)
    print(("OK  " if not errs else "FAIL") + f" accept: {name}" + ("" if not errs else "  -> " + "; ".join(e.message[:90] for e in errs)))
    fails += bool(errs)
for name, doc in cases_bad.items():
    errs = list(v.iter_errors(doc))
    print(("OK  " if errs else "FAIL") + f" reject: {name}" + (f"  ({errs[0].message[:70]})" if errs else ""))
    fails += not errs
print("FAILURES:", fails)

# Example manifests must validate too.
for ex in ["starter", "safe", "files", "swarm", "radicle"]:
    doc = json.loads((root / "examples" / ex / "freedom-manifest.json").read_text())
    errs = list(v.iter_errors(doc))
    print(("OK  " if not errs else "FAIL") + f" example manifest: {ex}" + ("" if not errs else "  -> " + "; ".join(e.message[:90] for e in errs)))
    fails += bool(errs)
# Files the registry names (provider documents, schemas, icons) must exist.
for m in missing:
    print("FAIL registry names a missing file: " + m)
if not missing: print("OK   registry files exist")
fails += len(missing)

# The words a host shows (SPEC.md §12.2): every string the registry lists for a
# capability or a prompt is in its provider's document as written, and every
# prompt names a capability of its provider and methods that capability unlocks.
import re
def flat(text): return " ".join(re.sub(r"(?m)^\s*>\s?", "", text).split())
docs = {pid: flat((root / p["document"]).read_text()) for pid, p in registry["providers"].items()}
caps = {c["id"]: c for c in registry["capabilities"]}
wording = []
def said(pid, where, text):
    if "{" not in text and flat(text) not in docs[pid]:
        wording.append(f"{where}: not in {registry['providers'][pid]['document']}: {text[:60]}")
for c in registry["capabilities"]:
    pid = c["provider"]
    for k in ("consentString", "info"):
        if not c.get(k): wording.append(f"{c['id']}: no {k}")
        else: said(pid, c["id"] + "." + k, c[k])
    if registry["providers"][pid]["displayName"] in c.get("consentString", ""):
        wording.append(f"{c['id']}: consentString names its provider")
    if (c["alwaysAllow"] == "eligible") != ("autoApproveInfo" in c):
        wording.append(f"{c['id']}: autoApproveInfo goes with alwaysAllow eligible, and only with it")
    if "autoApproveInfo" in c: said(pid, c["id"] + ".autoApproveInfo", c["autoApproveInfo"])
for n, p in enumerate(registry["prompts"]):
    where = f"prompts[{n}] {p.get('action')}"
    cap = caps.get(p["capability"])
    if not cap or cap["provider"] != p["provider"]:
        wording.append(f"{where}: capability is not one of provider {p['provider']}"); continue
    if p["kind"] not in ("per-call", "custody", "storage"): wording.append(f"{where}: unknown kind")
    if (p["kind"] == "per-call") != (cap["tier"] == "per-call"):
        wording.append(f"{where}: kind per-call goes with a per-call capability, and only with one")
    for m in p["methods"]:
        if m not in cap["methods"]: wording.append(f"{where}: {m} is not a method of {cap['id']}")
    if p.get("autoApprove") not in (None, *registry["custodySettings"]):
        wording.append(f"{where}: autoApprove names no custody setting")
    for k in ("title", "line", "action", "info", "note", "heading", "content", "infoWhenSeededByHand"):
        if k in p: said(p["provider"], where + "." + k, p[k])
    for line in p.get("warning", []): said(p["provider"], where + ".warning", line)
    for label in p["rows"]: said(p["provider"], where + ".rows", label)
    if ("fallback" in p) != (not p["methods"]): wording.append(f"{where}: fallback goes with an empty methods list, and only with one")
    if ("noteId" in p) != ("note" in p) or not re.fullmatch(r"[a-z][a-z0-9-]*", p.get("noteId", "x")):
        wording.append(f"{where}: a note has a noteId of lower-case words and hyphens, and only a note has one")
# A host picks a call's entry by method and kind; entries that share both are told apart by whenParam.
shared = {}
for n, p in enumerate(registry["prompts"]):
    for m in p["methods"]: shared.setdefault((m, p["kind"]), []).append(p)
for (m, kind), ps in shared.items():
    tests = [json.dumps(p.get("whenParam"), sort_keys=True) for p in ps]
    if len(ps) > 1 and (None in [p.get("whenParam") for p in ps] or len(set(tests)) < len(ps)):
        wording.append(f"prompts: {m} has {len(ps)} {kind} entries that whenParam does not tell apart")
    for p in ps:
        for name, given in (p.get("whenParam") or {}).items():
            if not isinstance(given, bool): wording.append(f"prompts: {m} whenParam.{name} is not true or false")
noteids = [p["noteId"] for p in registry["prompts"] if "noteId" in p]
if len(noteids) != len(set(noteids)): wording.append("prompts: a noteId is used twice")
for k, v in registry["custodySettings"].items():
    said("files", "custodySettings." + k, v["label"])
    if "info" in v: said("files", "custodySettings." + k + ".info", v["info"])
spec = flat((root / "SPEC.md").read_text())
for k, v in registry["promptStrings"].items():
    if "{" not in v and v not in spec: wording.append(f"promptStrings.{k}: not in SPEC.md: {v}")
for k in ("label", "help"):
    if registry["custodySettings"]["control"][k] not in spec:
        wording.append(f"custodySettings.control.{k}: not in SPEC.md")
for w in wording: print("FAIL wording: " + w)
if not wording:
    print(f"OK   registry wording matches the provider documents ({len(registry['prompts'])} prompts, {len(caps)} capabilities)")
fails += len(wording)
# tools/check-dapp.js has a validator of its own, so that an author needs
# nothing but Node: it must give the verdict of the schema on every case.
import shutil, subprocess, tempfile
if shutil.which("node"):
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False) as f:
        json.dump({"ok": cases_ok, "bad": cases_bad}, f)
    r = subprocess.run(["node", str(root / "tools" / "check-dapp.js"), "--cases", f.name], capture_output=True, text=True)
    Path(f.name).unlink()
    diff = [l for l in (r.stdout + r.stderr).splitlines() if l.strip()]
    for l in diff: print("FAIL tools/check-dapp.js " + l)
    if not diff: print(f"OK   tools/check-dapp.js agrees with the schema on {len(cases_ok) + len(cases_bad)} cases")
    fails += len(diff)
else:
    print("SKIP tools/check-dapp.js against the cases: node is not installed")
print("FAILURES (incl. examples, registry files, wording):", fails)
