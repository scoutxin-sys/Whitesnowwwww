import { useLang } from '../../i18n/LangContext';
import type { Route, TransportLeg } from '../../types/route';

function Leg({ leg }: { leg: TransportLeg }) {
  const { l, t } = useLang();
  return (
    <div className="leg">
      <h4 className="leg-title">
        <span>{l(leg.from)}</span>
        <span className="arrow" aria-hidden>
          →
        </span>
        <span>{l(leg.to)}</span>
      </h4>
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
    </div>
  );
}

export default function TransportTab({ route }: { route: Route }) {
  const { l, t } = useLang();
  return (
    <div className="stack">
      <p className="intro">{t('transportIntro')}</p>
      {route.transportOptions.map((opt) => (
        <details key={opt.id} className="card option" open={opt.usedInTimeline}>
          <summary>
            <div className="option-head">
              <span className="option-icon" aria-hidden>
                {opt.icon ?? '🚏'}
              </span>
              <div>
                <h3>{l(opt.name)}</h3>
                {opt.usedInTimeline && <span className="chip chip-accent">{t('inTimeline')}</span>}
              </div>
            </div>
            <p className="option-summary">{l(opt.summary)}</p>
            <div className="option-stats">
              <div>
                <small>{t('totalTime')}</small>
                <strong>{l(opt.totalTime)}</strong>
              </div>
              <div>
                <small>{t('totalFare')}</small>
                <strong>{l(opt.totalFare)}</strong>
              </div>
            </div>
            <span className="option-toggle">
              {t('routeSteps')} <span className="chev" aria-hidden>▾</span>
            </span>
          </summary>
          <div className="option-body">
            <div className="proscons">
              <div>
                <h4>👍 {t('pros')}</h4>
                <ul className="bullets">
                  {opt.pros.map((p, i) => (
                    <li key={i}>{l(p)}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>⚠️ {t('cons')}</h4>
                <ul className="bullets">
                  {opt.cons.map((c, i) => (
                    <li key={i}>{l(c)}</li>
                  ))}
                </ul>
              </div>
            </div>
            {opt.legs.map((leg, i) => (
              <Leg key={i} leg={leg} />
            ))}
            {opt.note && <p className="note">{l(opt.note)}</p>}
          </div>
        </details>
      ))}
    </div>
  );
}
