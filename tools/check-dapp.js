#!/usr/bin/env node
// Checks a dapp project before it ships: reads a folder as Freedom would
// read the site and says what is wrong with it (AUTHORING.md §7.2).
//
//   node tools/check-dapp.js <folder>            the whole project
//   node tools/check-dapp.js --manifest <file>   the manifest's shape alone
//   node tools/check-dapp.js --selftest
//   node tools/check-dapp.js --cases [file]      (the same verdict as the schema on
//                                               schemas/manifest-cases.json)
//
// FAIL is what Freedom would refuse or not show as you meant; WARN is what
// is allowed and probably not meant. Exit code 1 when anything failed.
//
// What it reads: freedom-manifest.json against the package's own schema
// (schemas/), the icon's bytes, the signature (tools/sign-manifest.js), and
// your .js and .html files for capability ids, wire method names and the
// `dapp.safe.` / `dapp.files.` sugar. The code check cannot follow a name
// built at run time: it is a net, not a proof. It cannot check an inline
// manifest on web3:// either.
//
// Node 18 or later; no dependency.

'use strict';

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { verifyManifest, signManifest } = require('./sign-manifest.js');

const PACKAGE = path.join(__dirname, '..');
const MANIFEST = 'freedom-manifest.json';
const MANIFEST_MAX = 8 * 1024; // SPEC.md §4.5
const ICON_MAX = 16 * 1024; // SPEC.md §4.4
const ICON_MIN_PX = 8;
const ICON_MAX_PX = 512;
const CAPABILITIES_MAX = 64; // SPEC.md §4.5
const OPENED = new Set(['https', 'bzz', 'ipfs', 'ipns', 'web3', 'rad']); // SPEC.md §4.2
const CODE = new Set(['.js', '.mjs', '.cjs', '.ts', '.jsx', '.tsx', '.html', '.htm']);
const SKIP = new Set(['node_modules', 'dist-types']);

// ---- a JSON Schema validator for the keywords the package's schemas use ----

const ANNOTATIONS = new Set(['$schema', '$id', '$defs', '$comment', 'title', 'description', 'format']);
const KEYWORDS = new Set([
  '$ref', 'type', 'const', 'required', 'properties', 'additionalProperties', 'anyOf', 'not',
  'pattern', 'minLength', 'maxLength', 'minProperties', 'propertyNames', 'dependentRequired',
]);

function loadSchemas(dir = path.join(PACKAGE, 'schemas')) {
  const byId = new Map();
  const files = [path.join(dir, 'freedom-manifest-2.schema.json')];
  for (const f of fs.readdirSync(path.join(dir, 'providers'))) {
    if (f.endsWith('.schema.json')) files.push(path.join(dir, 'providers', f));
  }
  let main = null;
  for (const f of files) {
    const schema = JSON.parse(fs.readFileSync(f, 'utf8'));
    if (typeof schema.$id !== 'string') throw new Error(`${f}: no $id`);
    assertKnown(schema, f);
    byId.set(schema.$id, schema);
    if (f === files[0]) main = schema;
  }
  return { main, byId };
}

/** A schema that uses a keyword this validator does not know must stop the tool, not pass. */
function assertKnown(schema, where) {
  if (schema === null || typeof schema !== 'object' || Array.isArray(schema)) return;
  for (const [k, v] of Object.entries(schema)) {
    if (!ANNOTATIONS.has(k) && !KEYWORDS.has(k)) {
      throw new Error(`${where}: schema keyword "${k}" is not one this tool knows; update tools/check-dapp.js`);
    }
    if (k === 'properties' || k === '$defs') for (const s of Object.values(v)) assertKnown(s, where);
    else if (k === 'anyOf') for (const s of v) assertKnown(s, where);
    else if (k === 'not' || k === 'propertyNames' || (k === 'additionalProperties' && typeof v === 'object')) assertKnown(v, where);
  }
}

function resolveRef(ref, root, byId) {
  const [file, pointer = ''] = ref.split('#');
  let target = root;
  if (file) {
    const id = new URL(file, root.$id).href;
    target = byId.get(id);
    if (!target) throw new Error(`schema $ref to an unknown schema: ${ref}`);
  }
  let node = target;
  for (const part of pointer.split('/').filter(Boolean)) {
    node = node[part.replace(/~1/g, '/').replace(/~0/g, '~')];
    if (node === undefined) throw new Error(`schema $ref leads nowhere: ${ref}`);
  }
  return { schema: node, root: target };
}

const isObject = (v) => v !== null && typeof v === 'object' && !Array.isArray(v);
/** An own property: a manifest may name a field `constructor` or `toString`. */
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const typeOf = (v) => (v === null ? 'null' : Array.isArray(v) ? 'array' : typeof v);
const lengthOf = (s) => Array.from(s).length; // code points, as JSON Schema counts

