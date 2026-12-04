import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradBatchProfile.css';

/**
 * Three-card Cohort Composition breakdown displaying work experience share
 * alongside key industries and senior executive titles.
 */
export default function UpgradBatchProfile({ data, surface = false }) {
  return (
    <section
      className={`upgrad-batch ${surface ? 'upgrad-batch--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="upgrad-batch__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-batch__title">{data.title}</h2>
          <p className="upgrad-batch__subtitle">{data.subtitle}</p>
        </div>

        <div className="upgrad-batch__grid">
          {data.cards.map((card) => (
            <article key={card.id} className="upgrad-batch__card">
              <h3 className="upgrad-batch__card-title">{card.title}</h3>
              <ul className="upgrad-batch__list">
                {card.rows.map((row) => (
                  <li key={row.label} className="upgrad-batch__row">
                    <span className="upgrad-batch__label">{row.label}</span>
                    <span className="upgrad-batch__val">{row.value}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
