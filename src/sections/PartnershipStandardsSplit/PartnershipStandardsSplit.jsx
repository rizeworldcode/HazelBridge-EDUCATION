import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './PartnershipStandardsSplit.css';

/**
 * Asymmetric split showcase pairing a dark editorial narrative card on the left
 * with a 2x2 grid of clean pillar cards on the right.
 */
export default function PartnershipStandardsSplit({
  data,
  surface = true,
  darkLeft = false,
}) {
  return (
    <section
      className={`part-split ${surface ? 'part-split--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        {(data.sectionTitle || data.sectionEyebrow) && (
          <div className="part-split__section-header">
            {data.sectionEyebrow && (
              <span className="eyebrow">{data.sectionEyebrow}</span>
            )}
            {data.sectionTitle && (
              <h2 className="section-heading part-split__section-title">
                {data.sectionTitle}
              </h2>
            )}
            {data.sectionSubtitle && (
              <p className="part-split__section-subtitle">
                {data.sectionSubtitle}
              </p>
            )}
          </div>
        )}

        <div className="part-split__grid">
          <div
            className={`part-split__dark ${
              darkLeft ? 'part-split__dark--navy' : ''
            }`}
          >
            <span className="eyebrow part-split__eyebrow">{data.eyebrow}</span>
            <h3 className="part-split__title">{data.title}</h3>
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 24)} className="part-split__text">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="part-split__cards">
            {data.cards.map((card) => (
              <article key={card.id} className="part-split__card">
                <h3 className="part-split__card-title">{card.title}</h3>
                <p className="part-split__card-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
