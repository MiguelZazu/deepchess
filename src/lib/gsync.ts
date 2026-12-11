// Sync of everything the app keeps on the device through the user's own Google Drive, in the app's
// private folder of their Drive ("appDataFolder"). There is no server of ours: the browser talks to
// Google directly with a token the user grants (OAuth, scope drive.appdata: the app only sees its
// own files).
//
// Sign-in goes through a full-page redirect instead of a popup: the page is cross-origin isolated
// (COOP same-origin, for the multi-threaded engine), which cuts the link between a page and its
// popups. Google sends the user back with the token in the address (#access_token=…).
//
// What is synced:
// - every "dc:*" key of localStorage (progress, repertoire, accounts, settings…) inside one file,
//   deepchess-sync.json. Progress from two devices is combined; for the rest the newest change wins.
// - the IndexedDB stores (uploaded images, uploaded sounds, saved game reviews), one Drive file per
//   item, listed in deepchess-sync.json with the time of its last change (or its deletion).
// Only the engine threads stay per device (they depend on its processor), plus a few caches.
import { Capacitor, registerPlugin } from '@capacitor/core';
import { createStore, del, get, keys, set, type UseStore } from 'idb-keyval';

/** OAuth client of the app (not a secret: it only works from the addresses registered for it). */
export const GOOGLE_CLIENT_ID = '924053257780-504fpjf7l2n353c3f8p7bih39p2bdq5f.apps.googleusercontent.com';

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const FILE = 'deepchess-sync.json';
const STATE = 'dc:gsync'; // connection state
const META = 'dc:sync-meta'; // when each localStorage key last changed on this device
const BMETA = 'dc:sync-blobs'; // when each IndexedDB item last changed on this device
const RETURN = 'dc:gsync-return'; // sessionStorage: where to go back after signing in
const SILENT_TRIED = 'dc:gsync-silent'; // sessionStorage: one silent sign-in per session

/** Keys that belong to this device or are caches that are downloaded again. */
const LOCAL_ONLY = new Set([STATE, META, BMETA, 'dc:my-games']);
const isKey = (k: string) => k.startsWith('dc:') && !LOCAL_ONLY.has(k);

/** IndexedDB stores that are synced (database and store names as the app creates them). */
const BLOB_STORES = {
  asset: ['deepchess-assets', 'assets'], // uploaded images (data URLs)
  sound: ['deepchess-sounds', 'sounds'], // uploaded sounds ({ name, blob })
  review: ['deepchess', 'reviews'], // saved game reviews
} as const;
export type BlobStore = keyof typeof BLOB_STORES;
const stores = {} as Record<BlobStore, UseStore>;
const idb = (s: BlobStore) => (stores[s] ??= createStore(BLOB_STORES[s][0], BLOB_STORES[s][1]));
const blobId = (s: BlobStore, key: string) => `${s}|${key}`;

export interface SyncState {
  connected: boolean;
  token?: string;
  exp?: number; // token expiry (ms)
  last?: number; // last successful sync
  error?: string;
  progress?: string; // e.g. "12/40" while files are being transferred
}

interface BlobEntry {
  at: number; // last change
  id?: string; // Drive file id
  del?: boolean; // deleted
}
interface Snapshot {
  v: 2;
  at: number;
  meta: Record<string, number>; // key → last change (a key in meta but not in data was removed)
  data: Record<string, string>;
  blobs: Record<string, BlobEntry>;
}

// ------------------------------------------------------------------ state

const listeners = new Set<() => void>();
export const onSyncState = (f: () => void) => {
  listeners.add(f);
  return () => void listeners.delete(f);
};
export function loadState(): SyncState {
  try {
    return { connected: false, ...JSON.parse(localStorage.getItem(STATE) ?? '{}') };
  } catch {
    return { connected: false };
  }
}
function saveState(s: SyncState) {
  try {
    localStorage.setItem(STATE, JSON.stringify(s));
  } catch {
    /* ignore */
  }
  listeners.forEach((f) => f());
}
const patch = (p: Partial<SyncState>) => saveState({ ...loadState(), ...p });

