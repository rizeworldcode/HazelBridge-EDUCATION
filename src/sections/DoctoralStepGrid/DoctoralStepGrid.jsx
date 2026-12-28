import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralStepGrid.css';

/**
 * Two-column numbered step cards with colored left edge stripe and circular badges
 * (used for Honorary Recognition step-by-step processes).
 */
export default function DoctoralStepGrid({
  data,
  surface = false,
  columns = 2,
  vertical = false,
  wide = false,
}) {
  const gridClass =
    columns === 1
      ? 'doc-steps__grid--single'
      : columns === 3
        ? `doc-steps__grid--three ${wide ? 'doc-steps__grid--wide' : ''}`
        : columns === 4
          ? 'doc-steps__grid--four'
          : columns === 5
            ? 'doc-steps__grid--five'
            : '';

  return (
    <section
      className={`doc-steps ${surface ? 'doc-steps--surface' : ''} ${
        vertical ? 'doc-steps--vertical' : ''
      }`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-steps__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-steps__title">{data.title}</h2>
          <p className="doc-steps__subtitle">{data.subtitle}</p>
        </div>

        {data.subheading && (
          <h3 className="doc-steps__subheading">{data.subheading}</h3>
        )}

        <div className={`doc-steps__grid ${gridClass}`}>
          {data.steps.map((item) => (
            <article
              key={item.num}
              className={`doc-steps__card doc-steps__card--${item.tone}`}
            >
              <span className={`doc-steps__badge doc-steps__badge--${item.tone}`}>
                {item.num}
              </span>
              <div>
                {item.meta && (
                  <div className="doc-steps__meta">{item.meta}</div>
                )}
                <h3 className="doc-steps__card-title">{item.title}</h3>
                <p className="doc-steps__card-desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
