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
 * The HazelBridge Education Advantage section pairing the dark commitment card with
 * institutional trust pillars and learner community highlights.
 */
export default function Advantage() {
  return (
    <section className="advantage">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="advantage__header">
          <span className="eyebrow">THE HAZELBRIDGE EDUCATION ADVANTAGE</span>
          <h2 className="section-heading advantage__title">
            Built for Ambitious Professionals Who Cannot Afford to Get This Wrong
          </h2>
          <p className="advantage__subtitle">
            A doctoral or recognition pathway is a multi-year investment. HazelBridge Education exists to ensure
            every decision is well-informed, well-matched, and well-supported.
          </p>
        </div>

        <div className="advantage__top-grid">
          <div className="advantage__commitment">
            <span className="eyebrow advantage__commitment-eyebrow">OUR COMMITMENT</span>
            <h3 className="advantage__commitment-title">
              No programme is recommended before your profile is understood.
            </h3>
            <p className="advantage__commitment-text">
              The consultation process is the product. HazelBridge Education does not operate like an admission
              agency pushing enrolments. Every recommendation is preceded by a detailed eligibility
              and pathway review designed to ensure the right fit.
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
        <span className="advantage__campus-wordmark">HazelBridge Education</span>
      </div>
    </section>
  );
}
