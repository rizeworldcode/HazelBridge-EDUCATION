import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import { AI_MENTORSHIP_DATA } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiMentorship.css';

/**
 * Practitioner Mentorship split section highlighting 1-on-1 project reviews and live guidance.
 */
export default function AiMentorship() {
  return (
    <section className="ai-mentorship">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container ai-mentorship__grid">
        <div>
          <span className="eyebrow ai-mentorship__eyebrow">
            {AI_MENTORSHIP_DATA.eyebrow}
          </span>
          <h2 className="section-heading ai-mentorship__title">
            {AI_MENTORSHIP_DATA.title}
          </h2>

          <div className="ai-mentorship__paragraphs">
            {AI_MENTORSHIP_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="ai-mentorship__text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="ai-mentorship__dark-shell">
          <div className="ai-mentorship__dark-inner">
            <span className="ai-mentorship__card-eyebrow">
              {AI_MENTORSHIP_DATA.cardEyebrow}
            </span>
            <h3 className="ai-mentorship__card-title">{AI_MENTORSHIP_DATA.cardTitle}</h3>
            <p className="ai-mentorship__card-desc">{AI_MENTORSHIP_DATA.cardDescription}</p>

            <ul className="ai-mentorship__points">
              {AI_MENTORSHIP_DATA.cardPoints.map((point) => (
                <li key={point} className="ai-mentorship__point">
                  <span className="ai-mentorship__point-icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
