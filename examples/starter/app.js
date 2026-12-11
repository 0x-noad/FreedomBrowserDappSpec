// @ts-check
/// <reference path="../../types/dapp.d.ts" />
//
// Starter notes: a minimal complete Freedom dapp, written to be copied.
// One note is kept in a private file, one setting in the safe. Every state
// a dapp can be in has a line of its own; no error is retried in a loop.
// AUTHORING.md walks through this file.
//
// When you copy this folder, copy types/dapp.d.ts with it and point the
// reference line above at your copy.

'use strict';

/** What this dapp asks for. Each id is declared in freedom-manifest.json. */
const WANTED = /** @type {FreedomDapp.CapabilityRequest[]} */ ([
  { id: 'files:own' }, // the note: without it there is nothing to show
  { id: 'safe:store' }, // the text size: the dapp works without it
]);
const NOTE = 'note.md';
const SETTINGS = 'settings';

const stateLine = /** @type {HTMLElement} */ (document.getElementById('state'));
const addButton = /** @type {HTMLButtonElement} */ (document.getElementById('add'));
const app = /** @type {HTMLElement} */ (document.getElementById('app'));
const noteBox = /** @type {HTMLTextAreaElement} */ (document.getElementById('note'));
const saveButton = /** @type {HTMLButtonElement} */ (document.getElementById('save'));
const sizeSelect = /** @type {HTMLSelectElement} */ (document.getElementById('size'));
const quotaLine = /** @type {HTMLElement} */ (document.getElementById('quota'));

/** The CID of the note as last read or written here: the etag for the next save. */
let noteCid = '';
/** The note's text as last read or written here: the box differs while the user has unsaved typing. */
let noteText = '';
/** The note was deleted in Freedom while its text was on this page. */
let noteGone = false;
/** Whether this page listens for changes to its own files. */
let subscribed = false;
/** A save is on its way: its own change event is not news. */
let saving = false;

/** @param {string} text @param {{ add?: boolean, ready?: boolean }} [show] */
function setState(text, show = {}) {
  stateLine.textContent = text;
  addButton.hidden = !show.add;
  app.hidden = !show.ready;
}

/** @param {unknown} err */
const asError = (err) => /** @type {Partial<FreedomDapp.ProviderError>} */ (err || {});
/** The `data.reason` of a rejection, or ''. @param {unknown} err */
const reasonOf = (err) => String((asError(err).data || {}).reason || '');

/** A rejection as a line for the user. Nothing here is retried. @param {unknown} err */
function explain(err) {
  const { code, message } = asError(err);
  const reason = reasonOf(err);
  if (reason === 'sheet_busy') return 'Freedom is already asking you something. Answer it, then try again.';
  if (reason === 'navigated') return 'The page changed before you answered. Try again.';
  if (code === 4001) return 'You declined. Open the dApp label in the address bar to change your mind.';
  if (reason === 'update_pending') return 'An update of this dApp is waiting for your approval in Freedom.';
  if (reason === 'no_manifest') return 'Freedom found no valid freedom-manifest.json for this site.';
  if (reason === 'disabled') return 'This dApp is paused in Freedom.';
  if (reason === 'locked') return 'Unlock your identity in Freedom to continue.';
  if (reason === 'no_identity') return 'Create an identity in Freedom first.';
  if (reason === 'agent_custody') return 'Not available while Freedom Agent is in control of this tab.';
  if (code === 4100) return 'This dApp is not allowed to do that yet.';
  if (reason === 'file_too_large') return 'The note is too large to store.';
  if (code === 4300) return 'No room left: free some space in Freedom, then save again.';
  if (code === 4409) return 'The note was changed elsewhere since you opened it. Copy your text, then reload to see the other version.';
  if (code === 4900) return 'Storage is not available right now.';
  if (code === -32005) return 'Too many calls just now. Wait a moment.';
  return `Something went wrong${message ? `: ${message}` : ''}.`;
}

