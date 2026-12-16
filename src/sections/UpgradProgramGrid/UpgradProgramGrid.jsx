import { ArrowRightIcon, SparklesIcon } from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { filterActiveItems } from '../../data/pausedPages';
import { getUniversityLogo } from '../../data/universityLogos';
import './UpgradProgramGrid.css';

/**
 * Three-column partner programme directory linking to every HazelBridge Education x upGrad
 * doctorate and C-suite executive leadership page.
 */
export default function UpgradProgramGrid({ data, surface = false }) {
  const { navigate } = useRouter();

  return (
    <section
      className={`upgrad-grid-sec ${surface ? 'upgrad-grid-sec--surface' : ''}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="upgrad-grid-sec__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-grid-sec__title">
            {data.title}
          </h2>
          <p className="upgrad-grid-sec__subtitle">{data.subtitle}</p>
        </div>

        <div className="upgrad-grid-sec__grid">
          {filterActiveItems(data.cards).map((card) => (
            <article
              key={card.id}
              className={`upgrad-grid-sec__card${
                card.featured ? ' upgrad-grid-sec__card--featured' : ''
              }`}
            >
              <span className="upgrad-grid-sec__pill">
                <SparklesIcon />
                <span>{card.tag}</span>
              </span>

              {getUniversityLogo(card.id, card.page, card.institute) && (
                <div className="upgrad-grid-sec__logo-row">
                  <UniversityLogoImg
                    candidates={[card.id, card.page, card.institute]}
                    size="sm"
                  />
                </div>
              )}

              <div className="upgrad-grid-sec__institute">{card.institute}</div>
              <h3 className="upgrad-grid-sec__card-title">{card.title}</h3>
              <p className="upgrad-grid-sec__card-desc">{card.description}</p>

              <a
                href={card.href}
                className="upgrad-grid-sec__link"
                onClick={(event) => {
                  event.preventDefault();
                  navigate(card.page);
                }}
              >
                <span>{card.linkLabel || 'View programme'}</span>
                <ArrowRightIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
