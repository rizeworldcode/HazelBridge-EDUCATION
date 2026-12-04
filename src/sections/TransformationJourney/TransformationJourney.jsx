import { ChevronDownIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { TRANSFORMATION_PATHS } from '../../data/journeyData';
import './TransformationJourney.css';

/**
 * Eduvera-inspired Warm Cream editorial band (`00:10–00:16`): vertical architectural
 * hairline grid, huge statement headline flanked by tilted floating sticker pills
 * derived directly from pathway labels, and crisp 4-column tiered transformation cards.
 */
export default function TransformationJourney() {
  return (
    <section className="journey surface-grid-lines">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="journey__editorial">
          <div className="journey__stickers" aria-hidden="true">
            {TRANSFORMATION_PATHS.map((item, idx) => (
              <span
                key={item.id}
                className={`journey__sticker journey__sticker--pos-${idx + 1} ${
                  idx % 2 === 1 ? 'journey__sticker--coral' : ''
                }`}
              >
                {item.pathwayTitle}
              </span>
            ))}
          </div>

          <div className="journey__header">
            <span className="eyebrow journey__eyebrow">THE TRANSFORMATION JOURNEY</span>
            <h2 className="section-heading journey__title">
              From Professional Achievement To Global Academic Recognition
            </h2>
            <p className="journey__subtitle">
              HazelBridge Education helps experienced professionals progress beyond career success into academic
              distinction, thought leadership, and international recognition.
            </p>
          </div>
        </div>

        <div className="journey__grid">
          {TRANSFORMATION_PATHS.map((item, idx) => (
            <article
              key={item.id}
              className={`journey__column ${
                idx % 2 === 1 ? 'journey__column--stepped' : ''
              }`}
            >
              <div className="journey__tier journey__tier--start">
                <span className="journey__label journey__label--start">STARTING POINT</span>
                <h3 className="journey__card-title">{item.startTitle}</h3>
                <p className="journey__card-sub">{item.startSub}</p>
              </div>

              <div className="journey__connector" aria-hidden="true">
                <ChevronDownIcon />
              </div>

              <div className="journey__tier journey__tier--pathway">
                <span className="journey__label journey__label--pathway">PATHWAY</span>
                <h3 className="journey__card-title">{item.pathwayTitle}</h3>
                <p className="journey__card-sub">{item.pathwaySub}</p>
              </div>

              <div className="journey__connector" aria-hidden="true">
                <ChevronDownIcon />
              </div>

              <div className="journey__tier journey__tier--outcome">
                <span className="journey__label journey__label--outcome">OUTCOME</span>
                <h3 className="journey__card-title">{item.outcomeTitle}</h3>
                <p className="journey__card-sub">{item.outcomeSub}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
