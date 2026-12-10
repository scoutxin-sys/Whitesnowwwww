import { useLang } from '../../i18n/LangContext';
import type { Route } from '../../types/route';

export default function SpotsTab({ route }: { route: Route }) {
  const { l, t } = useLang();
  return (
    <div className="stack">
      {route.spots.map((spot, i) => (
        <article key={i} className="card">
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
        </article>
      ))}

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
