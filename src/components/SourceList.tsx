import { useLang } from '../i18n/LangContext';
import type { Route } from '../types/route';

export default function SourceList({ route }: { route: Route }) {
  const { t } = useLang();
  return (
    <section className="sources">
      <h3>{t('sources')}</h3>
      <p className="muted">{t('sourcesNote')}</p>
      <ul>
        {route.sources.map((s) => (
          <li key={s.url}>
            <a href={s.url} target="_blank" rel="noopener noreferrer">
              {s.title}
            </a>
            <span className="muted">
              {' '}
              · {t('checkedAt')} {s.checkedAt}
            </span>
          </li>
        ))}
      </ul>
      <p className="muted">
        {t('checkedAt')}: {route.checkedAt}
      </p>
    </section>
  );
}