// Google does not allow its sign-in page inside an app's embedded browser, so each version signs
// in its own way: the web redirects to Google; Android uses the system account picker (native
// plugin GoogleDrivePlugin.java); the desktop app opens the default browser (electron/google-auth.cjs).
interface DesktopBridge {
  googleAvailable(): Promise<boolean>;
  googleAuthorize(interactive: boolean): Promise<{ accessToken: string; expiresIn: number } | null>;
  googleSignOut(): Promise<void>;
}
const desktop = () => (window as unknown as { deepchessDesktop?: DesktopBridge }).deepchessDesktop;
const AndroidDrive = registerPlugin<{ authorize(o: { interactive: boolean }): Promise<{ accessToken: string }> }>('GoogleDrive');
type Kind = 'web' | 'android' | 'desktop' | 'none';
function kind(): Kind {
  if (Capacitor.getPlatform() === 'android') return 'android';
  if (desktop()) return 'desktop';
  if (Capacitor.getPlatform() === 'web' && location.protocol.startsWith('http') && GOOGLE_CLIENT_ID) return 'web';
  return 'none';
}
let desktopOk: boolean | null = null;
/** Whether this version can sync (the desktop build needs its OAuth client, added in CI). */
export async function checkAvailable(): Promise<boolean> {
  const k = kind();
  if (k === 'desktop') desktopOk ??= await desktop()!.googleAvailable().catch(() => false);
  return k !== 'none' && (k !== 'desktop' || !!desktopOk);
}
export const syncAvailable = () => kind() !== 'none' && (kind() !== 'desktop' || desktopOk !== false);
const redirectUri = () => `${location.origin}${import.meta.env.BASE_URL}`;
const validToken = () => {
  const s = loadState();
  return s.connected && s.token && (s.exp ?? 0) > Date.now() + 60_000 ? s.token : null;
};

// ------------------------------------------------------------------ sign-in

function authorize(silent: boolean) {
  try {
    sessionStorage.setItem(RETURN, location.hash);
  } catch {
    /* ignore */
  }
  const q = new URLSearchParams({
    client_id: GOOGLE_CLIENT_ID,
    redirect_uri: redirectUri(),
    response_type: 'token',
    scope: SCOPE,
    include_granted_scopes: 'true',
    state: silent ? 'dc-silent' : 'dc-connect',
  });
  if (silent) q.set('prompt', 'none');
  location.assign(`https://accounts.google.com/o/oauth2/v2/auth?${q}`);
}
/** Gets a token from Android or the desktop shell. Without `interactive` nothing is shown. */
async function nativeToken(interactive: boolean): Promise<string | null> {
  try {
    let token: string | undefined;
    let secs = 3000;
    if (kind() === 'android') token = (await AndroidDrive.authorize({ interactive })).accessToken;
    else if (kind() === 'desktop') {
      const r = await desktop()!.googleAuthorize(interactive);
      token = r?.accessToken;
      secs = r?.expiresIn ?? secs;
    }
    if (!token) return null;
    // The token lasts about an hour; a new one is asked for a bit earlier.
    patch({ connected: true, token, exp: Date.now() + Math.min(secs, 3300) * 1000, error: undefined });
    return token;
  } catch (e) {
    const code = (e as { code?: string }).code;
    if (interactive) patch({ error: code === 'cancelled' ? 'denied' : String((e as Error).message ?? e) });
    return null;
  }
}

