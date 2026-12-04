import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './RegionalPathways.css';

/**
 * 2x2 regional breakdown grid presenting geographic footprint and
 * country tags for Europe, Americas, Asia-Pacific, and Middle East & Africa.
 */
export default function RegionalPathways({ data, surface = true }) {
  return (
    <section
      id="regional-pathways"
      className={`regional-paths ${surface ? 'regional-paths--surface' : ''}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="regional-paths__header">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="section-heading regional-paths__title">
            {data.title}
          </h2>
          <p className="regional-paths__subtitle">{data.subtitle}</p>
        </div>

        <div className="regional-paths__grid">
          {data.cards.map((card) => (
            <article key={card.id} className="regional-paths__card">
              <div className="regional-paths__region">{card.region}</div>
              <p className="regional-paths__desc">{card.description}</p>
              <div className="regional-paths__tags">
                {card.countries.map((country) => (
                  <span key={country} className="regional-paths__tag">
                    {country}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
