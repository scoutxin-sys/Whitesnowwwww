import { useLang } from '../i18n/LangContext';
import { langNames } from '../i18n/ui';
import type { Lang } from '../types/route';

const order: Lang[] = ['zh', 'en', 'ja'];

export default function LangSwitcher() {
  const { lang, setLang, t } = useLang();
  return (
    <div className="lang-switch" role="group" aria-label={t('language')}>
      {order.map((code) => (
        <button
          key={code}
          type="button"
          className={code === lang ? 'active' : ''}
          aria-pressed={code === lang}
          onClick={() => setLang(code)}
          lang={code === 'zh' ? 'zh-CN' : code}
        >
          {langNames[code]}
        </button>
      ))}
    </div>
  );
}
