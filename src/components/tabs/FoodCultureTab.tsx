import { useLang } from '../../i18n/LangContext';
import type { FoodCultureItem, Route } from '../../types/route';

function Group({ items, title, icon }: { items: FoodCultureItem[]; title: string; icon: string }) {
  const { l, t } = useLang();
  if (items.length === 0) return null;
  return (
    <>
      <h2 className="section-title">
        {icon} {title}
      </h2>
      {items.map((item, i) => (
        <article key={i} className="card">
          <h3>{l(item.name)}</h3>
          <p>{l(item.description)}</p>
          {(item.where || item.price) && (
            <dl className="facts">
              {item.where && (
                <>
                  <dt>{t('where')}</dt>
                  <dd>{l(item.where)}</dd>
                </>
              )}
              {item.price && (
                <>
                  <dt>{t('price')}</dt>
                  <dd>{l(item.price)}</dd>
                </>
              )}
            </dl>
          )}
        </article>
      ))}
    </>
  );
}

export default function FoodCultureTab({ route }: { route: Route }) {
  const { t } = useLang();
  return (
    <div className="stack">
      <Group items={route.foodCulture.filter((x) => x.kind === 'food')} title={t('food')} icon="🍜" />
      <Group items={route.foodCulture.filter((x) => x.kind === 'culture')} title={t('culture')} icon="🏮" />
    </div>
  );
}
