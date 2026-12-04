import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import { AI_UPGRADE_PATHS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { getUniversityLogo } from '../../data/universityLogos';
import './AiUpgradePaths.css';

/**
 * Reusable three-column progression path comparison (Standard, Microsoft AI-900 Upgrade,
 * and Master's Degree Progression).
 */
export default function AiUpgradePaths({ paths = AI_UPGRADE_PATHS }) {
  const { standard, certification, masters } = paths;

  return (
    <section className="ai-paths">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="ai-paths__header">
          <span className="eyebrow">CHOOSE YOUR FUTURE</span>
          <h2 className="section-heading ai-paths__title">Choose Your Future Path</h2>
          <p className="ai-paths__subtitle">
            Complete the programme and unlock additional progression opportunities tailored to your
            career ambitions.
          </p>
        </div>

        <div className="ai-paths__grid">
          <article className="ai-paths__card">
            <div className="ai-paths__eyebrow">{standard.eyebrow}</div>
            <h3 className="ai-paths__card-title">{standard.title}</h3>
            <p className="ai-paths__card-sub ai-paths__card-sub--purple">
              {standard.subtitle}
            </p>

            <div className="ai-paths__highlight-box">
              <span className="ai-paths__box-label">Duration</span>
              <span className="ai-paths__box-value">{standard.duration}</span>
            </div>

            <ul className="ai-paths__features">
              {standard.features.map((item) => (
                <li key={item} className="ai-paths__feature">
                  <span className="ai-paths__check--purple">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="ai-paths__outcome">
              <div className="ai-paths__outcome-label">Outcome</div>
              <div className="ai-paths__outcome-title">{standard.outcomeTitle}</div>
            </div>
          </article>

          <article className="ai-paths__card ai-paths__card--blue">
            <span className="ai-paths__top-badge ai-paths__top-badge--blue">
              {certification.badge}
            </span>
            <div className="ai-paths__eyebrow ai-paths__eyebrow--blue">
              {certification.eyebrow}
            </div>
            <h3 className="ai-paths__card-title">{certification.title}</h3>
            <p className="ai-paths__card-sub">{certification.investment}</p>

            <div className="ai-paths__highlight-box ai-paths__highlight-box--blue">
              <span className="ai-paths__box-label ai-paths__box-label--blue">Includes</span>
              <span className="ai-paths__box-value">{certification.includesTitle}</span>
            </div>

            <ul className="ai-paths__features">
              {certification.features.map((item) => (
                <li key={item} className="ai-paths__feature">
                  <span className="ai-paths__check--blue">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="ai-paths__outcome ai-paths__outcome--blue">
              <div className="ai-paths__outcome-label ai-paths__outcome-label--blue">Outcome</div>
              <div className="ai-paths__outcome-title">{certification.outcomeTitle}</div>
              <div className="ai-paths__outcome-sub">{certification.outcomeSub}</div>
            </div>
          </article>

          <article className="ai-paths__card ai-paths__card--gold">
            <span className="ai-paths__top-badge ai-paths__top-badge--gold">
              {masters.badge}
            </span>
            <div className="ai-paths__eyebrow ai-paths__eyebrow--gold">
              {masters.eyebrow}
            </div>
            <h3 className="ai-paths__card-title">{masters.title}</h3>
            <p className="ai-paths__card-sub">{masters.investment}</p>

            <div className="ai-paths__highlight-box ai-paths__highlight-box--gold">
              <div className="ai-paths__duration-row">
                <span>Additional Duration</span>
                <strong>{masters.additionalDuration}</strong>
              </div>
              <div className="ai-paths__duration-row">
                <span>Total Journey</span>
                <strong>{masters.totalJourney}</strong>
              </div>
            </div>

            <div className="ai-paths__section-label">PROGRESS THROUGH</div>
            <div className="ai-paths__partners">
              {masters.partners.map((partner) => (
                <div key={partner.id} className="ai-paths__partner-card">
                  {getUniversityLogo(partner.id, partner.name, partner.code) ? (
                    <UniversityLogoImg
                      candidates={[partner.id, partner.name, partner.code]}
                      size="xs"
                    />
                  ) : (
                    <span className="ai-paths__partner-badge">{partner.code}</span>
                  )}
                  <div>
                    <div className="ai-paths__partner-name">{partner.name}</div>
                    <div className="ai-paths__partner-loc">{partner.location}</div>
                  </div>
                </div>
              ))}
              <div className="ai-paths__partner-card ai-paths__partner-card--dashed">
                <span className="ai-paths__partner-badge">+</span>
                <div>
                  <div className="ai-paths__partner-name">More Partners Coming</div>
                  <div className="ai-paths__partner-loc">Network expanding</div>
                </div>
              </div>
            </div>

            <div className="ai-paths__accred-box">
              <div className="ai-paths__accred-title">ACCREDITATIONS &amp; RECOGNITION</div>
              <div className="ai-paths__accred-pills">
                {masters.accreditations.map((tag) => (
                  <span key={tag} className="ai-paths__accred-pill">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <ul className="ai-paths__features">
              {masters.features.map((item) => (
                <li key={item} className="ai-paths__feature">
                  <span className="ai-paths__check--gold">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="ai-paths__outcome ai-paths__outcome--gold">
              <div className="ai-paths__outcome-label ai-paths__outcome-label--gold">Outcome</div>
              <div className="ai-paths__outcome-title">{masters.outcomeTitle}</div>
              <div className="ai-paths__outcome-sub">{masters.outcomeSub}</div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
