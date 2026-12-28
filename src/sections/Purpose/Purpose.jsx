import { PURPOSE_CARDS } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './Purpose.css';

/**
 * Mission and Vision dual-card section defining HazelBridge's core objective.
 */
export default function Purpose() {
  return (
    <section className="purpose">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="purpose__header">
          <span className="eyebrow">OUR OBJECTIVE</span>
          <h2 className="section-heading purpose__title">What Drives Our Work</h2>
          <p className="purpose__subtitle">
            We want to make it easier for experienced professionals to find learning opportunities
            that match their knowledge, career goals and future plans.
          </p>
        </div>

        <div className="purpose__grid">
          {PURPOSE_CARDS.map((card) => (
            <article key={card.id} className="purpose__card">
              <span className={`eyebrow purpose__eyebrow--${card.tone}`}>
                {card.eyebrow}
              </span>
              <h3 className="purpose__card-title">{card.title}</h3>
              <p className="purpose__card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
