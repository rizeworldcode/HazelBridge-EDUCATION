import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralJourney.css';

/**
 * Two-column doctoral journey timeline showing Admissions (Phase 1)
 * and Academic Timeline (Phase 2).
 */
export default function DoctoralJourney({ data }) {
  return (
    <section className="doc-journey">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="doc-journey__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-journey__title">{data.title}</h2>
          <p className="doc-journey__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-journey__columns">
          <div>
            <span className="doc-journey__phase-pill doc-journey__phase-pill--blue">
              {data.phase1Label}
            </span>
            {data.phase1Heading && (
              <h3 className="doc-journey__phase-heading">{data.phase1Heading}</h3>
            )}
            {data.phase1Subtitle && (
              <p className="doc-journey__phase-sub">{data.phase1Subtitle}</p>
            )}

            <div className="doc-journey__list">
              {data.phase1Steps.map((item) => (
                <div key={item.step} className="doc-journey__item">
                  <span className="doc-journey__num">{item.step}</span>
                  <div>
                    <h3 className="doc-journey__item-title">{item.title}</h3>
                    <p className="doc-journey__item-desc">{item.description}</p>
                    {item.duration && (
                      <p className="doc-journey__item-duration">{item.duration}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="doc-journey__phase-pill doc-journey__phase-pill--cyan">
              {data.phase2Label}
            </span>
            {data.phase2Heading && (
              <h3 className="doc-journey__phase-heading">{data.phase2Heading}</h3>
            )}
            {data.phase2Subtitle && (
              <p className="doc-journey__phase-sub">{data.phase2Subtitle}</p>
            )}

            <div className="doc-journey__list">
              {data.phase2Steps.map((item) => (
                <div key={item.duration} className="doc-journey__item doc-journey__item--cyan">
                  <span className="doc-journey__duration">{item.duration}</span>
                  <div>
                    <h3 className="doc-journey__item-title">{item.title}</h3>
                    <p className="doc-journey__item-desc">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
