import { NETWORK_STATS, UNIVERSITY_PARTNERS } from '../../data/networkData';
import { isUniversityPaused } from '../../data/pausedPages';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import './AcademicNetwork.css';

function CoralPetalMark() {
  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path d="M12 12C42 12 56 26 56 56C26 56 12 42 12 12Z" fill="currentColor" />
      <path d="M108 12C78 12 64 26 64 56C94 56 108 42 108 12Z" fill="currentColor" />
      <path d="M12 108C42 108 56 94 56 64C26 64 12 78 12 108Z" fill="currentColor" />
      <path d="M108 108C78 108 64 94 64 64C94 64 108 78 108 108Z" fill="currentColor" />
    </svg>
  );
}

function GeometricStarDivider() {
  return (
    <svg
      className="network__ticker-glyph"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="14" strokeOpacity="0.4" />
      <path d="M20 4V36M4 20H36M8.5 8.5L31.5 31.5M31.5 8.5L8.5 31.5" strokeOpacity="0.35" />
      <circle cx="20" cy="20" r="4.5" fill="#ffffff" />
    </svg>
  );
}

/**
 * Network overview section featuring 4 stepped informational cards and a
 * full-width horizontal partner university marquee.
 */
export default function AcademicNetwork() {
  const activePartners = UNIVERSITY_PARTNERS.filter(
    (partner) => !isUniversityPaused(partner.id) && !isUniversityPaused(partner.name)
  );
  const repeatedPartners =
    activePartners.length === 0
      ? []
      : activePartners.length === 1
        ? Array(4).fill(activePartners[0])
        : activePartners.length === 2
          ? [...activePartners, ...activePartners, ...activePartners, ...activePartners]
          : [...activePartners, ...activePartners];

  return (
    <section id="network" className="network">
      <div className="container">
        <div className="network__intro">
          <div className="network__emblem">
            <CoralPetalMark />
          </div>

          <div className="network__header">
            <span className="eyebrow">INTERNATIONAL ACADEMIC OPTIONS</span>
            <h2 className="section-heading network__title">
              Explore Academic Institutions for Your Next Career Step
            </h2>
            <p className="network__subtitle">
              Discover academic opportunities through institutions offering doctoral and
              professional learning programmes. Compare available options, understand admission
              requirements and find a pathway that suits your educational background and career
              goals.
            </p>
          </div>
        </div>

        <div className="network__stats-stage">
          <CoralRibbonDecor variant="accent" />
          <div className="network__stats">
            {NETWORK_STATS.map((stat, idx) => (
              <div
                key={stat.value}
                className={`network__stat-card ${
                  idx % 2 === 1 ? 'network__stat-card--stepped' : ''
                }`}
              >
                <div className="network__stat-value">{stat.value}</div>
                <div className="network__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {repeatedPartners.length > 0 && (
        <div className="network__marquee" aria-label="Partner universities">
          <div className="network__track">
            {repeatedPartners.map((partner, idx) => (
              <div key={`${partner.id}-${idx}`} className="network__ticker-item">
                <GeometricStarDivider />
                <UniversityLogoImg
                  candidates={[partner.id, partner.name, partner.badge]}
                  size="md"
                />
                <span
                  className={`network__ticker-name ${
                    idx % 2 === 1 ? 'network__ticker-name--coral' : ''
                  }`}
                >
                  {partner.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
