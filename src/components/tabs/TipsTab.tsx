import { useLang } from '../../i18n/LangContext';
import type { Route } from '../../types/route';

export default function TipsTab({ route }: { route: Route }) {
  const { l } = useLang();
  // 警告类排在前面
  const sorted = [...route.tips].sort((a, b) => (a.level === b.level ? 0 : a.level === 'warning' ? -1 : 1));
  return (
    <ul className="tips">
      {sorted.map((tip, i) => (
        <li key={i} className={`tip tip-${tip.level}`}>
          <span aria-hidden>{tip.level === 'warning' ? '⚠️' : '💡'}</span>
          <p>{l(tip.text)}</p>
        </li>
      ))}
    </ul>
  );
}
