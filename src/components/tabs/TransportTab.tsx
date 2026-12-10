import { useLang } from '../../i18n/LangContext';
import type { Route } from '../../types/route';

export default function TransportTab({ route }: { route: Route }) {
  const { l, t } = useLang();
  return (
    <div className="stack">
      {route.transport.map((leg, i) => (
        <article key={i} className="card">
          <h3 className="leg-title">
            <span>{l(leg.from)}</span>
            <span className="arrow" aria-hidden>
              →
            </span>
            <span>{l(leg.to)}</span>
          </h3>
          <dl className="facts">
            <dt>{t('mode')}</dt>
            <dd>{l(leg.mode)}</dd>
            <dt>{t('duration')}</dt>
            <dd>{l(leg.duration)}</dd>
            <dt>{t('fare')}</dt>
            <dd>{l(leg.fare)}</dd>
            <dt>{t('boarding')}</dt>
            <dd>{l(leg.boardingPoint)}</dd>
          </dl>
          {leg.note && <p className="note">{l(leg.note)}</p>}
        </article>
      ))}
    </div>
  );
}
