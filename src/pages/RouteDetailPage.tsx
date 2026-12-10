import { useEffect } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getRoute } from '../data/loadRoutes';
import { useLang } from '../i18n/LangContext';
import { seasonLabel, type UiKey } from '../i18n/ui';
import LangSwitcher from '../components/LangSwitcher';
import SourceList from '../components/SourceList';
import TimelineTab from '../components/tabs/TimelineTab';
import TransportTab from '../components/tabs/TransportTab';
import SpotsTab from '../components/tabs/SpotsTab';
import FoodCultureTab from '../components/tabs/FoodCultureTab';
import TipsTab from '../components/tabs/TipsTab';
import { isStale } from '../utils/freshness';

const tabs = [
  { key: 'timeline', label: 'tabTimeline', Comp: TimelineTab },
  { key: 'transport', label: 'tabTransport', Comp: TransportTab },
  { key: 'spots', label: 'tabSpots', Comp: SpotsTab },
  { key: 'food', label: 'tabFood', Comp: FoodCultureTab },
  { key: 'tips', label: 'tabTips', Comp: TipsTab },
] as const satisfies readonly { key: string; label: UiKey; Comp: unknown }[];

export default function RouteDetailPage() {
  const { id = '' } = useParams();
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { lang, l, t } = useLang();
  const route = getRoute(id);
  const current = tabs.find((x) => x.key === params.get('tab')) ?? tabs[0];

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);

  useEffect(() => {
    document.title = route ? `${l(route.title)} · ${t('appTitle')}` : t('appTitle');
  }, [route, l, t]);

  if (!route) {
    return (
      <div className="page">
        <main className="content">
          <p className="empty">{t('notFound')}</p>
          <Link to="/" className="btn">
            {t('backHome')}
          </Link>
        </main>
      </div>
    );
  }

  const goBack = () => {
    // 从首页点进来就返回上一页；直接打开链接时回首页
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/');
  };

  const Comp = current.Comp;

  return (
    <div className="page">
      <header className="detail-header">
        <div className="detail-topbar">
          <button type="button" className="back-btn" onClick={goBack} aria-label={t('back')}>
            ‹ {t('back')}
          </button>
          <LangSwitcher />
        </div>
        <div className="detail-title">
          <div className="chips">
            {route.seasons.map((s) => (
              <span key={s} className={`chip season-${s}`}>
                {seasonLabel[s][lang]}
              </span>
            ))}
            <span className="chip">{l(route.duration)}</span>
          </div>
          <h1>
            <span aria-hidden>{route.emoji} </span>
            {l(route.title)}
          </h1>
          <p className="subtitle">{l(route.summary)}</p>
        </div>
      </header>
      <nav className="tabbar" role="tablist">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            role="tab"
            aria-selected={tab.key === current.key}
            className={tab.key === current.key ? 'active' : ''}
            onClick={() => setParams({ tab: tab.key }, { replace: true })}
          >
            {t(tab.label)}
          </button>
        ))}
      </nav>
      <main className="content" role="tabpanel">
        {isStale(route.checkedAt) && (
          <p className="stale-note" role="note">
            ⚠️ {t('staleNote')} · {t('checkedAt')}: {route.checkedAt}
          </p>
        )}
        <Comp route={route} />
        <SourceList route={route} />
      </main>
    </div>
  );
}
