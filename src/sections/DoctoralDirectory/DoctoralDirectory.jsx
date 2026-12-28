import { useRouter } from '../../context/useRouter';
import { RibbonAwardIcon, ShieldIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { filterActiveItems, isPagePaused } from '../../data/pausedPages';
import { getUniversityLogo } from '../../data/universityLogos';
import './DoctoralDirectory.css';

function UniversityCrestMark({ card }) {
  const realLogo = getUniversityLogo(card.id, card.name, card.brandShort);

  if (realLogo) {
    return (
      <div className="doc-dir__crest-box">
        <UniversityLogoImg
          candidates={[card.id, card.name, card.brandShort]}
          size="md"
        />
      </div>
    );
  }

  return (
    <div className="doc-dir__crest-box">
      <div
        className="doc-dir__crest-badge"
        style={{
          color: card.brandColor || '#1e3a8a',
          borderColor: card.brandBorder || 'rgba(30, 58, 138, 0.2)',
          backgroundColor: card.brandTint || 'rgba(37, 99, 235, 0.06)',
        }}
      >
        {card.crestType === 'shield' ? <ShieldIcon /> : <RibbonAwardIcon />}
      </div>
      <div className="doc-dir__crest-text">
        <span
          className="doc-dir__crest-short"
          style={{ color: card.brandColor || '#0f172a' }}
        >
          {card.brandShort}
        </span>
        {card.brandSub && (
          <span className="doc-dir__crest-sub">{card.brandSub}</span>
        )}
      </div>
    </div>
  );
}

/**
 * Partner university directory section featuring an optional overview banner
 * and three-column comparison cards with duration, format, recognition, and CTA.
 */
export default function DoctoralDirectory({
  data,
  sectionId = 'dba-universities',
  surface = false,
  columns = 3,
  includePaused = false,
}) {
  const { navigate } = useRouter();
  const visibleCards = includePaused
    ? data.cards
    : filterActiveItems(data.cards);

  return (
    <section
      id={sectionId}
      className={`doc-dir ${surface ? 'doc-dir--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        {data.introTitle && (
          <div className="doc-dir__intro">
            <span className="eyebrow">{data.introEyebrow}</span>
            <h2 className="section-heading doc-dir__intro-title">
              {data.introTitle}
            </h2>
            <p className="doc-dir__intro-sub">{data.introSubtitle}</p>
            {data.introNote && (
              <p className="doc-dir__intro-note">{data.introNote}</p>
            )}
            {data.introButtonLabel && (
              <button
                type="button"
                className="btn-primary doc-dir__intro-btn"
                onClick={() => navigate('partner-universities')}
              >
                {data.introButtonLabel}
              </button>
            )}
          </div>
        )}

        <div className="doc-dir__header">
          <h2 className="section-heading doc-dir__title">{data.title}</h2>
          <p className="doc-dir__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`doc-dir__grid ${
            columns === 2 || visibleCards.length <= 2 ? 'doc-dir__grid--two' : ''
          }`}
        >
          {visibleCards.map((card) => (
            <article key={card.id} className="doc-dir__card">
              <UniversityCrestMark card={card} />

              <h3 className="doc-dir__card-title">{card.name}</h3>
              <div className="doc-dir__country">{card.country}</div>
              <p className="doc-dir__desc">{card.description}</p>

              <div className="doc-dir__specs">
                {card.specs.map((spec) => (
                  <div key={spec.label} className="doc-dir__spec-row">
                    <span className="doc-dir__spec-label">{spec.label}</span>
                    <span className="doc-dir__spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>

              {card.tags?.length > 0 && (
                <div className="doc-dir__tags">
                  {card.tags.map((tag, index) => (
                    <span
                      key={tag}
                      className={`doc-dir__tag ${
                        index % 2 === 1 ? 'doc-dir__tag--cyan' : ''
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <button
                type="button"
                className="btn-primary doc-dir__btn"
                onClick={() => {
                  if (isPagePaused(card.targetPage)) {
                    navigate('contact', '#consultation-form');
                  } else {
                    navigate(card.targetPage);
                  }
                }}
              >
                {card.ctaLabel || 'View Programme'}
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
