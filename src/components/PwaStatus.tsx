import { useEffect, useState } from 'react';
import { useRegisterSW } from 'virtual:pwa-register/react';
import { useLang } from '../i18n/LangContext';

/** 离线标识 + 新版本提示 + “已可离线使用”提示 */
export default function PwaStatus() {
  const { t } = useLang();
  const [online, setOnline] = useState(navigator.onLine);
  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW();

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  useEffect(() => {
    if (!offlineReady) return;
    const timer = setTimeout(() => setOfflineReady(false), 4000);
    return () => clearTimeout(timer);
  }, [offlineReady, setOfflineReady]);

  return (
    <>
      {!online && <div className="offline-badge">● {t('offline')}</div>}
      {(needRefresh || offlineReady) && (
        <div className="toast" role="status">
          <span>{needRefresh ? t('updateReady') : t('offlineReady')}</span>
          {needRefresh && (
            <button type="button" className="toast-primary" onClick={() => updateServiceWorker(true)}>
              {t('reload')}
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              setNeedRefresh(false);
              setOfflineReady(false);
            }}
          >
            {t('close')}
          </button>
        </div>
      )}
    </>
  );
}
