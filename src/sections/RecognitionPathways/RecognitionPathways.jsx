import {
  ArrowRightIcon,
  BadgeCheckIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './RecognitionPathways.css';

function PathwayIcon({ type }) {
  if (type === 'ribbon') return <RibbonAwardIcon />;
  if (type === 'check') return <BadgeCheckIcon />;
  return <GraduationCapIcon />;
}

/**
 * Three-column recognition pathways showcase highlighting Doctoral Pathways,
 * Honorary Recognition, and Executive Certifications with SPA route navigation.
 */
export default function RecognitionPathways({ data, surface = false }) {
  const { navigate } = useRouter();

  return (
    <section
      id="recognition-pathways"
      className={`rec-paths ${surface ? 'rec-paths--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="rec-paths__header">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="section-heading rec-paths__title">{data.title}</h2>
          <p className="rec-paths__subtitle">{data.subtitle}</p>
        </div>

        <div className="rec-paths__grid">
          {data.cards.map((card) => (
            <article
              key={card.id}
              className={`rec-paths__card ${
                card.featured ? 'rec-paths__card--featured' : ''
              }`}
            >
              <div className="rec-paths__icon-box">
                <PathwayIcon type={card.icon} />
              </div>

              <h3 className="rec-paths__card-title">{card.title}</h3>
              <p className="rec-paths__card-desc">{card.description}</p>

              <div className="rec-paths__tags">
                {card.tags.map((tag) => (
                  <span key={tag} className="rec-paths__tag">
                    {tag}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="rec-paths__btn"
                onClick={() => navigate(card.targetPage)}
              >
                <span>{card.ctaLabel}</span>
                <ArrowRightIcon />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
