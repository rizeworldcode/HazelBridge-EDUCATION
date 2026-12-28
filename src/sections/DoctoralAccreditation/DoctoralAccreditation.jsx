import {
  FileTextIcon,
  GlobeIcon,
  GraduationCapIcon,
  LinkChainIcon,
  MapPinIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAccreditation.css';

const ACCRED_ICONS = {
  ribbon: RibbonAwardIcon,
  pin: MapPinIcon,
  link: LinkChainIcon,
  cap: GraduationCapIcon,
  file: FileTextIcon,
  globe: GlobeIcon,
};

/**
 * Global accreditation cards and international academic partner network section.
 */
export default function DoctoralAccreditation({ data }) {
  return (
    <section className="doc-accred">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="doc-accred__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-accred__title">{data.title}</h2>
          <p className="doc-accred__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-accred__grid">
          {data.cards.map((card) => {
            const IconComponent = ACCRED_ICONS[card.icon] || RibbonAwardIcon;
            return (
              <article key={card.id} className="doc-accred__card">
                <div className="doc-accred__icon-box">
                  <IconComponent />
                </div>
                <h3 className="doc-accred__card-title">{card.title}</h3>
                <p className="doc-accred__card-desc">{card.description}</p>
              </article>
            );
          })}
        </div>

        <div className="doc-accred__partners-wrap">
          {data.partnersEyebrow && (
            <span className="eyebrow">{data.partnersEyebrow}</span>
          )}
          <h3 className="doc-accred__partners-title">{data.partnersHeading}</h3>
          <p className="doc-accred__partners-sub">{data.partnersSubtitle}</p>

          <div className="doc-accred__partners-grid">
            {data.partners.map((partner) => (
              <article key={partner.id} className="doc-accred__partner-card">
                <h4 className="doc-accred__partner-name">{partner.name}</h4>
                <div className="doc-accred__partner-country">{partner.country}</div>
                <p className="doc-accred__partner-desc">{partner.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