/** A number of bytes as Freedom writes one: "0 B", "3.4 KB", "1 GB". @param {number} bytes */
function size(bytes) {
  const units = ['B', 'KB', 'MB', 'GB'];
  let n = bytes;
  let unit = 0;
  while (n >= 1024 && unit < units.length - 1) {
    n /= 1024;
    unit += 1;
  }
  const shown = unit && n < 10 ? Math.round(n * 10) / 10 : Math.round(n);
  return `${shown} ${units[unit]}`;
}

let deciding = false;
let again = false;

/** Shows the state the dapp is in. Safe to call at any time: calls made while one runs are folded into one more. */
async function refresh() {
  if (deciding) {
    again = true;
    return;
  }
  deciding = true;
  try {
    do {
      again = false;
      await decide();
    } while (again);
  } catch (err) {
    // A failed read does not take away text that is already on the page.
    setState(explain(err), { ready: !app.hidden });
  } finally {
    deciding = false;
  }
}

async function decide() {
  const dapp = window.dapp;
  if (!dapp) return;

  // Discovery needs no grant: all three answer before the dapp is added.
  const [{ providers }, grant, manifest] = await Promise.all([
    dapp.getProviders(),
    dapp.getCapabilities(),
    dapp.getManifest().catch((err) => (reasonOf(err) === 'no_manifest' ? null : Promise.reject(err))),
  ]);

  const files = providers.find((p) => p.id === 'files');
  if (!files || !files.methods.includes('files_write')) {
    return setState('This browser does not offer what this dApp needs.');
  }
  if (files.status === 'unavailable') return setState('Storage is not available right now.');
  if (!manifest) return setState('Freedom found no valid freedom-manifest.json for this site.');
  if (manifest.pending === 'update') {
    return setState('An update of this dApp is waiting for your approval in Freedom.');
  }
  if (manifest.pending) return setState('Freedom has a notice about this dApp. Answer it in the dApps pane.');

  const row = (/** @type {string} */ id) => grant.capabilities.find((c) => c.id === id);
  const own = row('files:own');
  if (!own) {
    subscribed = false; // a revoke ends every subscription
    return grant.capabilities.length
      ? setState('This dApp may not store files. Press Add to ask again.', { add: true })
      : setState('Not added yet. Add this dApp to keep a note on this device.', { add: true });
  }
  if (!grant.enabled || !own.enabled) return setState('This dApp is paused in Freedom.');

  const safe = row('safe:store');
  await load(Boolean(grant.enabled && safe && safe.enabled));
}

/** Asks for the capabilities. Called from a click, never on load. */
async function add() {
  const dapp = window.dapp;
  if (!dapp) return;
  addButton.disabled = true;
  try {
    await dapp.requestCapabilities({ capabilities: WANTED });
    await refresh();
  } catch (err) {
    // A decline is remembered for this page: show it, and do not offer to ask again.
    const declined = asError(err).code === 4001 && !['sheet_busy', 'navigated'].includes(reasonOf(err));
    setState(explain(err), { add: !declined });
  } finally {
    addButton.disabled = false;
  }
}

