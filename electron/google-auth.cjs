// Google sign-in for the desktop app (Drive sync). Google does not allow its sign-in page inside an
// embedded browser, so it opens in the user's default browser and comes back to a one-off local
// address (http://127.0.0.1:<random port>), the standard OAuth flow for installed apps (with PKCE).
// The long-lived "refresh token" is kept encrypted with the OS keychain (safeStorage) so that the
// app can get new access tokens without asking again.
const { app, safeStorage, shell } = require('electron');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');

const SCOPE = 'https://www.googleapis.com/auth/drive.appdata';

// "Desktop app" OAuth client. For installed apps Google does not treat the client secret as
// confidential, but it is kept out of the public repository: CI writes it to google-desktop.json.
function client() {
  try {
    const c = JSON.parse(fs.readFileSync(path.join(__dirname, 'google-desktop.json'), 'utf8'));
    return c.clientId && c.clientSecret ? c : null;
  } catch {
    return null;
  }
}
const tokenFile = () => path.join(app.getPath('userData'), 'google-auth.bin');

function saveRefresh(token) {
  if (!safeStorage.isEncryptionAvailable()) return; // never store it in clear text
  fs.writeFileSync(tokenFile(), safeStorage.encryptString(token));
}
function loadRefresh() {
  try {
    return safeStorage.decryptString(fs.readFileSync(tokenFile()));
  } catch {
    return null;
  }
}
function forget() {
  try {
    fs.unlinkSync(tokenFile());
  } catch {
    /* none */
  }
}

async function tokenRequest(params) {
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params),
  });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(j.error || `token ${res.status}`);
    err.code = j.error;
    throw err;
  }
  return j;
}

const page = (title, text) =>
  `<!doctype html><meta charset="utf-8"><title>DeepChess</title><body style="font:16px system-ui;background:#0d1117;color:#d7dde5;display:grid;place-items:center;height:100vh;margin:0"><div style="text-align:center"><h2>${title}</h2><p>${text}</p></div>`;

/** Opens Google's sign-in in the browser and waits for the code on a local port. */
function browserSignIn(c, focus) {
  return new Promise((resolve, reject) => {
    const verifier = crypto.randomBytes(48).toString('base64url');
    const challenge = crypto.createHash('sha256').update(verifier).digest('base64url');
    const state = crypto.randomBytes(16).toString('hex');
    let redirect = '';
    const timer = setTimeout(() => finish(new Error('timeout')), 5 * 60 * 1000);
    const server = http.createServer(async (req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname !== '/') {
        res.writeHead(404).end();
        return;
      }
      if (u.searchParams.get('state') !== state) {
        res.writeHead(400).end();
        return;
      }
      const code = u.searchParams.get('code');
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      if (!code) {
        res.end(page('No se ha conectado', 'Puedes cerrar esta pestaña y volver a DeepChess.'));
        finish(new Error(u.searchParams.get('error') || 'cancelled'));
        return;
      }
      res.end(page('¡Listo! ✓', 'DeepChess ya está conectado con tu Google Drive. Puedes cerrar esta pestaña.'));
      try {
        const t = await tokenRequest({
          client_id: c.clientId,
          client_secret: c.clientSecret,
          code,
          code_verifier: verifier,
          grant_type: 'authorization_code',
          redirect_uri: redirect,
        });
        if (t.refresh_token) saveRefresh(t.refresh_token);
        finish(null, t);
      } catch (e) {
        finish(e);
      }
    });
    function finish(err, t) {
      clearTimeout(timer);
      server.close();
      focus();
      if (err) reject(err);
      else resolve(t);
    }
    server.listen(0, '127.0.0.1', () => {
      redirect = `http://127.0.0.1:${server.address().port}`;
      const q = new URLSearchParams({
        client_id: c.clientId,
        redirect_uri: redirect,
        response_type: 'code',
        scope: SCOPE,
        code_challenge: challenge,
        code_challenge_method: 'S256',
        state,
        access_type: 'offline',
        prompt: 'consent',
      });
      shell.openExternal(`https://accounts.google.com/o/oauth2/v2/auth?${q}`);
    });
  });
}

let busy = null;
/**
 * { interactive } → { accessToken, expiresIn } or null (not signed in and not interactive).
 * Throws { message: 'unavailable' } when the build has no OAuth client.
 */
async function authorize(interactive, focus) {
  const c = client();
  if (!c) throw new Error('unavailable');
  const refresh = loadRefresh();
  if (refresh) {
    try {
      const t = await tokenRequest({ client_id: c.clientId, client_secret: c.clientSecret, refresh_token: refresh, grant_type: 'refresh_token' });
      return { accessToken: t.access_token, expiresIn: t.expires_in };
    } catch (e) {
      if (e.code === 'invalid_grant') forget(); // revoked or expired: sign in again
      else throw e;
    }
  }
  if (!interactive) return null;
  busy ??= browserSignIn(c, focus).finally(() => (busy = null));
  const t = await busy;
  return { accessToken: t.access_token, expiresIn: t.expires_in };
}

async function signOut() {
  const refresh = loadRefresh();
  forget();
  if (refresh) await fetch(`https://oauth2.googleapis.com/revoke?token=${encodeURIComponent(refresh)}`, { method: 'POST' }).catch(() => null);
}

module.exports = { authorize, signOut, available: () => !!client() };
