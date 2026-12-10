import { Link } from 'react-router-dom';
import { useLang } from '../i18n/LangContext';
import { seasonLabel } from '../i18n/ui';
import type { Route } from '../types/route';

export default function RouteCard({ route }: { route: Route }) {
  const { lang, l, t } = useLang();
  return (
    <Link to={`/route/${route.id}`} className="route-card">
      <div className="route-card-emoji" aria-hidden>
        {route.emoji ?? '🗾'}
      </div>
      <div className="route-card-body">
        <div className="chips">
          {route.seasons.map((s) => (
            <span key={s} className={`chip season-${s}`}>
              {seasonLabel[s][lang]}
            </span>
          ))}
          <span className="chip">{l(route.duration)}</span>
        </div>
        <h2>{l(route.title)}</h2>
        <p>{l(route.summary)}</p>
        <small className="muted">
          {t('checkedAt')}: {route.checkedAt}
        </small>
      </div>
    </Link>
  );
}
