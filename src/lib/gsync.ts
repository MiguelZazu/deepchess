// Sync of the progress through the user's own Google Drive: a hidden file in the app's private
// folder of their Drive ("appDataFolder"). There is no server of ours: the browser talks to Google
// directly with a token the user grants (OAuth, scope drive.appdata: the app only sees its own file).
//
// Sign-in goes through a full-page redirect instead of a popup: the page is cross-origin isolated
// (COOP same-origin, for the multi-threaded engine), which cuts the link between a page and its
// popups. Google sends the user back with the token in the address (#access_token=…).
//
// What is synced: the progress kept in localStorage (courses, puzzles, rush, calculation, the
// repertoire, linked accounts, the accuracy index and the settings except the device-specific
// ones). Saved reviews (IndexedDB) stay on each device: they can be big and are recomputed.
import { Capacitor } from '@capacitor/core';

/** OAuth client of the app (not a secret: it only works from the addresses registered for it). */
export const GOOGLE_CLIENT_ID = '924053257780-504fpjf7l2n353c3f8p7bih39p2bdq5f.apps.googleusercontent.com';

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';
const FILE = 'deepchess-sync.json';
const STATE = 'dc:gsync'; // connection state (not synced)
const META = 'dc:sync-meta'; // when each synced key last changed on this device
const RETURN = 'dc:gsync-return'; // sessionStorage: where to go back after signing in
const SILENT_TRIED = 'dc:gsync-silent'; // sessionStorage: one silent sign-in per session

export const SYNC_KEYS = [
  'dc:courses',
  'dc:course-streak',
  'dc:repertoire',
  'dc:puzzles',
  'dc:rush',
  'dc:calc',
  'dc:accounts',
  'dc:analyzed',
  'dc:settings',
] as const;
type Key = (typeof SYNC_KEYS)[number];
const isKey = (k: string): k is Key => (SYNC_KEYS as readonly string[]).includes(k);

export interface SyncState {
  connected: boolean;
  token?: string;
  exp?: number; // token expiry (ms)
  last?: number; // last successful sync
  error?: string;
}

