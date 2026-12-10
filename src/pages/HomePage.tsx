import { useState } from 'react';
import { routes } from '../data/loadRoutes';
import { useLang } from '../i18n/LangContext';
import { seasonLabel } from '../i18n/ui';
import type { Season } from '../types/route';
import RouteCard from '../components/RouteCard';
import LangSwitcher from '../components/LangSwitcher';

const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
const FILTER_KEY = 'hokkaido-trip-season';

export default function HomePage() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState<Season | 'all'>(
    () => (sessionStorage.getItem(FILTER_KEY) as Season | null) ?? 'all',
  );
  const choose = (s: Season | 'all') => {
    sessionStorage.setItem(FILTER_KEY, s);
    setFilter(s);
  };
  const shown = filter === 'all' ? routes : routes.filter((r) => r.seasons.includes(filter));

  return (
    <div className="page">
      <header className="home-header">
        <div className="home-header-row">
          <div>
            <h1>{t('appTitle')}</h1>
            <p className="subtitle">{t('appSubtitle')}</p>
          </div>
          <LangSwitcher />
        </div>
        <div className="season-filter" role="tablist">
          {(['all', ...seasons] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={filter === s}
              className={filter === s ? 'active' : ''}
              onClick={() => choose(s)}
            >
              {s === 'all' ? t('all') : seasonLabel[s][lang]}
            </button>
          ))}
        </div>
      </header>
      <main className="content">
        {shown.length === 0 ? (
          <p className="empty">{t('noRoutes')}</p>
        ) : (
          shown.map((r) => <RouteCard key={r.id} route={r} />)
        )}
      </main>
    </div>
  );
}
