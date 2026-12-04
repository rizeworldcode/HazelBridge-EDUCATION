import { CYBER_GRADUATE_OUTCOMES } from '../../data/cybersecurityData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './GraduateOutcomes.css';

/**
 * Real Career Transitions section displaying graduate before/after outcomes and testimonials.
 */
export default function GraduateOutcomes({ stories = CYBER_GRADUATE_OUTCOMES }) {
  return (
    <section className="grad-outcomes">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="grad-outcomes__header">
          <span className="eyebrow">GRADUATE OUTCOMES</span>
          <h2 className="section-heading grad-outcomes__title">
            Real Career Transitions
          </h2>
          <p className="grad-outcomes__subtitle">
            Graduates from varied starting points who used this programme to launch and advance
            cybersecurity careers.
          </p>
        </div>

        <div className="grad-outcomes__grid">
          {stories.map((item) => (
            <article key={item.id} className="grad-outcomes__card">
              <div className="grad-outcomes__journey">
                <div className="grad-outcomes__stage">
                  <span className="grad-outcomes__stage-label">Started As</span>
                  <p className="grad-outcomes__stage-text">{item.startedAs}</p>
                </div>
                <div className="grad-outcomes__stage grad-outcomes__stage--now">
                  <span className="grad-outcomes__stage-label">Now</span>
                  <p className="grad-outcomes__stage-text">{item.now}</p>
                </div>
              </div>

              <blockquote className="grad-outcomes__quote">{item.quote}</blockquote>

              <div className="grad-outcomes__author">
                <div
                  className="grad-outcomes__avatar"
                  style={{ backgroundColor: item.avatarColor }}
                >
                  {item.initials}
                </div>
                <div>
                  <div className="grad-outcomes__name">{item.name}</div>
                  <div className="grad-outcomes__role">{item.role}</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
