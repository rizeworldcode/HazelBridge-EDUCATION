import {
  CheckCircleSmallIcon,
  GlobeIcon,
  RibbonAwardIcon,
  ShieldIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralInstitution.css';

const FACT_ICONS = {
  globe: GlobeIcon,
  ribbon: RibbonAwardIcon,
  users: UsersIcon,
  shield: ShieldIcon,
  check: CheckCircleSmallIcon,
};

/**
 * About University section pairing campus visual with institutional facts.
 * Supports `layout="split-cards"` for intro-left, photo-right, and 2x2 facts grid below.
 */
export default function DoctoralInstitution({
  data,
  surface = false,
  layout = 'default',
  sectionId = undefined,
}) {
  if (layout === 'split-cards') {
    return (
      <section
        id={sectionId}
        className={`doc-inst ${data.theme === 'gold' ? 'doc-inst--gold' : ''} ${
          surface ? 'doc-inst--surface' : ''
        }`}
      >
        <CoralRibbonDecor variant="bottom-left" />
        <div className="container">
          <div className="doc-inst__split-top">
            <div className="doc-inst__header">
              <span className="eyebrow">{data.eyebrow}</span>
              <h2 className="section-heading doc-inst__title">{data.title}</h2>
              {data.subtitle && (
                <p className="doc-inst__subtitle">{data.subtitle}</p>
              )}
            </div>

            <div className="doc-inst__photo-wrap">
              <img
                src={data.campusImage}
                alt={data.campusAlt}
                className="doc-inst__photo"
              />
            </div>
          </div>

          <div className="doc-inst__facts-grid">
            {data.facts.map((fact) => {
              const IconComponent = FACT_ICONS[fact.icon] || GlobeIcon;
              return (
                <article key={fact.id} className="doc-inst__fact-card">
                  <span className="doc-inst__fact-icon">
                    <IconComponent />
                  </span>
                  <div>
                    <h3 className="doc-inst__fact-title">{fact.title}</h3>
                    <p className="doc-inst__fact-desc">{fact.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id={sectionId}
      className={`doc-inst ${data.theme === 'gold' ? 'doc-inst--gold' : ''} ${
        surface ? 'doc-inst--surface' : ''
      }`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container doc-inst__grid">
        <div>
          <div className="doc-inst__header">
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading doc-inst__title">{data.title}</h2>
          </div>

          <div className="doc-inst__photo-wrap">
            <img
              src={data.campusImage}
              alt={data.campusAlt}
              className="doc-inst__photo"
            />
          </div>
        </div>

        <div className="doc-inst__facts-card">
          <h3 className="doc-inst__facts-title">{data.factsTitle}</h3>

          <div className="doc-inst__facts-list">
            {data.facts.map((fact) => {
              const IconComponent = FACT_ICONS[fact.icon] || GlobeIcon;
              return (
                <div key={fact.id} className="doc-inst__fact">
                  <span className="doc-inst__fact-icon">
                    <IconComponent />
                  </span>
                  <div>
                    <div className="doc-inst__fact-title">{fact.title}</div>
                    <p className="doc-inst__fact-desc">{fact.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
