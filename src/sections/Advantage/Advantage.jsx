import {
  BoltIcon,
  CompassIcon,
  GlobeIcon,
  GraduationCapIcon,
  ShieldIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import campusStripImg from '../../assets/kennedy-phd-banner.jpg';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import {
  ADVANTAGE_BOTTOM_CARDS,
  ADVANTAGE_CARDS,
  COMMITMENT_POINTS,
} from '../../data/advantageData';
import './Advantage.css';

const ADVANTAGE_ICONS = {
  globe: GlobeIcon,
  shield: ShieldIcon,
  compass: CompassIcon,
  users: UsersIcon,
  cap: GraduationCapIcon,
  bolt: BoltIcon,
};

/**
 * Why Choose HazelBridge section pairing the dark approach card with
 * institutional trust pillars and international learning highlights.
 */
export default function Advantage() {
  return (
    <section className="advantage">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="advantage__header">
          <span className="eyebrow">WHY CHOOSE HAZELBRIDGE</span>
          <h2 className="section-heading advantage__title">
            The Right Guidance Makes Every Academic Decision Easier
          </h2>
          <p className="advantage__subtitle">
            Choosing a doctoral programme or professional learning option is an important step.
            HazelBridge helps you understand your choices, check your eligibility and explore suitable
            academic opportunities through partner institutions.
          </p>
        </div>

        <div className="advantage__top-grid">
          <div className="advantage__commitment">
            <span className="eyebrow advantage__commitment-eyebrow">OUR APPROACH</span>
            <h3 className="advantage__commitment-title">
              Your goals and experience come before programme suggestions.
            </h3>
            <p className="advantage__commitment-text">
              We first learn about your education, work experience and future plans. This helps us
              guide you towards academic pathways that match your interests and professional
              background.
            </p>
            <ul className="advantage__commitment-list">
              {COMMITMENT_POINTS.map((point) => (
                <li key={point} className="advantage__commitment-item">
                  <span className="advantage__commitment-dot" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="advantage__cards-grid">
            {ADVANTAGE_CARDS.map((card) => {
              const IconComponent = ADVANTAGE_ICONS[card.icon] || ShieldIcon;
              return (
                <article key={card.id} className="advantage__card">
                  <div className="advantage__card-icon">
                    <IconComponent />
                  </div>
                  <h3 className="advantage__card-title">{card.title}</h3>
                  <p className="advantage__card-desc">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="advantage__bottom-grid">
          {ADVANTAGE_BOTTOM_CARDS.map((card) => {
            const IconComponent = ADVANTAGE_ICONS[card.icon] || BoltIcon;
            return (
              <article key={card.id} className="advantage__bottom-card">
                <div className="advantage__bottom-icon">
                  <IconComponent />
                </div>
                <div>
                  <h3 className="advantage__card-title">{card.title}</h3>
                  <p className="advantage__card-desc">{card.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="advantage__campus-strip" aria-hidden="true">
        <img src={campusStripImg} alt="" className="advantage__campus-img" />
        <div className="advantage__campus-scrim" />
        <span className="advantage__campus-wordmark">HazelBridge</span>
      </div>
    </section>
  );
}
