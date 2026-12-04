import { PURPOSE_CARDS } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './Purpose.css';

/**
 * Mission and Vision dual-card section defining HazelBridge Education's core purpose.
 */
export default function Purpose() {
  return (
    <section className="purpose">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="purpose__header">
          <span className="eyebrow">PURPOSE</span>
          <h2 className="section-heading purpose__title">What we exist to do</h2>
          <p className="purpose__subtitle">
            Two clear statements that define every programme, partnership, and professional
            conversation at HazelBridge Education.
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
