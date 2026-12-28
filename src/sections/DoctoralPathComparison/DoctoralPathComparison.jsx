import {
  CheckCircleSmallIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralPathComparison.css';

/**
 * Two-column comparison section contrasting two degree pathways side by side
 * (e.g. MBA vs DBA, or PhD vs Professional Doctorate).
 */
export default function DoctoralPathComparison({
  data,
  surface = false,
  wide = false,
}) {
  return (
    <section className={`doc-path ${surface ? 'doc-path--surface' : ''}`}>
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="doc-path__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-path__title">{data.title}</h2>
          <p className="doc-path__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`doc-path__grid ${wide ? 'doc-path__grid--wide' : ''}`}
        >
          {data.cards.map((card) => (
            <article
              key={card.id}
              className={`doc-path__card ${
                card.highlighted ? 'doc-path__card--highlighted' : ''
              }`}
            >
              <h3 className="doc-path__card-title">{card.title}</h3>
              <p className="doc-path__card-sub">{card.subtitle}</p>

              <ul className="doc-path__list">
                {card.points.map((point) => (
                  <li key={point} className="doc-path__item">
                    <span className="doc-path__icon">
                      {card.highlighted ? (
                        <RibbonAwardIcon />
                      ) : (
                        <CheckCircleSmallIcon />
                      )}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {data.footerNote && (
          <p className="doc-path__footer-note">{data.footerNote}</p>
        )}
      </div>
    </section>
  );
}
