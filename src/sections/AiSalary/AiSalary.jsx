import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import { AI_SALARY_LEVELS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiSalary.css';

/**
 * Reusable three-tier compensation progression cards with visual progression bars.
 */
export default function AiSalary({
  title = 'AI Professional Salary Trajectory',
  subtitle = 'AI practitioner salaries grow significantly with experience. This is what a realistic progression looks like.',
  levels = AI_SALARY_LEVELS,
}) {
  return (
    <section className="ai-salary">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="ai-salary__header">
          <span className="eyebrow">COMPENSATION OUTLOOK</span>
          <h2 className="section-heading ai-salary__title">{title}</h2>
          <p className="ai-salary__subtitle">{subtitle}</p>
        </div>

        <div className="ai-salary__grid">
          {levels.map((tier) => (
            <article key={tier.id} className="ai-salary__card">
              <div className="ai-salary__level">{tier.level}</div>
              <div className="ai-salary__range">{tier.range}</div>
              <p className="ai-salary__period">{tier.period}</p>

              <div className="ai-salary__bar-track">
                <div
                  className={`ai-salary__bar-fill ai-salary__bar-fill--${tier.tone}`}
                  style={{ width: `${tier.fillPercent}%` }}
                />
              </div>

              <ul className="ai-salary__roles">
                {tier.roles.map((role) => (
                  <li key={role} className="ai-salary__role">
                    <span className={`ai-salary__check--${tier.tone}`}>
                      <CheckCircleSmallIcon />
                    </span>
                    <span>{role}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <p className="ai-salary__footnote">
          Salary ranges are indicative and vary by geography, employer, and individual performance.
        </p>
      </div>
    </section>
  );
}
