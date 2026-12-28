import { ChevronDownIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { TRANSFORMATION_PATHS } from '../../data/journeyData';
import './TransformationJourney.css';

/**
 * Warm Cream editorial band with vertical architectural hairline grid,
 * floating pathway badges, 4-column tiered transformation cards, and closing statement.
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
            <span className="eyebrow journey__eyebrow">YOUR NEXT CAREER CHAPTER</span>
            <h2 className="section-heading journey__title">
              Turn Your Experience Into New Learning Opportunities
            </h2>
            <p className="journey__subtitle">
              Your professional journey can open doors to further education and new skills.
              HazelBridge helps experienced professionals explore academic pathways, doctoral study
              options and professional recognition through its partner institutions.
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
                <span className="journey__label journey__label--start">YOUR PROFESSIONAL ROLE</span>
                <h3 className="journey__card-title">{item.startTitle}</h3>
                <p className="journey__card-sub">{item.startSub}</p>
              </div>

              <div className="journey__connector" aria-hidden="true">
                <ChevronDownIcon />
              </div>

              <div className="journey__tier journey__tier--pathway">
                <span className="journey__label journey__label--pathway">LEARNING OPTION</span>
                <h3 className="journey__card-title">{item.pathwayTitle}</h3>
                <p className="journey__card-sub">{item.pathwaySub}</p>
              </div>

              <div className="journey__connector" aria-hidden="true">
                <ChevronDownIcon />
              </div>

              <div className="journey__tier journey__tier--outcome">
                <span className="journey__label journey__label--outcome">POTENTIAL BENEFIT</span>
                <h3 className="journey__card-title">{item.outcomeTitle}</h3>
                <p className="journey__card-sub">{item.outcomeSub}</p>
              </div>
            </article>
          ))}
        </div>

        <p className="journey__bottom-text">
          Your experience has value. Explore the right academic and professional learning options
          to take your next step with confidence.
        </p>
      </div>
    </section>
  );
}