interface Snapshot {
  v: 1;
  at: number;
  meta: Partial<Record<Key, number>>;
  data: Partial<Record<Key, string>>;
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

/** Sign-in with Google is blocked inside app shells (Android WebView, Electron): web only. */
export const syncAvailable = () => !!GOOGLE_CLIENT_ID && !Capacitor.isNativePlatform() && location.protocol.startsWith('http');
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
/** Opens Google's sign-in (leaves the page and comes back). */
export const connect = () => authorize(false);
export function disconnect() {
  const tok = loadState().token;
  if (tok) void fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(tok)}`, { method: 'POST' }).catch(() => undefined);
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
  if (!syncAvailable() || !s.connected || validToken()) return false;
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
function readMeta(): Partial<Record<Key, number>> {
  try {
    return JSON.parse(localStorage.getItem(META) ?? '{}');
  } catch {
    return {};
  }
}
/** Notes when each synced key changes, and syncs a few seconds after the last change. */
export function trackChanges() {
  const orig = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k: string, v: string) {
    const same = this === localStorage && isKey(k) && this.getItem(k) === String(v);
    orig.call(this, k, v);
    if (same || applying || this !== localStorage || !isKey(k)) return;
    const meta = readMeta();
    meta[k] = Date.now();
    orig.call(this, META, JSON.stringify(meta));
    if (validToken()) {
      clearTimeout(timer);
      timer = window.setTimeout(() => void syncNow(), 8000);
    }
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
function mergeKey(k: Key, a: string | undefined, b: string | undefined, aNewer: boolean): string | undefined {
  if (a === undefined) return b;
  if (b === undefined) return a;
  const A = parse<Obj>(a);
  const B = parse<Obj>(b);
  if (!A || !B) return aNewer ? a : b;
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
    case 'dc:course-streak':
      return String(Math.max(Number(a) || 0, Number(b) || 0));
    case 'dc:analyzed':
      return JSON.stringify(aNewer ? { ...B, ...A } : { ...A, ...B });
    case 'dc:accounts': {
      const all = [...(newer as unknown as Obj[]), ...((aNewer ? B : A) as unknown as Obj[])];
      const seen = new Set<string>();
      return JSON.stringify(all.filter((x) => !seen.has(`${x.platform}|${x.username}`) && seen.add(`${x.platform}|${x.username}`)));
    }
    default:
      return aNewer ? a : b;
  }
}

function snapshot(): Snapshot {
  const data: Snapshot['data'] = {};
  for (const k of SYNC_KEYS) {
    const v = localStorage.getItem(k);
    if (v !== null) data[k] = v;
  }
  return { v: 1, at: Date.now(), meta: readMeta(), data };
}

export function merge(local: Snapshot, remote: Snapshot | null): Snapshot {
  if (!remote) return local;
  const out: Snapshot = { v: 1, at: Date.now(), meta: {}, data: {} };
  for (const k of SYNC_KEYS) {
    const lt = local.meta[k] ?? 0;
    const rt = remote.meta[k] ?? 0;
    const v = mergeKey(k, local.data[k], remote.data[k], lt >= rt);
    if (v !== undefined) out.data[k] = v;
    out.meta[k] = Math.max(lt, rt) || undefined;
  }
  // Settings that belong to this device: engine threads, engine build, uploaded piece images.
  const mine = parse<Obj>(local.data['dc:settings']);
  const merged = parse<Obj>(out.data['dc:settings']);
  if (mine && merged) {
    const ap = merged.appearance as Obj | undefined;
    const myAp = mine.appearance as Obj | undefined;
    out.data['dc:settings'] = JSON.stringify({
      ...merged,
      threads: mine.threads,
      engine: mine.engine,
      ...(ap ? { appearance: { ...ap, assets: myAp?.assets } } : {}),
    });
  }
  return out;
}

// ------------------------------------------------------------------ Drive

class AuthError extends Error {}
async function drive(token: string, url: string, init: RequestInit = {}) {
  const res = await fetch(url, { ...init, headers: { ...(init.headers ?? {}), Authorization: `Bearer ${token}` } });
  if (res.status === 401 || res.status === 403) throw new AuthError(String(res.status));
  if (!res.ok) throw new Error(`Drive ${res.status}`);
  return res;
}
async function findFile(token: string): Promise<string | null> {
  const q = new URLSearchParams({ spaces: 'appDataFolder', q: `name='${FILE}'`, fields: 'files(id)', pageSize: '1' });
  const r = await drive(token, `https://www.googleapis.com/drive/v3/files?${q}`);
  const j = (await r.json()) as { files?: { id: string }[] };
  return j.files?.[0]?.id ?? null;
}
async function upload(token: string, id: string | null, snap: Snapshot) {
  const body = JSON.stringify(snap);
  if (id) {
    await drive(token, `https://www.googleapis.com/upload/drive/v3/files/${id}?uploadType=media`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    return;
  }
  const boundary = `dc${Math.random().toString(36).slice(2)}`;
  const multipart =
    `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ name: FILE, parents: ['appDataFolder'] })}\r\n` +
    `--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`;
  await drive(token, 'https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: { 'Content-Type': `multipart/related; boundary=${boundary}` },
    body: multipart,
  });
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
  const token = validToken();
  if (!token) {
    patch({ error: 'reconnect' });
    return 'auth';
  }
  try {
    const id = await findFile(token);
    const remote = id ? ((await (await drive(token, `https://www.googleapis.com/drive/v3/files/${id}?alt=media`)).json()) as Snapshot) : null;
    const local = snapshot();
    const merged = merge(local, remote?.v === 1 ? remote : null);
    // Apply what changed here.
    let changed = false;
    applying = true;
    try {
      for (const k of SYNC_KEYS) {
        const v = merged.data[k];
        if (v !== undefined && v !== local.data[k]) {
          localStorage.setItem(k, v);
          changed = true;
        }
      }
      localStorage.setItem(META, JSON.stringify(merged.meta));
    } finally {
      applying = false;
    }
    if (!remote || JSON.stringify(remote.data) !== JSON.stringify(merged.data)) await upload(token, id, merged);
    patch({ last: Date.now(), error: undefined });
    if (changed) window.dispatchEvent(new Event('dc-synced'));
    return 'ok';
  } catch (e) {
    if (e instanceof AuthError) {
      patch({ token: undefined, error: 'reconnect' });
      return 'auth';
    }
    patch({ error: 'network' });
    return 'error';
  }
}
