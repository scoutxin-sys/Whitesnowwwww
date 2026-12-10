import { useLang } from '../../i18n/LangContext';
import { seasonLabel } from '../../i18n/ui';
import type { Route, Spot } from '../../types/route';

const seasonIcon = { spring: '🌸', summer: '🌿', autumn: '🍁', winter: '❄️' } as const;

function SpotCard({ spot }: { spot: Spot }) {
  const { lang, l, t } = useLang();
  return (
    <>
      <article className="card">
        <h3>{l(spot.name)}</h3>
        <dl className="facts">
          <dt>{t('openingHours')}</dt>
          <dd>{l(spot.openingHours)}</dd>
          <dt>{t('ticket')}</dt>
          <dd>{l(spot.ticket)}</dd>
        </dl>
        <h4>{t('highlights')}</h4>
        <ul className="bullets">
          {spot.highlights.map((h, j) => (
            <li key={j}>{l(h)}</li>
          ))}
        </ul>
        {spot.note && <p className="note">{l(spot.note)}</p>}
        {spot.fourSeasons && spot.fourSeasons.length > 0 && (
          <>
            <h4>{t('fourSeasons')}</h4>
            <ul className="four-seasons">
              {spot.fourSeasons.map((fs) => (
                <li key={fs.season} className={`season-${fs.season}`}>
                  <span className={`chip season-${fs.season}`}>
                    {seasonIcon[fs.season]} {seasonLabel[fs.season][lang]}
                  </span>
                  <span>{l(fs.text)}</span>
                </li>
              ))}
            </ul>
          </>
        )}
      </article>

      {spot.stories && spot.stories.length > 0 && (
        <>
          <h2 className="section-title">📖 {t('backstory')}</h2>
          {spot.stories.map((s, i) => (
            <article key={i} className="card story-card">
              <h3>{l(s.title)}</h3>
              <p className="prose">{l(s.body)}</p>
            </article>
          ))}
        </>
      )}

      {spot.exhibits && spot.exhibits.length > 0 && (
        <>
          <h2 className="section-title">🗺️ {t('exhibits')}</h2>
          {spot.exhibits.map((ex, i) => (
            <article key={i} className="card exhibit">
              <h3>
                {ex.icon && (
                  <span className="exhibit-icon" aria-hidden>
                    {ex.icon}
                  </span>
                )}
                {l(ex.name)}
              </h3>
              <p className="prose">{l(ex.description)}</p>
              {ex.story && (
                <details className="story">
                  <summary>
                    💬 {t('story')}：{l(ex.story.title)}
                  </summary>
                  <p className="prose">{l(ex.story.body)}</p>
                </details>
              )}
              {ex.tip && (
                <p className="note">
                  <strong>{t('viewingTip')}：</strong>
                  {l(ex.tip)}
                </p>
              )}
            </article>
          ))}
        </>
      )}
    </>
  );
}

export default function SpotsTab({ route }: { route: Route }) {
  const { l, t } = useLang();
  return (
    <div className="stack">
      {route.spots.map((spot, i) => {
        const prev = route.spots[i - 1];
        const newArea = spot.area && (!prev?.area || l(prev.area) !== l(spot.area));
        return (
          <div key={i} className="stack">
            {newArea && <h2 className="area-title">📍 {l(spot.area!)}</h2>}
            <SpotCard spot={spot} />
          </div>
        );
      })}

      {route.limitedEvents.length > 0 && (
        <>
          <h2 className="section-title">✨ {t('limitedEvents')}</h2>
          {route.limitedEvents.map((ev, i) => (
            <article key={i} className="card card-event">
              <h3>{l(ev.name)}</h3>
              <dl className="facts">
                <dt>{t('period')}</dt>
                <dd>{l(ev.period)}</dd>
              </dl>
              <p>{l(ev.description)}</p>
              {ev.note && <p className="note">{l(ev.note)}</p>}
            </article>
          ))}
        </>
      )}
    </div>
  );
}
