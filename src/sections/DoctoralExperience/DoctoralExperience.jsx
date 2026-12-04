import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralExperience.css';

/**
 * Six-card Learning Experience grid highlighting supervision, library, and peer support.
 */
export default function DoctoralExperience({ data }) {
  return (
    <section className="doc-exp">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-exp__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-exp__title">{data.title}</h2>
          <p className="doc-exp__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-exp__grid">
          {data.cards.map((card) => (
            <article key={card.id} className="doc-exp__card">
              <span className="doc-exp__icon">
                <CheckCircleSmallIcon />
              </span>
              <div>
                <h3 className="doc-exp__card-title">{card.title}</h3>
                <p className="doc-exp__card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
