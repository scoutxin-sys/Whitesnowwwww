import { useLang } from '../../i18n/LangContext';
import type { Route } from '../../types/route';

export default function TimelineTab({ route }: { route: Route }) {
  const { l } = useLang();
  return (
    <ol className="timeline">
      {route.timeline.map((item, i) => (
        <li key={i}>
          <time>{item.time}</time>
          <div className="timeline-body">
            <strong>{l(item.title)}</strong>
            {item.note && <p>{l(item.note)}</p>}
          </div>
        </li>
      ))}
    </ol>
  );
}