/** Collects `{ at, message }` for everything `value` breaks in `schema`. */
function validate(schema, value, at, root, byId, errors) {
  const say = (message) => errors.push({ at, message });
  if (schema.$ref) {
    const r = resolveRef(schema.$ref, root, byId);
    validate(r.schema, value, at, r.root, byId, errors);
  }
  if (schema.type) {
    const t = typeOf(value);
    const ok = schema.type === t || (schema.type === 'integer' && Number.isInteger(value));
    if (!ok) {
      say(`must be ${/^[aeio]/.test(schema.type) ? 'an' : 'a'} ${schema.type}, and is ${/^[aeio]/.test(t) ? 'an' : 'a'} ${t}`);
      return;
    }
  }
  if ('const' in schema && value !== schema.const) say(`must be ${JSON.stringify(schema.const)}`);
  if (typeof value === 'string') {
    const n = lengthOf(value);
    if (schema.maxLength !== undefined && n > schema.maxLength) say(`is ${n} characters; at most ${schema.maxLength} are allowed`);
    if (schema.minLength !== undefined && n < schema.minLength) say(n === 0 ? 'must not be empty' : `is ${n} characters; at least ${schema.minLength} are needed`);
    if (schema.pattern !== undefined && !new RegExp(schema.pattern, 'u').test(value)) say(`is not in the form allowed here (${JSON.stringify(value.length > 60 ? `${value.slice(0, 57)}…` : value)})`);
  }
  if (isObject(value)) {
    const keys = Object.keys(value);
    for (const k of schema.required || []) if (!has(value, k)) say(`"${k}" is missing`);
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) say('must not be empty');
    for (const [k, needs] of Object.entries(schema.dependentRequired || {})) {
      if (has(value, k)) for (const n of needs) if (!has(value, n)) say(`"${k}" needs "${n}" beside it`);
    }
    for (const k of keys) {
      const child = at ? `${at}.${k}` : k;
      if (schema.propertyNames) {
        const e = [];
        validate(schema.propertyNames, k, child, root, byId, e);
        if (e.length) errors.push({ at: child, message: 'is not a name allowed here' });
      }
      if (schema.properties && has(schema.properties, k)) {
        validate(schema.properties[k], value[k], child, root, byId, errors);
      } else if (schema.additionalProperties === false) {
        errors.push({ at: child, message: 'is not a field allowed here (a typo makes the manifest invalid)' });
      } else if (isObject(schema.additionalProperties)) {
        validate(schema.additionalProperties, value[k], child, root, byId, errors);
      }
    }
  }
  if (schema.anyOf) {
    const fits = schema.anyOf.some((s) => {
      const e = [];
      validate(s, value, at, root, byId, e);
      return e.length === 0;
    });
    if (!fits) say('is in none of the forms allowed here');
  }
  if (schema.not) {
    const e = [];
    validate(schema.not, value, at, root, byId, e);
    if (e.length === 0) say('is a value not allowed here');
  }
}

function validateManifest(manifest, schemas = loadSchemas()) {
  const errors = [];
  validate(schemas.main, manifest, '', schemas.main, schemas.byId, errors);
  return errors;
}

// ---- the icon's bytes -------------------------------------------------------

/** `{ format, width, height }` from the image's own header, or null. */
function readImage(b) {
  if (b.length >= 24 && b.readUInt32BE(0) === 0x89504e47 && b.readUInt32BE(4) === 0x0d0a1a0a) {
    return { format: 'png', width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  }
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) return { format: 'jpeg', width: 0, height: 0 };
      const marker = b[i + 1];
      if (marker === 0xff) { i += 1; continue; }
      if (marker >= 0xd0 && marker <= 0xd9) { i += 2; continue; }
      const size = b.readUInt16BE(i + 2);
      const sof = marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc;
      if (sof) return { format: 'jpeg', width: b.readUInt16BE(i + 7), height: b.readUInt16BE(i + 5) };
      i += 2 + size;
    }
    return { format: 'jpeg', width: 0, height: 0 };
  }
  if (b.length >= 30 && b.toString('latin1', 0, 4) === 'RIFF' && b.toString('latin1', 8, 12) === 'WEBP') {
    const chunk = b.toString('latin1', 12, 16);
    if (chunk === 'VP8 ') return { format: 'webp', width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
    if (chunk === 'VP8L') {
      const bits = b.readUInt32LE(21);
      return { format: 'webp', width: (bits & 0x3fff) + 1, height: ((bits >>> 14) & 0x3fff) + 1 };
    }
    if (chunk === 'VP8X') return { format: 'webp', width: b.readUIntLE(24, 3) + 1, height: b.readUIntLE(27, 3) + 1 };
    return { format: 'webp', width: 0, height: 0 };
  }
  return null;
}

