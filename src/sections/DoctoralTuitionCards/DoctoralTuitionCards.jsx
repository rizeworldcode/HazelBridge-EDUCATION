import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralTuitionCards.css';

/**
 * Clean centered Fees section pairing tuition figure summary card
 * with a Scholarships & payment support checklist card.
 */
export default function DoctoralTuitionCards({ data, title, surface = false }) {
  const stats = data.stats || [
    { label: data.totalLabel, value: data.totalValue, primary: true },
    { label: data.perCreditLabel, value: data.perCreditValue },
  ];

  return (
    <section
      className={`doc-tuition ${surface ? 'doc-tuition--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="doc-tuition__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-tuition__title">
            {title || data.title}
          </h2>
          <p className="doc-tuition__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-tuition__grid">
          <article className="doc-tuition__card">
            {stats.map((stat, idx) => (
              <div key={stat.label} className="doc-tuition__block">
                <div className="doc-tuition__label">{stat.label}</div>
                <div
                  className={
                    stat.primary || idx === 0
                      ? 'doc-tuition__total'
                      : 'doc-tuition__per-credit'
                  }
                >
                  {stat.value}
                </div>
              </div>
            ))}
          </article>

          <article className="doc-tuition__card">
            <h3 className="doc-tuition__support-title">{data.supportTitle}</h3>
            <ul className="doc-tuition__list">
              {data.supportItems.map((item) => (
                <li key={item} className="doc-tuition__item">
                  <span className="doc-tuition__icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}
