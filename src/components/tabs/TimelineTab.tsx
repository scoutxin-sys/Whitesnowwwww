import { Fragment } from 'react';
import { useLang } from '../../i18n/LangContext';
import { dayLabel } from '../../i18n/ui';
import type { Route } from '../../types/route';

export default function TimelineTab({ route }: { route: Route }) {
  const { lang, l } = useLang();
  const multiDay = route.timeline.some((x) => (x.day ?? 1) > 1);
  return (
    <ol className="timeline">
      {route.timeline.map((item, i) => {
        const day = item.day ?? 1;
        const newDay = multiDay && (i === 0 || (route.timeline[i - 1].day ?? 1) !== day);
        return (
          <Fragment key={i}>
            {newDay && <li className="timeline-day">{dayLabel(lang, day)}</li>}
            <li>
              <time>{item.time}</time>
              <div className="timeline-body">
                <strong>{l(item.title)}</strong>
                {item.note && <p>{l(item.note)}</p>}
              </div>
            </li>
          </Fragment>
        );
      })}
    </ol>
  );
}
