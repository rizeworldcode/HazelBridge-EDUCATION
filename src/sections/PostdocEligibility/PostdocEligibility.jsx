import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './PostdocEligibility.css';

/**
 * Tiered entry requirements block featuring a full-width primary qualification
 * card stacked above a three-column supporting criteria grid.
 */
export default function PostdocEligibility({ data, surface = true }) {
  return (
    <section
      className={`postdoc-elig ${surface ? '' : 'postdoc-elig--white'}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="postdoc-elig__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading postdoc-elig__title">{data.title}</h2>
          <p className="postdoc-elig__subtitle">{data.subtitle}</p>
        </div>

        <div className="postdoc-elig__wrap">
          <article className="postdoc-elig__lead-card">
            <h3 className="postdoc-elig__card-title">{data.lead.title}</h3>
            <p className="postdoc-elig__card-desc">{data.lead.description}</p>
          </article>

          <div className="postdoc-elig__grid">
            {data.cards.map((card) => (
              <article key={card.id} className="postdoc-elig__card">
                <h3 className="postdoc-elig__card-title">{card.title}</h3>
                <p className="postdoc-elig__card-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
