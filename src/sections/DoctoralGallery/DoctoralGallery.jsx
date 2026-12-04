import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralGallery.css';

/**
 * Three-column photo gallery cards showcasing ceremonies, community, and heritage.
 */
export default function DoctoralGallery({ data, surface = false }) {
  return (
    <section
      className={`doc-gallery ${surface ? 'doc-gallery--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="doc-gallery__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-gallery__title">{data.title}</h2>
          {data.subtitle && (
            <p className="doc-gallery__subtitle">{data.subtitle}</p>
          )}
        </div>

        <div className="doc-gallery__grid">
          {data.cards.map((item) => (
            <article key={item.id} className="doc-gallery__card">
              <div className="doc-gallery__media">
                <img
                  src={item.image}
                  alt={item.title}
                  className="doc-gallery__img"
                />
              </div>
              <div className="doc-gallery__body">
                <h3 className="doc-gallery__card-title">{item.title}</h3>
                <p className="doc-gallery__card-sub">{item.subtitle}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