const EXTENSIONS = { '.png': 'png', '.jpg': 'jpeg', '.jpeg': 'jpeg', '.webp': 'webp' };

// ---- what the code uses -----------------------------------------------------

const REGEX_AFTER = new Set(['return', 'typeof', 'case', 'do', 'else', 'in', 'of', 'void', 'delete', 'throw', 'new', 'yield', 'await']);

/**
 * JavaScript with its comments taken out. Strings, templates and regular
 * expressions are kept as they are, so that a `//` or a quote inside one
 * hides nothing after it.
 */
function stripComments(src) {
  let out = '';
  let i = 0;
  /** Whether a `/` here starts a regular expression: by what stands before it. */
  const regexHere = () => {
    const before = out.trimEnd();
    if (!before) return true;
    const last = before[before.length - 1];
    if ('(,=:[!&|?{};+-*%<>~^'.includes(last)) return true;
    const word = /[A-Za-z_$][\w$]*$/.exec(before);
    return Boolean(word && REGEX_AFTER.has(word[0]));
  };
  while (i < src.length) {
    const c = src[i];
    const d = src[i + 1];
    if (c === '"' || c === "'" || c === '`') {
      let j = i + 1;
      while (j < src.length && src[j] !== c && (c === '`' || src[j] !== '\n')) j += src[j] === '\\' ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
    } else if (c === '/' && d === '/') {
      while (i < src.length && src[i] !== '\n') i += 1;
    } else if (c === '/' && d === '*') {
      const end = src.indexOf('*/', i + 2);
      i = end < 0 ? src.length : end + 2;
      out += ' ';
    } else if (c === '/' && regexHere()) {
      let j = i + 1;
      let inClass = false;
      while (j < src.length && src[j] !== '\n' && (inClass || src[j] !== '/')) {
        if (src[j] === '\\') j += 1;
        else if (src[j] === '[') inClass = true;
        else if (src[j] === ']') inClass = false;
        j += 1;
      }
      out += src.slice(i, j + 1);
      i = j + 1;
    } else {
      out += c;
      i += 1;
    }
  }
  return out;
}

/** The script of an HTML page: its inline `<script>` bodies and its `on…=""` handlers, comments out. */
function scriptOf(html) {
  const parts = [];
  const page = html.replace(/<!--[\s\S]*?-->/g, ' ');
  for (const m of page.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    if (/\bsrc\s*=/.test(m[1]) || /\btype\s*=\s*["']?[^"'>\s]*json/i.test(m[1])) continue;
    parts.push(stripComments(m[2]));
  }
  for (const m of page.matchAll(/\son[a-z]+\s*=\s*(?:"([^"]*)"|'([^']*)')/gi)) parts.push(m[1] || m[2] || '');
  return parts.join('\n;\n');
}

/** The code files under `dir`, and the entries that could not be looked at. */
function listCode(dir, found = { files: [], skipped: [] }) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    found.skipped.push(dir);
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.') || SKIP.has(entry.name)) continue;
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) listCode(p, found);
    else if (CODE.has(path.extname(entry.name).toLowerCase()) && !entry.name.endsWith('.d.ts')) {
      // A link is followed only to a file; a broken or looping one is named and left.
      try {
        const stat = fs.statSync(p);
        if (stat.isFile() && stat.size <= 4 * 1024 * 1024) found.files.push(p);
        else if (stat.isFile()) found.skipped.push(p);
      } catch {
        found.skipped.push(p);
      }
    }
  }
  return found;
}

const NAME = '[A-Za-z_$][\\w$]*';
const GLOBALS = '(?:window|globalThis|self)';

/** The names a file gives to `what` (`dapp`, `dapp.files`, `window.swarm` …), `seed` among them. */
function aliases(text, seed, source) {
  const names = new Set(seed);
  for (const m of text.matchAll(new RegExp(`(?:const|let|var)\\s+(${NAME})\\s*=\\s*(?:${source})(?![\\w$.(])`, 'g'))) names.add(m[1]);
  return names;
}

const group = (names) => `(?:${[...names].map((n) => n.replace(/\$/g, '\\$')).join('|')})`;

/**
 * What the project's code names: capability ids as quoted strings, and the
 * wire methods it calls, as `method: '<name>'` or through the sugar on
 * `window.dapp` and on the names the file gives it. Each with the first file
 * it was seen in. A call on anything else called `files` or `safe` is not
 * counted: this errs towards seeing less.
 */
