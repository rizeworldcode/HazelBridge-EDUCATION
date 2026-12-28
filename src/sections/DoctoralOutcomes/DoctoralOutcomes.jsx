import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralOutcomes.css';

/**
 * Four-column Recognition & Graduate Outcomes cards.
 */
export default function DoctoralOutcomes({
  data,
  columns = 4,
  surface = true,
  align = 'center',
}) {
  const gridClass =
    columns === 2
      ? 'doc-outcomes__grid--two'
      : columns === 3
        ? 'doc-outcomes__grid--three'
        : columns === 5
          ? 'doc-outcomes__grid--five'
          : '';

  return (
    <section
      className={`doc-outcomes ${surface ? '' : 'doc-outcomes--white'} ${
        align === 'left' ? 'doc-outcomes--left' : ''
      }`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-outcomes__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-outcomes__title">{data.title}</h2>
          <p className="doc-outcomes__subtitle">{data.subtitle}</p>
        </div>

        <div className={`doc-outcomes__grid ${gridClass}`}>
          {data.cards.map((card) => (
            <article key={card.id} className="doc-outcomes__card">
              <h3 className="doc-outcomes__card-title">{card.title}</h3>
              <p className="doc-outcomes__card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
