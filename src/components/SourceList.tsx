import { useLang } from '../i18n/LangContext';
import type { Source } from '../types/route';

export default function SourceList({ route }: { route: { sources: Source[]; checkedAt: string } }) {
  const { t } = useLang();
  return (
    <section className="sources">
      <p className="muted">{t('sourcesNote')}</p>
      <details>
        <summary>
          {t('sources')}（{route.sources.length}）
        </summary>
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
      </details>
      <p className="muted">
        {t('checkedAt')}: {route.checkedAt}
      </p>
    </section>
  );
}