/** Web: opens Google's sign-in (leaves the page and comes back). Apps: their own sign-in. */
export async function connect() {
  if (kind() === 'web') return authorize(false);
  if (await nativeToken(true)) await syncNow();
}
export function disconnect() {
  const tok = loadState().token;
  if (kind() === 'desktop') void desktop()!.googleSignOut().catch(() => undefined);
  else if (tok) void fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(tok)}`, { method: 'POST' }).catch(() => undefined);
  saveState({ connected: false });
}

/**
 * Call before the app reads the address: takes the token Google sent back (or its error) and
 * restores the page the user was on. Returns true when it handled a sign-in.
 */
export function consumeRedirect(): boolean {
  const h = location.hash.replace(/^#/, '');
  if (!/(^|&)(access_token|error)=/.test(h) || !/(^|&)state=dc-/.test(h)) return false;
  const p = new URLSearchParams(h);
  let back = '';
  try {
    back = sessionStorage.getItem(RETURN) ?? '';
    sessionStorage.removeItem(RETURN);
  } catch {
    /* ignore */
  }
  history.replaceState(null, '', `${location.pathname}${location.search}${back}`);
  const token = p.get('access_token');
  if (token) {
    patch({ connected: true, token, exp: Date.now() + Number(p.get('expires_in') ?? 3600) * 1000, error: undefined });
  } else {
    // prompt=none fails when the user has to choose an account or sign in again: they will click.
    const err = p.get('error') ?? 'error';
    patch(p.get('state') === 'dc-silent' ? { token: undefined, error: 'reconnect' } : { error: err === 'access_denied' ? 'denied' : err });
  }
  return true;
}

/**
 * At start-up: if Drive is connected but the token has expired, gets a new one silently (a quick
 * round trip to Google, once per session). Returns true if the page is leaving.
 */
export function renewOnStart(): boolean {
  const s = loadState();
  if (kind() !== 'web' || !s.connected || validToken()) return false;
  try {
    if (sessionStorage.getItem(SILENT_TRIED)) return false;
    sessionStorage.setItem(SILENT_TRIED, '1');
  } catch {
    return false;
  }
  authorize(true);
  return true;
}

// ------------------------------------------------------------------ change tracking

let applying = false;
let timer: number | undefined;
function readJSON<T>(key: string): T {
  try {
    return JSON.parse(localStorage.getItem(key) ?? '{}') as T;
  } catch {
    return {} as T;
  }
}
const origSet = Storage.prototype.setItem;
const writeJSON = (key: string, v: unknown) => {
  try {
    origSet.call(localStorage, key, JSON.stringify(v));
  } catch {
    /* quota */
  }
};
function scheduleSync() {
  if (!loadState().connected || (kind() === 'web' && !validToken())) return;
  clearTimeout(timer);
  timer = window.setTimeout(() => {
    timer = undefined;
    void syncNow();
  }, 8000);
}
function noteKey(k: string) {
  const meta = readJSON<Record<string, number>>(META);
  meta[k] = Date.now();
  writeJSON(META, meta);
  scheduleSync();
}
/** Called by the app whenever it writes or deletes an item of a synced IndexedDB store. */
export function noteBlob(store: BlobStore, key: string, deleted = false) {
  if (applying) return;
  const meta = readJSON<Record<string, BlobEntry>>(BMETA);
  meta[blobId(store, key)] = { at: Date.now(), ...(deleted ? { del: true } : {}) };
  writeJSON(BMETA, meta);
  scheduleSync();
}

/** Notes when each synced key changes, and syncs a few seconds after the last change. */
export function trackChanges() {
  const origRemove = Storage.prototype.removeItem;
  Storage.prototype.setItem = function (k: string, v: string) {
    const watch = this === localStorage && isKey(k) && !applying;
    const same = watch && this.getItem(k) === String(v);
    origSet.call(this, k, v);
    if (watch && !same) noteKey(k);
  };
  Storage.prototype.removeItem = function (k: string) {
    const watch = this === localStorage && isKey(k) && !applying && this.getItem(k) !== null;
    origRemove.call(this, k);
    if (watch) noteKey(k);
  };
  // Leaving the page or switching apps: send what is pending.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && timer) {
      clearTimeout(timer);
      timer = undefined;
      void syncNow();
    }
  });
}

// ------------------------------------------------------------------ merging

const parse = <T,>(s: string | undefined): T | undefined => {
  try {
    return s ? (JSON.parse(s) as T) : undefined;
  } catch {
    return undefined;
  }
};
type Obj = Record<string, unknown>;

/**
 * Two versions of one key → the merged one. Progress is combined (nothing done on either device is
 * lost); for the rest the most recent change wins.
 */
function mergeKey(k: string, a: string, b: string, aNewer: boolean): string {
  const A = parse<Obj>(a);
  const B = parse<Obj>(b);
  if (!A || !B || typeof A !== 'object' || typeof B !== 'object') {
    if (k === 'dc:course-streak') return String(Math.max(Number(a) || 0, Number(b) || 0));
    return aNewer ? a : b;
  }
  const newer = aNewer ? A : B;
  switch (k) {
    case 'dc:courses': {
      // Per line, the most recently played version.
      const out: Obj = { ...A };
      for (const [line, p] of Object.entries(B)) {
        const q = out[line] as { at?: number } | undefined;
        if (!q || ((p as { at?: number }).at ?? 0) > (q.at ?? 0)) out[line] = p;
      }
      return JSON.stringify(out);
    }
    case 'dc:puzzles': // the one with more puzzles played (the rating comes with it)
      return ((A.games as number) ?? 0) >= ((B.games as number) ?? 0) ? a : b;
    case 'dc:calc': {
      const out: Obj = { ...A };
      for (const [mode, s] of Object.entries(B)) {
        const q = out[mode] as { total?: number } | undefined;
        if (!q || ((s as { total?: number }).total ?? 0) > (q.total ?? 0)) out[mode] = s;
      }
      return JSON.stringify(out);
    }
    case 'dc:rush': {
      const best: Obj = { ...(A.best as Obj) };
      for (const [m, v] of Object.entries((B.best as Obj) ?? {})) best[m] = Math.max(Number(best[m] ?? 0), Number(v));
      const runs = [...((A.runs as { at: number }[]) ?? []), ...((B.runs as { at: number }[]) ?? [])];
      const seen = new Set<number>();
      const uniq = runs.filter((r) => !seen.has(r.at) && seen.add(r.at)).sort((x, y) => y.at - x.at).slice(0, 100);
      return JSON.stringify({ ...newer, best, runs: uniq });
    }
    case 'dc:analyzed':
      return JSON.stringify(aNewer ? { ...B, ...A } : { ...A, ...B });
    case 'dc:accounts':
    case 'dc:recent': {
      if (!Array.isArray(A) || !Array.isArray(B)) return aNewer ? a : b;
      const id = (x: Obj) => (k === 'dc:accounts' ? `${x.platform}|${x.username}` : String((x.game as Obj | undefined)?.id ?? JSON.stringify(x)));
      const all = (aNewer ? [...A, ...B] : [...B, ...A]) as Obj[];
      const seen = new Set<string>();
      return JSON.stringify(all.filter((x) => !seen.has(id(x)) && seen.add(id(x))).slice(0, k === 'dc:recent' ? 24 : 50));
    }
    default:
      return aNewer ? a : b;
  }
}

function localSnapshot(): Pick<Snapshot, 'meta' | 'data'> {
  const data: Record<string, string> = {};
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i)!;
    if (isKey(k)) data[k] = localStorage.getItem(k)!;
  }
  return { meta: readJSON<Record<string, number>>(META), data };
}

/**
 * `adopt`: first sync of this device. What it already had loses against the Drive copy (except
 * progress, which is always combined): the copy in Drive is the reference for a new device.
 */
export function mergeData(
  local: Pick<Snapshot, 'meta' | 'data'>,
  remote: Pick<Snapshot, 'meta' | 'data'> | null,
  adopt = false,
): Pick<Snapshot, 'meta' | 'data'> {
  if (!remote) return local;
  const out: Pick<Snapshot, 'meta' | 'data'> = { meta: {}, data: {} };
  const all = new Set([...Object.keys(local.data), ...Object.keys(remote.data), ...Object.keys(local.meta), ...Object.keys(remote.meta)]);
  for (const k of all) {
    if (!isKey(k)) continue;
    const lt = adopt ? 0 : (local.meta[k] ?? 0);
    const rt = remote.meta[k] ?? 0;
    const a = local.data[k];
    const b = remote.data[k];
    let v: string | undefined;
    if (a === undefined || b === undefined) {
      // Present on one side only: a removal wins if it is the newer change.
      const present = a ?? b;
      const presentAt = a !== undefined ? lt : rt;
      const absentAt = a !== undefined ? rt : lt;
      v = absentAt > presentAt ? undefined : present;
    } else v = mergeKey(k, a, b, lt > rt); // on a tie the Drive copy wins
    if (v !== undefined) out.data[k] = v;
    const t = Math.max(lt, rt);
    if (t) out.meta[k] = t;
  }
  // The engine threads depend on this device's processor.
  const mine = parse<Obj>(local.data['dc:settings']);
  const merged = parse<Obj>(out.data['dc:settings']);
  if (merged) {
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 2 : 2;
    out.data['dc:settings'] = JSON.stringify({ ...merged, threads: mine?.threads ?? Math.max(1, cores - 1) });
  }
  return out;
}

// ------------------------------------------------------------------ Drive

class AuthError extends Error {}
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
/** Drive request. Retries when Google asks to slow down (many files in a row) or fails briefly. */
async function drive(token: string, url: string, init: RequestInit = {}) {
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(url, { ...init, headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}` } });
    if (res.ok) return res;
    if (res.status === 404) return null;
    if (res.status === 401) throw new AuthError('401');
    let retry = res.status === 429 || res.status >= 500;
    if (res.status === 403) {
      const reason = await res.text().catch(() => '');
      if (!/rateLimit|RateLimit|quota/.test(reason)) throw new AuthError('403');
      retry = true;
    }
    if (!retry || attempt >= 5) throw new Error(`Drive ${res.status}`);
    await wait(Math.min(16000, 1000 * 2 ** attempt) + Math.random() * 500);
  }
}
async function findFile(token: string): Promise<string | null> {
  const q = new URLSearchParams({ spaces: 'appDataFolder', q: `name='${FILE}'`, fields: 'files(id)', pageSize: '1' });
  const r = await drive(token, `https://www.googleapis.com/drive/v3/files?${q}`);
  const j = (await r?.json()) as { files?: { id: string }[] } | undefined;
  return j?.files?.[0]?.id ?? null;
}
/** Creates (id null) or replaces a file in the app folder. Returns its id. */
async function putFile(token: string, id: string | null, name: string, body: string): Promise<string> {
  if (id) {
    const r = await drive(token, `https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    if (r) return id;
  }
  const boundary = `dc${Math.random().toString(36).slice(2)}`;
  const multipart =
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name, parents: ['appDataFolder'] })}\r\n` +
    `--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`;
  const r = await drive(token, 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id', {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body: multipart,
  });
  return ((await r!.json()) as { id: string }).id;
}
const getFile = async (token: string, id: string) => (await drive(token, `https://www.googleapis.com/drive/v3/files/${id}?alt=media`))?.text();
const deleteFile = (token: string, id: string) => drive(token, `https://www.googleapis.com/drive/v3/files/${id}`, { method: 'DELETE' }).catch(() => null);

// IndexedDB values ↔ text (sounds hold a Blob).
const blobToDataUrl = (b: Blob) =>
  new Promise<string>((res, rej) => {
    const r = new FileReader();
    r.onload = () => res(r.result as string);
    r.onerror = () => rej(r.error);
    r.readAsDataURL(b);
  });
async function encode(value: unknown): Promise<string> {
  if (value && typeof value === 'object' && (value as { blob?: unknown }).blob instanceof Blob) {
    const v = value as { blob: Blob };
    return JSON.stringify({ ...v, blob: { $blob: await blobToDataUrl(v.blob) } });
  }
  return JSON.stringify(value);
}
async function decodeValue(text: string): Promise<unknown> {
  const v = JSON.parse(text) as { blob?: { $blob?: string } };
  if (v && typeof v === 'object' && v.blob?.$blob) return { ...v, blob: await (await fetch(v.blob.$blob)).blob() };
  return v;
}

/** Runs the jobs a few at a time. */
async function pool(jobs: (() => Promise<void>)[], n = 4, onDone?: (done: number) => void) {
  let i = 0;
  let done = 0;
  await Promise.all(
    Array.from({ length: Math.min(n, jobs.length) }, async () => {
      while (i < jobs.length) {
        await jobs[i++]();
        onDone?.(++done);
      }
    }),
  );
}

/** Items of the synced IndexedDB stores, with the time of their last change on this device. */
async function localBlobs(adopt: boolean): Promise<Record<string, BlobEntry>> {
  const meta = readJSON<Record<string, BlobEntry>>(BMETA);
  const out: Record<string, BlobEntry> = {};
  for (const s of Object.keys(BLOB_STORES) as BlobStore[]) {
    let ks: IDBValidKey[] = [];
    try {
      ks = await keys(idb(s));
    } catch {
      /* store not created yet */
    }
    // Items saved before sync was turned on count as very old: the Drive copy wins over them.
    // On a device's first sync everything it has counts as old too.
    for (const k of ks) {
      const m = meta[blobId(s, String(k))];
      out[blobId(s, String(k))] = !m || m.del || adopt ? { at: 1 } : m;
    }
  }
  if (!adopt) for (const [id, m] of Object.entries(meta)) if (m.del && !out[id]) out[id] = m;
  return out;
}

async function syncBlobs(
  token: string,
  remote: Record<string, BlobEntry>,
  adopt: boolean,
): Promise<{ blobs: Record<string, BlobEntry>; changed: boolean; failed: number }> {
  const local = await localBlobs(adopt);
  const out: Record<string, BlobEntry> = { ...remote };
  const newMeta: Record<string, BlobEntry> = {};
  const jobs: (() => Promise<void>)[] = [];
  let changed = false;
  let failed = 0;
  // A file that fails is left as it was (Drive entry and local note), so it is retried next time.
  const guard = (id: string, l: BlobEntry | undefined, r: BlobEntry | undefined, job: () => Promise<void>) =>
    jobs.push(async () => {
      try {
        await job();
      } catch (e) {
        if (e instanceof AuthError) throw e;
        failed++;
        if (l) newMeta[id] = l;
        else delete newMeta[id];
        if (r) out[id] = r;
        else delete out[id];
      }
    });
  for (const id of new Set([...Object.keys(local), ...Object.keys(remote)])) {
    const [s, ...rest] = id.split('|');
    const store = s as BlobStore;
    const key = rest.join('|');
    if (!(store in BLOB_STORES)) continue;
    const l = local[id];
    const r = remote[id];
    if (l && (!r || l.at > r.at)) {
      // This device has the newer version (or the only one): upload it, or delete the Drive copy.
      newMeta[id] = { at: l.at, ...(l.del ? { del: true } : {}) };
      if (l.del) {
        if (r?.id) guard(id, l, r, async () => void (await deleteFile(token, r.id!)));
        out[id] = { at: l.at, del: true };
      } else
        guard(id, l, r, async () => {
          const value = await get(key, idb(store));
          if (value === undefined) return;
          out[id] = { at: l.at, id: await putFile(token, r?.id ?? null, `b-${id}`, await encode(value)) };
        });
    } else if (r && (!l || r.at > l.at)) {
      // Drive has the newer version: bring it here (or delete it here).
      newMeta[id] = { at: r.at, ...(r.del ? { del: true } : {}) };
      guard(id, l, r, async () => {
        if (r.del) await del(key, idb(store)).catch(() => undefined);
        else if (r.id) {
          const text = await getFile(token, r.id);
          if (text === undefined) return;
          await set(key, await decodeValue(text), idb(store));
        }
        changed = true;
      });
    } else if (l) newMeta[id] = l;
  }
  if (jobs.length > 3) patch({ progress: `0/${jobs.length}` });
  await pool(jobs, 4, (d) => jobs.length > 3 && patch({ progress: `${d}/${jobs.length}` }));
  writeJSON(BMETA, newMeta);
  return { blobs: out, changed, failed };
}

let running: Promise<SyncResult> | null = null;
export type SyncResult = 'ok' | 'auth' | 'error' | 'off';

/** Downloads the Drive copy, merges it with this device, saves both. */
export function syncNow(): Promise<SyncResult> {
  running ??= doSync().finally(() => (running = null));
  return running;
}
async function doSync(): Promise<SyncResult> {
  if (!syncAvailable() || !loadState().connected) return 'off';
  const token = validToken() ?? (kind() === 'web' ? null : await nativeToken(false));
  if (!token) {
    patch({ token: undefined, error: 'reconnect' });
    return 'auth';
  }
  try {
    const id = await findFile(token);
    const text = id ? await getFile(token, id) : undefined;
    const raw = parse<Snapshot | { v: 1; meta: Record<string, number>; data: Record<string, string> }>(text);
    const remote: Snapshot | null = raw ? { at: 0, blobs: {}, ...raw, v: 2 } : null;
    const adopt = !loadState().last && !!remote; // first sync of this device
    // Files first, so that images and sounds are there when the settings that use them arrive.
    applying = true;
    let blobs: Awaited<ReturnType<typeof syncBlobs>>;
    try {
      blobs = await syncBlobs(token, remote?.blobs ?? {}, adopt);
    } finally {
      applying = false;
    }
    const local = localSnapshot();
    const merged = mergeData(local, remote, adopt);
    let changed = blobs.changed;
    applying = true;
    try {
      for (const k of new Set([...Object.keys(local.data), ...Object.keys(merged.data)])) {
        const v = merged.data[k];
        if (v === local.data[k]) continue;
        if (v === undefined) localStorage.removeItem(k);
        else localStorage.setItem(k, v);
        changed = true;
      }
      writeJSON(META, merged.meta);
    } finally {
      applying = false;
    }
    const snap: Snapshot = { v: 2, at: Date.now(), ...merged, blobs: blobs.blobs };
    if (!remote || JSON.stringify([remote.data, remote.meta, remote.blobs]) !== JSON.stringify([snap.data, snap.meta, snap.blobs])) {
      await putFile(token, id, FILE, JSON.stringify(snap));
    }
    patch({ last: Date.now(), error: blobs.failed ? `partial:${blobs.failed}` : undefined, progress: undefined });
    if (changed) window.dispatchEvent(new Event('dc-synced'));
    return 'ok';
  } catch (e) {
    applying = false;
    if (e instanceof AuthError) {
      patch({ token: undefined, error: 'reconnect', progress: undefined });
      return 'auth';
    }
    patch({ error: 'network', progress: undefined });
    return 'error';
  }
}
