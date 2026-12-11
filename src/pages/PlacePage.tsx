import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getPlace, placesCheckedAt } from '../data/loadPlaces';
import { getRoute } from '../data/loadRoutes';
import { overview } from '../data/loadOverview';
import { useLang } from '../i18n/LangContext';
import LangSwitcher from '../components/LangSwitcher';
import SourceList from '../components/SourceList';
import { isStale } from '../utils/freshness';

export default function PlacePage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { l, t } = useLang();
  const place = getPlace(id);
  const region = place && overview.regions.find((r) => r.id === place.region);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);
  useEffect(() => {
    document.title = place ? `${l(place.name)} · ${t('appTitle')}` : t('appTitle');
  }, [place, l, t]);

  if (!place) {
    return (
      <div className="page">
        <main className="content">
          <p className="empty">{t('notFound')}</p>
          <Link to="/overview" className="btn">
            {t('backToOverview')}
          </Link>
        </main>
      </div>
    );
  }

  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/overview');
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
          <div className="chips">
            {region && <span className="chip">📍 {l(region.short)}</span>}
            <span className="chip">
              🗓️ {t('bestSeason')}：{l(place.bestSeason)}
            </span>
          </div>
          <h1>
            <span aria-hidden>{place.emoji} </span>
            {l(place.name)}
          </h1>
          <p className="subtitle">{l(place.summary)}</p>
        </div>
      </header>
      <main className="content place">
        {isStale(placesCheckedAt) && (
          <p className="stale-note" role="note">
            ⚠️ {t('staleNote')} · {t('checkedAt')}: {placesCheckedAt}
          </p>
        )}
        <article className="card">
          <h3>✨ {t('highlights')}</h3>
          <ul className="bullets">
            {place.highlights.map((h, i) => (
              <li key={i}>{l(h)}</li>
            ))}
          </ul>
        </article>

        {place.history && place.history.length > 0 && (
          <>
            <h2 className="section-title">🏛️ {t('placeHistory')}</h2>
            <ol className="place-timeline card">
              {place.history.map((h, i) => (
                <li key={i}>
                  <span className="place-timeline-period">{l(h.period)}</span>
                  <p>{l(h.text)}</p>
                </li>
              ))}
            </ol>
          </>
        )}

        {place.stories.length > 0 && (
          <>
            <h2 className="section-title">📖 {t('backstory')}</h2>
            {place.stories.map((s, i) => (
              <article key={i} className="card story-card">
                <h3>{l(s.title)}</h3>
                <p className="prose">{l(s.body)}</p>
              </article>
            ))}
          </>
        )}

        {place.people && place.people.length > 0 && (
          <>
            <h2 className="section-title">👤 {t('famousPeople')}</h2>
            {place.people.map((p, i) => (
              <article key={i} className="card story-card">
                <h3>{l(p.name)}</h3>
                <p className="prose">{l(p.body)}</p>
              </article>
            ))}
          </>
        )}

        {place.customs && place.customs.length > 0 && (
          <>
            <h2 className="section-title">🎎 {t('localCustoms')}</h2>
            {place.customs.map((c, i) => (
              <article key={i} className="card">
                <h3>{l(c.name)}</h3>
                <p className="prose">{l(c.body)}</p>
              </article>
            ))}
          </>
        )}

        {place.foods.length > 0 && (
          <>
            <h2 className="section-title">🍜 {t('localFood')}</h2>
            {place.foods.map((f, i) => (
              <article key={i} className="card">
                <h3>{l(f.name)}</h3>
                <p className="prose">{l(f.description)}</p>
                <div className="food-story">
                  <strong>💬 {t('foodStory')}</strong>
                  <p className="prose">{l(f.story)}</p>
                </div>
              </article>
            ))}
          </>
        )}

        <h2 className="section-title">🚆 {t('accessFromSapporo')}</h2>
        {place.access.map((a, i) => (
          <article key={i} className="card access-card">
            <h3>
              <span aria-hidden>{a.icon} </span>
              {l(a.name)}
            </h3>
            <dl className="facts">
              <dt>{t('accessTime')}</dt>
              <dd>{l(a.time)}</dd>
              <dt>{t('accessFare')}</dt>
              <dd>{l(a.fare)}</dd>
            </dl>
            {a.note && <p className="note">{l(a.note)}</p>}
          </article>
        ))}

        {place.routeIds.length > 0 && (
          <>
            <h2 className="section-title">🗺️ {t('relatedTrips')}</h2>
            <ul className="related-trips card">
              {place.routeIds.map((rid) => {
                const r = getRoute(rid);
                return r ? (
                  <li key={rid}>
                    <Link to={`/route/${rid}`}>
                      {r.emoji} {l(r.title)}
                    </Link>
                  </li>
                ) : null;
              })}
            </ul>
          </>
        )}

        {place.sources.length > 0 && <SourceList route={{ sources: place.sources, checkedAt: placesCheckedAt }} />}
        <p>
          <Link to="/overview" className="btn">
            🗾 {t('backToOverview')}
          </Link>
        </p>
      </main>
    </div>
  );
}
