import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './CredibilityStandards.css';

/**
 * Full-bleed dark editorial band pairing an eligibility/transparency promise
 * with a 2x2 grid of dark glass standard cards.
 */
export default function CredibilityStandards({ data }) {
  return (
    <section className="cred-std">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="cred-std__grid">
          <div className="cred-std__left">
            <span className="eyebrow cred-std__eyebrow">{data.eyebrow}</span>
            <h2 className="cred-std__title">{data.title}</h2>
            <p className="cred-std__subtitle">{data.subtitle}</p>
          </div>

          <div className="cred-std__cards">
            {data.cards.map((card) => (
              <article key={card.id} className="cred-std__card">
                <h3 className="cred-std__card-title">{card.title}</h3>
                <p className="cred-std__card-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
