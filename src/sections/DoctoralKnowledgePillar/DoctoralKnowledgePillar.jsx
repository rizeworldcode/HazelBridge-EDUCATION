import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralKnowledgePillar.css';

/**
 * Three-tier academic progression cards paired with a multi-item credibility strip.
 */
export default function DoctoralKnowledgePillar({
  data,
  surface = true,
  checkColumns = 3,
}) {
  return (
    <section
      className={`doc-know ${surface ? '' : 'doc-know--white'}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="doc-know__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-know__title">{data.title}</h2>
          <p className="doc-know__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-know__tiers">
          {data.tiers.map((tier) => (
            <article
              key={tier.id}
              className={`doc-know__tier ${
                tier.highlighted ? 'doc-know__tier--highlighted' : ''
              }`}
            >
              <h3 className="doc-know__tier-title">{tier.title}</h3>
              <p className="doc-know__tier-desc">{tier.description}</p>
            </article>
          ))}
        </div>

        {data.highlightsHeading && (
          <h3 className="doc-know__checks-heading">{data.highlightsHeading}</h3>
        )}

        <div
          className={`doc-know__checks ${
            checkColumns === 2 ? 'doc-know__checks--two' : ''
          }`}
        >
          {data.highlights.map((item) => (
            <div key={item} className="doc-know__check-item">
              <span className="doc-know__check-icon">
                <CheckCircleSmallIcon />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
