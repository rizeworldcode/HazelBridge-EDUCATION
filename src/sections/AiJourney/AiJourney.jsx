import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import { AI_JOURNEY_MONTHS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiJourney.css';

/**
 * Reusable dark multi-month vertical learning timeline detailing curriculum progression
 * and the highlighted Career Launch phase.
 */
export default function AiJourney({
  sectionId = 'ai-curriculum',
  eyebrow = '4-MONTH LEARNING JOURNEY',
  title = 'Your Complete AI Practitioner Transformation',
  subtitle = 'From AI foundations to deployed projects — every phase builds on the last with a clear, outcome-driven structure.',
  months = AI_JOURNEY_MONTHS,
}) {
  return (
    <section id={sectionId} className="ai-journey">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ai-journey__header">
          <span className="eyebrow ai-journey__eyebrow">{eyebrow}</span>
          <h2 className="section-heading ai-journey__title">{title}</h2>
          <p className="ai-journey__subtitle">{subtitle}</p>
        </div>

        <div className="ai-journey__timeline">
          {months.map((month, idx) => {
            const isLast = idx === months.length - 1;
            const isFeatured = Boolean(month.featured);

            return (
              <div key={month.step} className="ai-journey__row">
                <div className="ai-journey__rail">
                  <div className={`ai-journey__step ai-journey__step--${month.tone}`}>
                    {month.step}
                  </div>
                  {!isLast && <div className="ai-journey__line" aria-hidden="true" />}
                </div>

                <article
                  className={`ai-journey__card ${isFeatured ? 'ai-journey__card--featured' : ''}`}
                >
                  <div className="ai-journey__head">
                    <span className={`ai-journey__month ai-journey__month--${month.tone}`}>
                      {month.eyebrow}
                    </span>
                    {month.badge && <span className="ai-journey__badge">{month.badge}</span>}
                  </div>

                  <h3 className="ai-journey__card-title">{month.title}</h3>
                  {month.description && (
                    <p
                      className={`ai-journey__card-desc ${
                        !month.topics?.length ? 'ai-journey__card-desc--solo' : ''
                      }`}
                    >
                      {month.description}
                    </p>
                  )}

                  {month.topics?.length > 0 && (
                    <ul
                      className={`ai-journey__topics ${isFeatured ? 'ai-journey__topics--boxed' : ''}`}
                    >
                      {month.topics.map((topic) => (
                        <li key={topic} className="ai-journey__topic">
                          <span
                            className={`ai-journey__topic-icon ai-journey__month--${month.tone}`}
                          >
                            <CheckCircleSmallIcon />
                          </span>
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
