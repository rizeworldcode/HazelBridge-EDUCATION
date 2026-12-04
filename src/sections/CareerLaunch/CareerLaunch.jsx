import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import { CYBER_CAREER_LAUNCH } from '../../data/cybersecurityData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './CareerLaunch.css';

/**
 * Month 6 Career Launch section highlighting eight interview, CV, and placement activities.
 */
export default function CareerLaunch({ data = CYBER_CAREER_LAUNCH }) {
  return (
    <section className="career-launch">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="career-launch__header">
          <span className="eyebrow career-launch__eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading career-launch__title">{data.title}</h2>
          <p className="career-launch__lead">{data.lead}</p>
          {data.note && <p className="career-launch__note">{data.note}</p>}
        </div>

        <div className="career-launch__grid">
          {data.cards.map((card) => (
            <article key={card.id} className="career-launch__card">
              <span className="career-launch__icon">
                <CheckCircleSmallIcon />
              </span>
              <h3 className="career-launch__card-title">{card.title}</h3>
              <p className="career-launch__card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
