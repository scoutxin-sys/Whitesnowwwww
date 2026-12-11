import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { overview } from '../data/loadOverview';
import { getRoute } from '../data/loadRoutes';
import { places } from '../data/loadPlaces';
import { useLang } from '../i18n/LangContext';
import { seasonLabel, type UiKey } from '../i18n/ui';
import type { OverviewCategory, Season } from '../types/route';
import LangSwitcher from '../components/LangSwitcher';
import SourceList from '../components/SourceList';
import TopicList from '../components/TopicList';
import { isStale } from '../utils/freshness';

const seasons: Season[] = ['spring', 'summer', 'autumn', 'winter'];
const seasonIcon: Record<Season, string> = { spring: '🌸', summer: '🌿', autumn: '🍁', winter: '❄️' };
const cats: { key: OverviewCategory; icon: string }[] = [
  { key: 'scenery', icon: '🏔️' },
  { key: 'flora', icon: '🌼' },
  { key: 'fauna', icon: '🦊' },
  { key: 'history', icon: '📜' },
  { key: 'culture', icon: '🏮' },
  { key: 'food', icon: '🍣' },
];
// 罗盘布局：上北、下南、左西、右东、中间道央
const compassCells = ['', 'N', '', 'W', 'C', 'E', '', 'S', ''] as const;

/** 按当前月份默认选季节（北海道：3–5 春，6–8 夏，9–11 秋，12–2 冬） */
function currentSeason(): Season {
  const m = new Date().getMonth() + 1;
  return m >= 3 && m <= 5 ? 'spring' : m <= 8 && m >= 6 ? 'summer' : m >= 9 && m <= 11 ? 'autumn' : 'winter';
}

export default function OverviewPage() {
  const { lang, l, t } = useLang();
  const navigate = useNavigate();
  const [regionId, setRegionId] = useState(() => sessionStorage.getItem('overview-region') ?? 'central');
  const [season, setSeason] = useState<Season>(
    () => (sessionStorage.getItem('overview-season') as Season | null) ?? currentSeason(),
  );
  const region = overview.regions.find((r) => r.id === regionId) ?? overview.regions[0];
  const entry = region.seasons.find((s) => s.season === season);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);
  useEffect(() => {
    document.title = `${l(overview.title)} · ${t('appTitle')}`;
  }, [l, t]);

  const chooseRegion = (id: string) => {
    sessionStorage.setItem('overview-region', id);
    setRegionId(id);
  };
  const chooseSeason = (s: Season) => {
    sessionStorage.setItem('overview-season', s);
    setSeason(s);
  };
  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  return (
    <div className="page">
      <header className="detail-header">
        <div className="detail-topbar">
          <button type="button" className="back-btn" onClick={goBack} aria-label={t('back')}>
            ‹ {t('back')}
          </button>
          <LangSwitcher />
        </div>
        <div className="detail-title">
          <h1>
            <span aria-hidden>🗾 </span>
            {l(overview.title)}
          </h1>
          <p className="subtitle">{l(overview.lead)}</p>
        </div>
      </header>
      <main className="content overview">
        {isStale(overview.checkedAt) && (
          <p className="stale-note" role="note">
            ⚠️ {t('staleNote')} · {t('checkedAt')}: {overview.checkedAt}
          </p>
        )}
        <section className="card">
          {overview.intro.map((p, i) => (
            <p key={i}>{l(p)}</p>
          ))}
        </section>
        <section className="card procon">
          <div>
            <h3>👍 {t('overviewPros')}</h3>
            <ul>
              {overview.pros.map((x, i) => (
                <li key={i}>{l(x)}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3>⚠️ {t('overviewCons')}</h3>
            <ul>
              {overview.cons.map((x, i) => (
                <li key={i}>{l(x)}</li>
              ))}
            </ul>
          </div>
          <p className="verdict">
            <strong>{t('verdict')}：</strong>
            {l(overview.verdict)}
          </p>
        </section>

        <h2 className="area-title">🧭 {t('byRegionSeason')}</h2>
        <div className="compass" role="tablist" aria-label={t('byRegionSeason')}>
          {compassCells.map((c, i) => {
            const r = c && overview.regions.find((x) => x.compass === c);
            if (!r) return <span key={i} aria-hidden />;
            return (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={r.id === region.id}
                className={r.id === region.id ? 'active' : ''}
                onClick={() => chooseRegion(r.id)}
              >
                <b>{t(`compass${c}` as UiKey)}</b>
                <small>{l(r.short)}</small>
              </button>
            );
          })}
        </div>
        <div className="season-filter season-filter-sm" role="tablist">
          {seasons.map((s) => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={season === s}
              className={season === s ? 'active' : ''}
              onClick={() => chooseSeason(s)}
            >
              {seasonIcon[s]} {seasonLabel[s][lang]}
            </button>
          ))}
        </div>

        <section className="card region-detail">
          <h3>📍 {l(region.name)}</h3>
          <p>{l(region.summary)}</p>
          {entry && (
            <dl className="season-grid">
              {cats.map((c) => (
                <div key={c.key}>
                  <dt>
                    {c.icon} {l(overview.categories[c.key])}
                  </dt>
                  <dd>{l(entry[c.key])}</dd>
                </div>
              ))}
            </dl>
          )}
          <h4>📌 {t('keyPlaces')}</h4>
          <ul className="place-list">
            {places
              .filter((p) => p.region === region.id)
              .map((p) => (
                <li key={p.id}>
                  <Link to={`/place/${p.id}`} className="place-link">
                    <span className="place-emoji" aria-hidden>
                      {p.emoji}
                    </span>
                    <span>
                      <b>{l(p.name)} ›</b>
                      <small>{l(p.bestSeason)}</small>
                    </span>
                  </Link>
                </li>
              ))}
          </ul>
          <h4>🗺️ {t('relatedTrips')}</h4>
          {region.routeIds.length === 0 ? (
            <p className="muted">{t('noTripsYet')}</p>
          ) : (
            <ul className="related-trips">
              {region.routeIds.map((id) => {
                const r = getRoute(id);
                return r ? (
                  <li key={id}>
                    <Link to={`/route/${id}`}>
                      {r.emoji} {l(r.title)}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          )}
        </section>
        <section className="card">
          <h3>📚 {t('cultureTopics')}</h3>
          <p className="muted">{t('cultureTopicsText')}</p>
          <TopicList />
        </section>
        <SourceList route={overview} />
      </main>
    </div>
  );
}