/** Reads the note and, where it may, the setting. @param {boolean} hasSafe */
async function load(hasSafe) {
  const dapp = window.dapp;
  if (!dapp) return;
  let line = 'Ready.';

  // The note: a file. Files stay readable while the identity is locked.
  // After a browser launch the first call here shows Freedom's unlock prompt.
  try {
    const { cid } = await dapp.files.stat({ name: NOTE });
    noteGone = false;
    if (cid !== noteCid) {
      if (noteBox.value !== noteText) {
        // Unsaved typing is never replaced. The old CID stays, so Save answers 4409.
        line = 'The note was changed elsewhere. Your text is kept: copy it, then reload to see the other version.';
      } else {
        noteText = await dapp.files.readText({ name: NOTE });
        noteBox.value = noteText;
        noteCid = cid;
      }
    }
  } catch (err) {
    if (reasonOf(err) !== 'not_found') throw err;
    // No note yet, or the user deleted it in Freedom: the next save creates it.
    if (noteCid) noteGone = true;
    noteCid = '';
    noteText = '';
    // What is in the box is no longer stored anywhere: say so, and keep it.
    if (noteGone && noteBox.value) line = 'The note was deleted in Freedom. Your text is still here: Save to keep it.';
  }
  if (!subscribed) {
    // Changes by another tab of this dapp, or by the user in freedom://files.
    await dapp.files.subscribe({ author: 'self' });
    subscribed = true;
  }

  // The setting: in the safe, which the user may not have granted and which
  // is closed while the identity is locked. Asking first costs no prompt.
  // The note does not depend on it, so a failure here says nothing.
  sizeSelect.disabled = true;
  try {
    const { locked } = await dapp.getIdentityState();
    if (hasSafe && !locked) {
      const item = await dapp.safe.get({ key: SETTINGS });
      const value = item && item.kind === 'json' ? item.value : null;
      const size = value && typeof value === 'object' && !Array.isArray(value) ? value.size : null;
      if (typeof size === 'string') {
        sizeSelect.value = size;
        document.body.dataset.size = size;
      }
      sizeSelect.disabled = false;
    }
  } catch {
    // The text size stays as it is.
  }
  await showQuota();
  setState(line, { ready: true });
}

/** How much of the allowance is used. Public: it never prompts, and a failure says nothing. */
async function showQuota() {
  const dapp = window.dapp;
  if (!dapp) return;
  try {
    const quota = await dapp.files.getQuota();
    quotaLine.textContent = `${size(quota.used)} of ${size(quota.limit)} used`;
  } catch {
    // The line stays as it is.
  }
}

/** Saves the note. Called from a click, so that a prompt for more room can be shown. */
async function save() {
  const dapp = window.dapp;
  if (!dapp || saving) return;
  saving = true;
  saveButton.disabled = true;
  const text = noteBox.value;
  try {
    const entry = await dapp.files.write({
      name: NOTE,
      data: text,
      type: 'text/markdown',
      visibility: 'private', // only this dapp needs it; the default is shared
      // Write only over the bytes last seen here, or only if there is no note yet.
      ...(noteCid ? { ifMatch: noteCid } : { ifNoneMatch: /** @type {const} */ ('*') }),
    });
    noteCid = entry.cid;
    noteText = text;
    noteGone = false;
    await showQuota();
    setState('Saved.', { ready: true });
  } catch (err) {
    setState(explain(err), { ready: true });
  } finally {
    saving = false;
    saveButton.disabled = false;
  }
}

/** Saves the setting in the safe. */
async function saveSize() {
  const dapp = window.dapp;
  if (!dapp) return;
  document.body.dataset.size = sizeSelect.value;
  try {
    await dapp.safe.set({ key: SETTINGS, value: { size: sizeSelect.value } });
  } catch (err) {
    setState(explain(err), { ready: true });
  }
}

function start() {
  const dapp = window.dapp;
  if (!dapp) {
    // Not a dapp page here (another browser, an iframe, a private window).
    setState('Open this page in Freedom to keep your note.');
    return;
  }
  addButton.addEventListener('click', add);
  saveButton.addEventListener('click', save);
  sizeSelect.addEventListener('change', saveSize);

  // The user can change any of this at any time from Freedom's own pages.
  for (const event of /** @type {const} */ ([
    'capabilitiesChanged',
    'providersChanged',
    'identityChanged',
    'updatePending',
    'updateApplied',
  ])) {
    dapp.on(event, refresh);
  }
  // Fires for this tab's own saves too: those are not news.
  dapp.on('files:changed', (e) => {
    if (e.name === NOTE && !saving && (e.kind === 'deleted' || e.cid !== noteCid)) refresh();
  });

  refresh();
}

start();
