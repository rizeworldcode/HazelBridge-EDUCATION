import { EXECUTIVE_PHILOSOPHY_DATA } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './ExecutivePhilosophy.css';

/**
 * Executive Education Philosophy pairing the dark manifesto card with three structure cards.
 */
export default function ExecutivePhilosophy() {
  return (
    <section className="exec-phil">
      <CoralRibbonDecor variant="top-left" />
      <div className="container exec-phil__layout">
        <div className="exec-phil__dark-card">
          <span className="eyebrow exec-phil__eyebrow">
            {EXECUTIVE_PHILOSOPHY_DATA.eyebrow}
          </span>
          <h2 className="exec-phil__title">{EXECUTIVE_PHILOSOPHY_DATA.title}</h2>

          <div className="exec-phil__paragraphs">
            {EXECUTIVE_PHILOSOPHY_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="exec-phil__text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="exec-phil__stack">
          {EXECUTIVE_PHILOSOPHY_DATA.cards.map((card) => (
            <article key={card.id} className="exec-phil__card">
              <h3 className="exec-phil__card-title">{card.title}</h3>
              <p className="exec-phil__card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
