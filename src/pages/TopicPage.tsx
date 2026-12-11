import { useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { getTopic, topicsCheckedAt } from '../data/loadTopics';
import { getPlace } from '../data/loadPlaces';
import { useLang } from '../i18n/LangContext';
import LangSwitcher from '../components/LangSwitcher';
import SourceList from '../components/SourceList';
import TopicList from '../components/TopicList';
import { isStale } from '../utils/freshness';

export default function TopicPage() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { l, t } = useLang();
  const topic = getTopic(id);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [id]);
  useEffect(() => {
    document.title = topic ? `${l(topic.title)} · ${t('appTitle')}` : t('appTitle');
  }, [topic, l, t]);

  const goBack = () => {
    if (window.history.state?.idx > 0) navigate(-1);
    else navigate('/overview');
  };

  const header = (
    <div className="detail-topbar">
      <button type="button" className="back-btn" onClick={goBack} aria-label={t('back')}>
        ‹ {t('back')}
      </button>
      <LangSwitcher />
    </div>
  );

  // /topics：专题一览
  if (!id) {
    return (
      <div className="page">
        <header className="detail-header">
          {header}
          <div className="detail-title">
            <h1>📚 {t('cultureTopics')}</h1>
            <p className="subtitle">{t('cultureTopicsText')}</p>
          </div>
        </header>
        <main className="content">
          <TopicList />
        </main>
      </div>
    );
  }

  if (!topic) {
    return (
      <div className="page">
        <main className="content">
          <p className="empty">{t('notFound')}</p>
          <Link to="/topics" className="btn">
            📚 {t('cultureTopics')}
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="page">
      <header className="detail-header">
        {header}
        <div className="detail-title">
          <div className="chips">
            <span className="chip">📚 {t('cultureTopics')}</span>
          </div>
          <h1>
            <span aria-hidden>{topic.emoji} </span>
            {l(topic.title)}
          </h1>
          <p className="subtitle">{l(topic.summary)}</p>
        </div>
      </header>
      <main className="content topic">
        {isStale(topicsCheckedAt) && (
          <p className="stale-note" role="note">
            ⚠️ {t('staleNote')} · {t('checkedAt')}: {topicsCheckedAt}
          </p>
        )}
        {topic.sections.map((s, si) => (
          <section key={si}>
            <h2 className="section-title">{l(s.heading)}</h2>
            {s.intro && <p className="muted topic-intro">{l(s.intro)}</p>}
            {s.items.map((x, xi) => (
              <article key={xi} className="card topic-item">
                <h3>
                  {l(x.name)}
                  {x.when && <span className="chip topic-when">{l(x.when)}</span>}
                </h3>
                <p className="prose">{l(x.body)}</p>
                {x.placeIds && x.placeIds.length > 0 && (
                  <p className="topic-places">
                    {x.placeIds.map((pid) => {
                      const p = getPlace(pid);
                      return p ? (
                        <Link key={pid} to={`/place/${pid}`} className="chip">
                          {p.emoji} {l(p.name)} ›
                        </Link>
                      ) : null;
                    })}
                  </p>
                )}
              </article>
            ))}
          </section>
        ))}
        <h2 className="section-title">📚 {t('moreTopics')}</h2>
        <TopicList />
        <SourceList route={{ sources: topic.sources, checkedAt: topicsCheckedAt }} />
        <p>
          <Link to="/overview" className="btn">
            🗾 {t('backToOverview')}
          </Link>
        </p>
      </main>
    </div>
  );
}