function scanCode(dir, registry) {
  const ids = new Map();
  const methods = new Map();
  const known = new Set();
  for (const c of registry.capabilities) for (const m of c.methods) known.add(m);
  for (const p of Object.values(registry.providers)) for (const m of p.publicMethods || []) known.add(m);
  const capabilityIds = registry.capabilities.map((c) => c.id);
  const { files, skipped } = listCode(dir);
  let read = 0;
  for (const file of files) {
    let raw;
    try {
      raw = fs.readFileSync(file, 'utf8');
    } catch {
      skipped.push(file);
      continue;
    }
    read += 1;
    const text = /\.html?$/i.test(file) ? scriptOf(raw) : stripComments(raw);
    const rel = path.relative(dir, file);
    const see = (m) => { if (known.has(m) && !methods.has(m)) methods.set(m, rel); };
    for (const id of capabilityIds) {
      if (new RegExp(`['"\`]${id}['"\`]`).test(text) && !ids.has(id)) ids.set(id, rel);
    }
    // The wire: request({ method: 'files_list', … }).
    for (const m of text.matchAll(/\bmethod\s*:\s*['"`]((?:safe|files|swarm|radicle)_[A-Za-z]+)['"`]/g)) see(m[1]);

    // The sugar on window.dapp: dapp.files.write(…), and files.write(…) after `const files = dapp.files`.
    const dapp = aliases(text, ['dapp'], `(?:${GLOBALS}\\s*\\??\\.\\s*)?dapp`);
    const root = `(?<![\\w$])${group(dapp)}`;
    for (const provider of ['safe', 'files']) {
      const own = aliases(text, [], `${root}\\s*\\??\\.\\s*${provider}`);
      // const { files, safe: store } = window.dapp
      for (const m of text.matchAll(new RegExp(`\\{([^}]*)\\}\\s*=\\s*(?:${GLOBALS}\\s*\\??\\.\\s*)?${group(dapp)}(?![\\w$.(])`, 'g'))) {
        const picked = new RegExp(`(?:^|,)\\s*${provider}\\s*(?::\\s*(${NAME}))?\\s*(?:,|$)`).exec(m[1]);
        if (picked) own.add(picked[1] || provider);
      }
      const verb = (v) => see(`${provider}_${v === 'readText' ? 'read' : v}`);
      for (const m of text.matchAll(new RegExp(`${root}\\s*\\??\\.\\s*${provider}\\s*\\??\\.\\s*([A-Za-z]+)\\s*\\(`, 'g'))) verb(m[1]);
      if (own.size) for (const m of text.matchAll(new RegExp(`(?<![\\w$.])${group(own)}\\s*\\??\\.\\s*([A-Za-z]+)\\s*\\(`, 'g'))) verb(m[1]);
    }
    // The shipped globals: window.swarm.publishData(…), and the names the file gives them.
    for (const provider of ['swarm', 'radicle']) {
      const own = aliases(text, [], `${GLOBALS}\\s*\\??\\.\\s*${provider}`);
      for (const m of text.matchAll(new RegExp(`${GLOBALS}\\s*\\??\\.\\s*${provider}\\s*\\??\\.\\s*([A-Za-z]+)\\s*\\(`, 'g'))) see(`${provider}_${m[1]}`);
      if (own.size) for (const m of text.matchAll(new RegExp(`(?<![\\w$.])${group(own)}\\s*\\??\\.\\s*([A-Za-z]+)\\s*\\(`, 'g'))) see(`${provider}_${m[1]}`);
    }
  }
  return { ids, methods, files: read, skipped };
}

// ---- the report -------------------------------------------------------------

function checkProject(dir, out = console.log) {
  const result = { failures: 0, warnings: 0 };
  const ok = (m) => out(`OK   ${m}`);
  const warn = (m) => { result.warnings += 1; out(`WARN ${m}`); };
  const fail = (m) => { result.failures += 1; out(`FAIL ${m}`); };
  const registry = JSON.parse(fs.readFileSync(path.join(PACKAGE, 'registry.json'), 'utf8'));

  // 1. the manifest is there, is JSON, and is small enough
  const file = path.join(dir, MANIFEST);
  if (!fs.existsSync(file)) {
    fail(`no ${MANIFEST} at the root of ${dir}: without it the site is not a dapp (it is not looked for under /.well-known/)`);
    return result;
  }
  let bytes;
  try {
    bytes = fs.readFileSync(file);
  } catch (err) {
    fail(`${MANIFEST} could not be read (${err.code || err.message})`);
    return result;
  }
  if (bytes.length > MANIFEST_MAX) fail(`${MANIFEST} is ${bytes.length} bytes; the served file may be at most ${MANIFEST_MAX} (8 KiB)`);
  let manifest;
  try {
    manifest = JSON.parse(bytes.toString('utf8'));
  } catch (err) {
    fail(`${MANIFEST} is not JSON: ${err.message}`);
    return result;
  }

  // 2. its shape
  const errors = validateManifest(manifest);
  for (const e of errors) fail(`${MANIFEST}: ${e.at || 'the manifest'} ${e.message}`);
  if (!isObject(manifest)) return result;
  const blocks = isObject(manifest.capabilities) ? manifest.capabilities : {};
  const declared = [];
  for (const [provider, rows] of Object.entries(blocks)) {
    if (isObject(rows)) for (const name of Object.keys(rows)) declared.push(`${provider}:${name}`);
    if (!has(registry.providers, provider)) {
      warn(`capabilities.${provider}: not a provider of this specification; Freedom shows its rows as ungrantable`);
    }
  }
  if (declared.length > CAPABILITIES_MAX) fail(`${declared.length} capabilities declared; at most ${CAPABILITIES_MAX} are allowed`);
  if (!errors.length) ok(`${MANIFEST}: valid, ${bytes.length} bytes, ${declared.length} ${declared.length === 1 ? 'capability' : 'capabilities'} declared${declared.length ? ` (${declared.join(', ')})` : ''}`);
  if (typeof manifest.minSpecVersion === 'string' && Number(manifest.minSpecVersion) > Number(registry.specVersion)) {
    warn(`minSpecVersion is ${manifest.minSpecVersion}; this specification is version ${registry.specVersion}, so every user would be told the dapp needs a newer Freedom`);
  }

  // 3. the icon
  if (typeof manifest.icon === 'string') {
    if (manifest.icon.startsWith('data:')) {
      fail('icon is a data: URI; in a served manifest it must be a relative path (a data: URI is for an inline manifest on web3://)');
    } else {
      // A relative URL: its query is not part of the file's name, and it may be percent-encoded.
      let iconPath = manifest.icon.split(/[?#]/)[0];
      try {
        iconPath = decodeURIComponent(iconPath);
      } catch {
        // kept as written
      }
      const iconFile = path.resolve(dir, iconPath);
      let icon = null;
      try {
        if (fs.statSync(iconFile).isFile()) icon = fs.readFileSync(iconFile);
      } catch {
        // not there, or not readable
      }
      if (!iconFile.startsWith(path.resolve(dir) + path.sep)) {
        fail(`icon "${manifest.icon}" is outside the site`);
      } else if (!icon) {
        fail(`icon "${manifest.icon}" is not in the site; Freedom would show a monogram of the name instead`);
      } else {
        const image = readImage(icon);
        const wanted = EXTENSIONS[path.extname(iconFile).toLowerCase()];
        const before = result.failures;
        if (!image) fail(`icon "${manifest.icon}" is not a PNG, JPEG or WebP image (SVG is not accepted); Freedom would show a monogram instead`);
        else {
          if (wanted && wanted !== image.format) fail(`icon "${manifest.icon}" is named as ${wanted} and its bytes are ${image.format}`);
          if (!image.width || !image.height) fail(`icon "${manifest.icon}": its size could not be read from the file`);
          else if ([image.width, image.height].some((n) => n < ICON_MIN_PX || n > ICON_MAX_PX)) {
            fail(`icon "${manifest.icon}" is ${image.width} × ${image.height} px; each side must be ${ICON_MIN_PX} to ${ICON_MAX_PX}`);
          }
        }
        if (icon.length > ICON_MAX) fail(`icon "${manifest.icon}" is ${icon.length} bytes; at most ${ICON_MAX} (16 KiB) are allowed`);
        if (image && result.failures === before) ok(`icon: ${image.format}, ${image.width} × ${image.height} px, ${icon.length} bytes`);
      }
    }
  }

  // 4. the signature
  if (typeof manifest.publicKey === 'string' || typeof manifest.signature === 'string' || manifest.rotation !== undefined) {
    let verdict;
    try {
      verdict = verifyManifest(manifest);
    } catch {
      verdict = { ok: false, reason: 'verify_failed' };
    }
    if (verdict.ok) ok(`signed by ${verdict.publicKey}${verdict.rotatedFrom ? `, rotated from ${verdict.rotatedFrom}` : ''}`);
    else fail(`the signature does not verify (${verdict.reason}): sign the file again with tools/sign-manifest.js after your last edit`);
  } else {
    warn('not signed: users see "This dApp is not signed by its author.", and adding a signature after anyone has added the dapp makes them start again empty (AUTHORING.md §2.3)');
  }

  // 5. the links Freedom opens
  const urls = [['homepage', manifest.homepage], ['author.url', manifest.author && manifest.author.url], ['releaseNote.url', manifest.releaseNote && manifest.releaseNote.url], ['source', manifest.source]];
  for (const [name, url] of urls) {
    if (typeof url !== 'string') continue;
    const scheme = (/^([a-z][a-z0-9+.-]*):/.exec(url) || [])[1];
    if (scheme && !OPENED.has(scheme)) warn(`${name} is a ${scheme}: address; Freedom shows it as text and does not open it`);
  }

  // 6. what the code uses, against what the manifest declares
  if (!fs.existsSync(path.join(dir, 'index.html'))) warn('no index.html at the root of the site');
  const used = scanCode(dir, registry);
  for (const p of used.skipped) warn(`${path.relative(dir, p) || '.'} could not be read (a broken link, no permission, or over 4 MB), so it was not checked`);
  if (!used.files) {
    warn('no .js or .html file found, so what the code uses was not checked');
    return result;
  }
  const before = result.failures;
  for (const [id, where] of used.ids) {
    if (!declared.includes(id)) fail(`${where} names the capability ${id}, which the manifest does not declare: asking for it rejects 4100 not_in_manifest`);
  }
  const unlockedBy = new Map();
  for (const c of registry.capabilities) for (const m of c.methods) unlockedBy.set(m, [...(unlockedBy.get(m) || []), c.id]);
  const needed = new Set();
  for (const [method, where] of used.methods) {
    const any = unlockedBy.get(method);
    if (!any) continue; // a public method
    for (const id of any) needed.add(id);
    if (!any.some((id) => declared.includes(id))) {
      fail(`${where} calls ${method}, which needs ${any.join(' or ')}; the manifest declares ${any.length > 1 ? 'neither' : 'no such capability'}, so it can never be granted`);
    }
  }
  for (const id of declared) {
    if (registry.capabilities.some((c) => c.id === id) && !used.ids.has(id) && !needed.has(id)) {
      warn(`the manifest declares ${id}, and nothing in the code was seen to use it`);
    }
  }
  if (result.failures === before) ok(`code: ${used.files} ${used.files === 1 ? 'file' : 'files'} read; every capability and method seen is declared`);
  return result;
}

// ---- self-test ---------------------------------------------------------------

function png(width, height, pad = 0) {
  const b = Buffer.alloc(33 + pad);
  b.writeUInt32BE(0x89504e47, 0); b.writeUInt32BE(0x0d0a1a0a, 4);
  b.writeUInt32BE(13, 8); b.write('IHDR', 12, 'latin1');
  b.writeUInt32BE(width, 16); b.writeUInt32BE(height, 20);
  return b;
}

function selftest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'check-dapp-'));
  const base = {
    schema: 'freedom-manifest/2', name: 'Test', description: 'A test dapp.', icon: './icon.png', version: '1.0.0',
    capabilities: { safe: { store: { why: 'Keeps a setting.' } } },
  };
  const page = '<!doctype html><script src="./app.js"></script>';
  const app = "const d = window.dapp; d.requestCapabilities({ capabilities: [{ id: 'safe:store' }] }); d.safe.get({ key: 'k' });\n";
  let n = 0;
  let wrong = 0;
  /** Builds a project, runs the check, and looks for each expected line. */
  function run(name, edit, expect, { failures }) {
    const dir = path.join(tmp, String(n += 1));
    fs.mkdirSync(dir);
    const files = { [MANIFEST]: JSON.stringify(base, null, 2), 'icon.png': png(32, 32), 'index.html': page, 'app.js': app };
    edit(files);
    for (const [f, content] of Object.entries(files)) {
      if (f === 'link') fs.symlinkSync(path.join(dir, 'nowhere.js'), path.join(dir, content));
      else if (f === 'mkdir') fs.mkdirSync(path.join(dir, content));
      else if (content !== null) fs.writeFileSync(path.join(dir, f), content);
    }
    const lines = [];
    const result = checkProject(dir, (l) => lines.push(l));
    const missing = expect.filter((e) => !lines.some((l) => l.includes(e)));
    const good = !missing.length && (failures ? result.failures > 0 : result.failures === 0);
    if (!good) {
      wrong += 1;
      console.log(`selftest FAILED: ${name}${missing.length ? `; no line with ${JSON.stringify(missing)}` : ''}\n  ${lines.join('\n  ')}`);
    }
  }
  const json = (edit) => (files) => { const m = JSON.parse(files[MANIFEST]); edit(m); files[MANIFEST] = JSON.stringify(m, null, 2); };

  run('a good project', () => {}, ['OK   freedom-manifest.json', 'OK   icon', 'WARN not signed', 'OK   code'], { failures: false });
  run('a signed project', json((m) => Object.assign(m, signManifest(m, Buffer.alloc(32, 7)))), ['OK   signed by z'], { failures: false });
  run('edited after signing', json((m) => { Object.assign(m, signManifest(m, Buffer.alloc(32, 7))); m.version = '1.0.1'; }), ['does not verify'], { failures: true });
  run('no manifest', (f) => { f[MANIFEST] = null; }, ['no freedom-manifest.json'], { failures: true });
  run('not JSON', (f) => { f[MANIFEST] = '{ "schema": '; }, ['is not JSON'], { failures: true });
  run('over 8 KiB', (f) => { f[MANIFEST] += ' '.repeat(9000); }, ['at most 8192'], { failures: true });
  run('an unknown field', json((m) => { m.quota = 1; }), ['quota is not a field allowed here'], { failures: true });
  run('a missing field', json((m) => { delete m.version; }), ['"version" is missing'], { failures: true });
  run('a why too long', json((m) => { m.capabilities.safe.store.why = 'x'.repeat(141); }), ['capabilities.safe.store.why is 141 characters'], { failures: true });
  run('a capability its provider does not have', json((m) => { m.capabilities.files = { everything: { why: 'x' } }; }), ['capabilities.files.everything is not a field allowed here'], { failures: true });
  run('an unknown provider', json((m) => { m.capabilities.mail = { inbox: { why: 'x' } }; }), ['WARN capabilities.mail'], { failures: false });
  run('the core prefix as a provider', json((m) => { m.capabilities.dapp = { x: { why: 'x' } }; }), ['capabilities.dapp is not a name allowed here'], { failures: true });
  run('a signature with no key', json((m) => { m.signature = `z${'3'.repeat(88)}`; }), ['"signature" needs "publicKey" beside it'], { failures: true });
  run('an icon that is missing', (f) => { f['icon.png'] = null; }, ['is not in the site'], { failures: true });
  run('an SVG icon', (f) => { f['icon.png'] = '<svg xmlns="http://www.w3.org/2000/svg"/>'; }, ['is not a PNG, JPEG or WebP'], { failures: true });
  run('an icon too large in pixels', (f) => { f['icon.png'] = png(1024, 1024); }, ['1024 × 1024 px'], { failures: true });
  run('an icon too large in bytes', (f) => { f['icon.png'] = png(64, 64, 17000); }, ['at most 16384'], { failures: true });
  run('a data: icon in a served manifest', json((m) => { m.icon = 'data:image/png;base64,iVBORw0KGgo='; }), ['icon is a data: URI'], { failures: true });
  run('an icon path that leaves the site', json((m) => { m.icon = '../icon.png'; }), ['icon is in none of the forms'], { failures: true });
  run('a capability asked for and not declared', (f) => { f['app.js'] += " d.requestCapabilities({ capabilities: [{ id: 'files:own' }] });"; }, ['names the capability files:own'], { failures: true });
  run('a method called and not declared', (f) => { f['app.js'] += " d.files.write({ name: 'a', data: 'b', type: 'text/plain' });"; }, ['calls files_write, which needs files:own'], { failures: true });
  run('a wire method called and not declared', (f) => { f['app.js'] += " d.request({ method: 'files_list', params: { author: 'self' } });"; }, ['calls files_list, which needs files:own or files:read'], { failures: true });
  run('a method named in a comment only', (f) => { f['app.js'] += "\n// later: d.files.write(...) and 'files:own'\n/* files_copy */"; }, ['OK   code'], { failures: false });
  run('a public method needs nothing', (f) => { f['app.js'] += ' d.files.getQuota();'; }, ['OK   code'], { failures: false });
  run('a capability declared and never used', json((m) => { m.capabilities.files = { read: { why: 'x' } }; }), ['WARN the manifest declares files:read'], { failures: false });
  run('a link Freedom does not open', json((m) => { m.homepage = 'ftp://example.org/x'; }), ['WARN homepage is a ftp: address'], { failures: false });
  run('a field named as a built-in', json((m) => { m.toString = 'x'; m.constructor = 1; }), ['toString is not a field allowed here', 'constructor is not a field allowed here'], { failures: true });
  run('a capability named as a built-in', json((m) => { m.capabilities.safe.toString = { why: 'x' }; }), ['capabilities.safe.toString is not a field allowed here'], { failures: true });
  run('a provider named as a built-in', json((m) => { m.capabilities.constructor = { x: { why: 'x' } }; }), ['WARN capabilities.constructor'], { failures: false });
  run('other things called files and safe', (f) => { f['app.js'] += " const files = new Set(); files.delete(1); const safe = new Map(); safe.set(1, 2); this.files.read(); input.files.item(0); const files_list = 1; function safe_get() {} document.getElementById('files_list');"; }, ['OK   code'], { failures: false });
  run('the sugar by another name', (f) => { f['app.js'] += " const store = d.files; store.write({ name: 'a', data: 'b', type: 'text/plain' });"; }, ['calls files_write, which needs files:own'], { failures: true });
  run('the sugar by an alias of dapp', (f) => { f['app.js'] = "const dapp = window.dapp; const files = dapp.files; files.write({});"; }, ['calls files_write, which needs files:own'], { failures: true });
  run('the sugar picked out of dapp', (f) => { f['app.js'] = "const { files: store } = window.dapp; store.copy({});"; }, ['calls files_copy, which needs files:own or files:read'], { failures: true });
  run('a regular expression with // in it', (f) => { f['app.js'] = "var u=/^https?:\\/\\//.test(location.href);window.dapp.files.write({});"; }, ['calls files_write'], { failures: true });
  run('a regular expression with /* in it', (f) => { f['app.js'] = "var t = s.replace(/\\/*$/, '');\nwindow.dapp.files.write({});"; }, ['calls files_write'], { failures: true });
  run('a page with an address before its script', (f) => { f['index.html'] = '<p>See https://example.org</p><script>window.dapp.files.write({})</script>'; f['app.js'] = null; }, ['index.html calls files_write'], { failures: true });
  run('a call in an HTML comment', (f) => { f['index.html'] = '<!-- window.dapp.files.write( --><ul id="files_list"></ul>' + f['index.html']; }, ['OK   code'], { failures: false });
  run('a broken link among the code', (f) => { f.link = 'x.js'; }, ['WARN x.js could not be read'], { failures: false });
  run('a manifest that is a folder', (f) => { f[MANIFEST] = null; f.mkdir = MANIFEST; }, ['could not be read'], { failures: true });
  run('an icon with a query and an escape', (f) => { f['my icon.png'] = f['icon.png']; const m = JSON.parse(f[MANIFEST]); m.icon = './my%20icon.png?v=2'; f[MANIFEST] = JSON.stringify(m); }, ['OK   icon'], { failures: false });
  run('a swarm method through the global', (f) => { f['app.js'] += " window.swarm.publishData({ data: 'x', contentType: 'text/plain' });"; }, ['calls swarm_publishData, which needs swarm:publish'], { failures: true });

  fs.rmSync(tmp, { recursive: true, force: true });
  // And the schema's own cases, where this copy of the tool has them beside it.
  let shared = 0;
  if (fs.existsSync(CASES)) {
    const judged = judgeCases(CASES);
    for (const w of judged) console.log(`selftest FAILED: schemas/manifest-cases.json: ${w}`);
    wrong += judged.length;
    const all = JSON.parse(fs.readFileSync(CASES, 'utf8'));
    shared = Object.keys(all.accept).length + Object.keys(all.reject).length;
  }
  console.log(wrong ? `selftest: ${wrong} of ${n + shared} cases wrong` : `selftest ok: ${n} cases${shared ? `, and the schema's ${shared}` : ''}`);
  return wrong ? 1 : 0;
}

// ---- CLI ---------------------------------------------------------------------

function usage(code) {
  console.log('usage: node tools/check-dapp.js <folder>\n       node tools/check-dapp.js --manifest <file>\n       node tools/check-dapp.js --selftest');
  process.exit(code);
}

/** schemas/manifest-cases.json: the manifests the schema must accept and must reject. */
const CASES = path.join(PACKAGE, 'schemas', 'manifest-cases.json');

/** The cases of `file`, { accept, reject }, this validator judges otherwise than the schema does. */
function judgeCases(file) {
  const cases = JSON.parse(fs.readFileSync(file, 'utf8'));
  const wrong = [];
  for (const [name, m] of Object.entries(cases.accept)) if (validateManifest(m).length) wrong.push(`refuses "${name}"`);
  for (const [name, m] of Object.entries(cases.reject)) if (!validateManifest(m).length) wrong.push(`accepts "${name}"`);
  return wrong;
}

module.exports = { checkProject, validateManifest, judgeCases, readImage, scanCode, stripComments, loadSchemas };

if (require.main === module) {
  const argv = process.argv.slice(2);
  if (!argv.length || argv[0] === '--help' || argv[0] === '-h') usage(argv.length ? 0 : 2);
  if (argv[0] === '--selftest') process.exit(selftest());
  if (argv[0] === '--cases') {
    const wrong = judgeCases(argv[1] || CASES);
    for (const w of wrong) console.log(w);
    process.exit(wrong.length ? 1 : 0);
  }
  if (argv[0] === '--manifest') {
    if (!argv[1]) usage(2);
    let manifest;
    try {
      manifest = JSON.parse(fs.readFileSync(argv[1], 'utf8'));
    } catch (err) {
      console.log(`FAIL ${argv[1]}: ${err.message}`);
      process.exit(1);
    }
    const errors = validateManifest(manifest);
    for (const e of errors) console.log(`FAIL ${e.at || 'the manifest'} ${e.message}`);
    if (!errors.length) console.log(`OK   ${argv[1]}: a valid freedom-manifest/2`);
    process.exit(errors.length ? 1 : 0);
  }
  if (argv[0].startsWith('-')) usage(2);
  const dir = path.resolve(argv[0]);
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) {
    console.log(`FAIL ${argv[0]} is not a folder`);
    process.exit(1);
  }
  const result = checkProject(dir);
  console.log(`FAILURES (dapp): ${result.failures}; warnings: ${result.warnings}`);
  process.exit(result.failures ? 1 : 0);
}
