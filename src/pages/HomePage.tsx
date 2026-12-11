import { useState } from 'react';
import { Link } from 'react-router-dom';
import { routes } from '../data/loadRoutes';
import { useLang } from '../i18n/LangContext';
import { seasonLabel } from '../i18n/ui';
import type { Region, Season } from '../types/route';
import RouteCard from '../components/RouteCard';
import LangSwitcher from '../components/LangSwitcher';

const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
const SEASON_KEY = 'hokkaido-trip-season';
const REGION_KEY = 'hokkaido-trip-region';

// 从数据里收集所有区域，按 order 排序
const regions: Region[] = [...new Map(routes.map((r) => [r.region.id, r.region])).values()].sort(
  (a, b) => a.order - b.order,
);

export default function HomePage() {
  const { lang, l, t } = useLang();
  const [season, setSeason] = useState<Season | 'all'>(
    () => (sessionStorage.getItem(SEASON_KEY) as Season | null) ?? 'all',
  );
  const [region, setRegion] = useState<string>(() => {
    const saved = sessionStorage.getItem(REGION_KEY);
    return saved && regions.some((r) => r.id === saved) ? saved : 'all';
  });
  const chooseSeason = (s: Season | 'all') => {
    sessionStorage.setItem(SEASON_KEY, s);
    setSeason(s);
  };
  const chooseRegion = (id: string) => {
    sessionStorage.setItem(REGION_KEY, id);
    setRegion(id);
  };

  const shown = routes.filter(
    (r) => (season === 'all' || r.seasons.includes(season)) && (region === 'all' || r.region.id === region),
  );
  const groups = regions
    .map((reg) => ({ reg, items: shown.filter((r) => r.region.id === reg.id) }))
    .filter((g) => g.items.length > 0);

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
        <div className="season-filter" role="tablist" aria-label={t('allRegions')}>
          {[{ id: 'all', label: t('allRegions') }, ...regions.map((r) => ({ id: r.id, label: `📍 ${l(r.name)}` }))].map(
            (opt) => (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={region === opt.id}
                className={region === opt.id ? 'active' : ''}
                onClick={() => chooseRegion(opt.id)}
              >
                {opt.label}
              </button>
            ),
          )}
        </div>
        <div className="season-filter season-filter-sm" role="tablist" aria-label={t('allSeasons')}>
          {(['all', ...seasons] as const).map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={season === s}
              className={season === s ? 'active' : ''}
              onClick={() => chooseSeason(s)}
            >
              {s === 'all' ? t('allSeasons') : seasonLabel[s][lang]}
            </button>
          ))}
        </div>
      </header>
      <main className="content">
        <Link to="/overview" className="route-card overview-entry">
          <span className="route-card-emoji" aria-hidden>
            🗾
          </span>
          <div>
            <h2>{t('overviewCardTitle')} ›</h2>
            <p className="muted">{t('overviewCardText')}</p>
          </div>
        </Link>
        <Link to="/topics" className="route-card overview-entry">
          <span className="route-card-emoji" aria-hidden>
            📚
          </span>
          <div>
            <h2>{t('cultureTopics')} ›</h2>
            <p className="muted">{t('cultureTopicsText')}</p>
          </div>
        </Link>
        {groups.length === 0 ? (
          <p className="empty">{t('noRoutes')}</p>
        ) : (
          groups.map(({ reg, items }) => (
            <section key={reg.id} className="region-group">
              <h2 className="region-title">
                📍 {l(reg.name)}
                <span className="muted">
                  {' '}
                  · {items.length} {t(items.length === 1 ? 'tripsCountOne' : 'tripsCount')}
                </span>
              </h2>
              {items.map((r) => (
                <RouteCard key={r.id} route={r} />
              ))}
            </section>
          ))
        )}
      </main>
    </div>
  );
}
