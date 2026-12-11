// Settings → Data: sync of the progress through the user's Google Drive.
import { useEffect, useState } from 'react';
import { Cloud, CloudOff, Loader2, RefreshCw } from 'lucide-react';
import { Capacitor } from '@capacitor/core';
import { t } from '../i18n';
import { connect, disconnect, GOOGLE_CLIENT_ID, loadState, onSyncState, syncAvailable, syncNow, type SyncResult } from '../lib/gsync';

function ago(ms: number) {
  const s = Math.round((Date.now() - ms) / 1000);
  if (s < 60) return t('hace un momento');
  if (s < 3600) return t('hace {n} min', { n: Math.round(s / 60) });
  if (s < 86400) return t('hace {n} h', { n: Math.round(s / 3600) });
  return new Date(ms).toLocaleDateString();
}

export function SyncCard() {
  const [state, setState] = useState(loadState);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SyncResult | null>(null);
  useEffect(() => onSyncState(() => setState(loadState())), []);
  if (!GOOGLE_CLIENT_ID) return null;

  const native = Capacitor.isNativePlatform() || !location.protocol.startsWith('http');
  const run = async () => {
    setBusy(true);
    setResult(null);
    const r = await syncNow();
    setBusy(false);
    setResult(r);
    if (r === 'auth') connect(); // the token expired: sign in again (comes back here)
  };
  const err =
    state.error === 'reconnect'
      ? t('La sesión con Google ha caducado: pulsa «Sincronizar ahora» para volver a conectar.')
      : state.error === 'denied'
        ? t('No se dio permiso en Google.')
        : state.error === 'network'
          ? t('No se pudo contactar con Google Drive. Se reintentará más tarde.')
          : state.error
            ? t('Error de Google: {e}', { e: state.error })
            : '';

  return (
    <section className="card sync-card">
      <h3 className="card-title">
        {state.connected ? <Cloud size={18} /> : <CloudOff size={18} />} {t('Sincronizar con Google Drive')}
      </h3>
      <p className="fine-print">
        {t('Guarda todo lo de la app (progreso de cursos, problemas, cálculo y contrarreloj, repertorio, cuentas, análisis guardados, ajustes, imágenes y sonidos subidos) en una carpeta oculta de tu propio Google Drive, para tenerlo en todos tus dispositivos. Es gratis y no pasa por ningún servidor de DeepChess: la app solo puede ver sus propios archivos, no el resto de tu Drive. Solo el número de hilos del motor es propio de cada dispositivo.')}{' '}
        <a href={`${import.meta.env.BASE_URL}privacy.html`} target="_blank" rel="noreferrer">
          {t('Política de privacidad')}
        </a>
      </p>
      {native || !syncAvailable() ? (
        <p className="muted">{t('Disponible en la versión web (también en el navegador del móvil). Google no permite iniciar sesión dentro de esta app.')}</p>
      ) : state.connected ? (
        <>
          <p className="sync-status">
            {busy || state.progress ? (
              <>
                <Loader2 size={14} className="spin" /> {t('Sincronizando…')}
                {state.progress ? ` ${t('{n} archivos', { n: state.progress })}` : ''}
              </>
            ) : state.last ? (
              t('Última sincronización: {when}', { when: ago(state.last) })
            ) : (
              t('Conectado. Aún no se ha sincronizado.')
            )}
          </p>
          {err && <p className="sync-error">{err}</p>}
          {result === 'ok' && !busy && !err && <p className="good">{t('Progreso sincronizado ✓')}</p>}
          <div className="row-actions">
            <button className="btn primary" onClick={run} disabled={busy}>
              <RefreshCw size={15} /> {t('Sincronizar ahora')}
            </button>
            <button className="btn ghost" onClick={disconnect} disabled={busy}>
              {t('Desconectar')}
            </button>
          </div>
        </>
      ) : (
        <>
          {err && <p className="sync-error">{err}</p>}
          <button className="btn primary" onClick={connect}>
            <Cloud size={15} /> {t('Conectar con Google Drive')}
          </button>
        </>
      )}
    </section>
  );
}
