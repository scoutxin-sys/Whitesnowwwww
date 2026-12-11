import { Link } from 'react-router-dom';
import { topics } from '../data/loadTopics';
import { useLang } from '../i18n/LangContext';

/** 文化专题列表（总览页、专题首页共用） */
export default function TopicList() {
  const { l } = useLang();
  return (
    <ul className="place-list">
      {topics.map((t) => (
        <li key={t.id}>
          <Link to={`/topic/${t.id}`} className="place-link">
            <span className="place-emoji" aria-hidden>
              {t.emoji}
            </span>
            <span>
              <b>{l(t.title)} ›</b>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
