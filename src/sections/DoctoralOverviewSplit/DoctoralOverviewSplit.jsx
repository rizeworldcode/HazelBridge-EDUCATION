import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralOverviewSplit.css';

/**
 * Two-column DBA overview contrasting DBA vs MBA/PhD with 4 highlight cards
 * or an optional checklist panel.
 */
export default function DoctoralOverviewSplit({
  data,
  surface = false,
  highlightsLayout = 'default',
}) {
  return (
    <section className={`doc-overview ${surface ? 'doc-overview--surface' : ''}`}>
      <CoralRibbonDecor variant="top-left" />
      <div className="container doc-overview__grid">
        <div>
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          {data.title && (
            <h2 className="section-heading doc-overview__title">{data.title}</h2>
          )}
          <div className="doc-overview__paras">
            {data.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="doc-overview__text">
                {paragraph}
              </p>
            ))}
          </div>
          {data.leftChecks?.length > 0 && (
            <ul className="doc-overview__left-checks">
              {data.leftChecks.map((item) => (
                <li key={item} className="doc-overview__left-check">
                  <span className="doc-overview__left-check-icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {data.notice && (
            <p className="doc-overview__notice">{data.notice}</p>
          )}
        </div>

        {data.image ? (
          <div className="doc-overview__photo-wrap">
            <img
              src={data.image}
              alt={data.imageAlt || data.title}
              className="doc-overview__photo"
            />
          </div>
        ) : data.snapshotCard ? (
          <div className="doc-overview__snapshot">
            <div className="doc-overview__snapshot-head">
              {data.snapshotCard.title}
            </div>

            <div className="doc-overview__snapshot-metrics">
              {data.snapshotCard.metrics.map((metric) => (
                <div key={metric.label}>
                  <div className="doc-overview__snapshot-label">
                    {metric.label}
                  </div>
                  <div className="doc-overview__snapshot-val">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="doc-overview__snapshot-ideal">
              <div className="doc-overview__snapshot-label">
                {data.snapshotCard.idealTitle}
              </div>
              <ul className="doc-overview__left-checks doc-overview__snapshot-checks">
                {data.snapshotCard.idealFor.map((item) => (
                  <li key={item} className="doc-overview__left-check">
                    <span className="doc-overview__left-check-icon">
                      <CheckCircleSmallIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : data.listCard ? (
          <div className="doc-overview__checklist-card">
            <h3 className="doc-overview__checklist-title">
              {data.listCard.title}
            </h3>
            <ul className="doc-overview__checklist">
              {data.listCard.items.map((item) => (
                <li key={item} className="doc-overview__check-item">
                  <span className="doc-overview__check-icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div>
            {data.highlightsTitle && (
              <h3 className="doc-overview__cards-heading">
                {data.highlightsTitle}
              </h3>
            )}
            <div
              className={`doc-overview__cards ${
                highlightsLayout === 'stats' ? 'doc-overview__cards--stats' : ''
              }`}
            >
              {data.highlights.map((item) => (
                <article key={item.id} className="doc-overview__card">
                  <span className="doc-overview__label">{item.label}</span>
                  <p className="doc-overview__card-text">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
