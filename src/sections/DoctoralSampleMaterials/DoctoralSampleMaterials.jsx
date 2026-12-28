import {
  BadgeCheckIcon,
  BuildingIcon,
  CheckCircleSmallIcon,
  ClipboardListIcon,
  FileTextIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
  SparklesIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralSampleMaterials.css';

const MATERIAL_ICONS = {
  diploma: RibbonAwardIcon,
  transcript: ClipboardListIcon,
  enrollment: GraduationCapIcon,
  studentId: BadgeCheckIcon,
  documentation: FileTextIcon,
  convocation: SparklesIcon,
  check: CheckCircleSmallIcon,
  building: BuildingIcon,
};

/**
 * Programme Materials showcase pairing a 3-column grid of deliverable documents
 * or downloadable guides with an optional sample certificate preview frame.
 */
export default function DoctoralSampleMaterials({
  data,
  surface = true,
  sectionId = undefined,
  showCardButtons = false,
}) {
  const { navigate } = useRouter();

  const handleCardAction = (card) => {
    if (card.scrollTarget) {
      const el = document.getElementById(card.scrollTarget);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(card.targetPage || 'contact', card.targetHash ?? '#consultation-form');
  };

  return (
    <section
      id={sectionId}
      className={`doc-mats ${surface ? '' : 'doc-mats--white'}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container doc-mats__inner">
        {data.title && (
          <div className="doc-mats__header">
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading doc-mats__title">{data.title}</h2>
            <p className="doc-mats__subtitle">{data.subtitle}</p>
          </div>
        )}

        {data.cards?.length > 0 && (
          <div className="doc-mats__grid">
            {data.cards.map((card) => {
              const IconComponent = MATERIAL_ICONS[card.icon] || FileTextIcon;
              return (
                <article key={card.id} className="doc-mats__card">
                  <span className="doc-mats__icon">
                    <IconComponent />
                  </span>
                  <h3 className="doc-mats__card-title">{card.title}</h3>
                  <p className="doc-mats__card-desc">{card.description}</p>
                  {showCardButtons && card.linkLabel && (
                    <button
                      type="button"
                      className="doc-mats__card-link"
                      onClick={() => handleCardAction(card)}
                    >
                      {card.linkLabel} →
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}

        {data.preview && (
          <div
            className={`doc-mats__preview-block ${
              !data.title && !data.cards?.length
                ? 'doc-mats__preview-block--solo'
                : ''
            }`}
          >
            {data.preview.heading && (
              <h3 className="doc-mats__preview-heading">
                {data.preview.heading}
              </h3>
            )}
            <div className="doc-mats__dashed">
              <div className="doc-mats__sample-card">
                <div className="doc-mats__sample-label">
                  {data.preview.cardLabel}
                </div>
                <div className="doc-mats__sample-banner">
                  <span>{data.preview.bannerText}</span>
                </div>
                <p className="doc-mats__sample-caption">
                  {data.preview.caption}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
