import { MapPinIcon, RibbonAwardIcon, ShieldIcon } from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { filterActiveItems } from '../../data/pausedPages';
import { getUniversityLogo } from '../../data/universityLogos';
import './HonoraryInstitutions.css';

function InstitutionLogoBadge({ item }) {
  if (getUniversityLogo(item.id, item.name)) {
    return <UniversityLogoImg candidates={[item.id, item.name]} size="md" />;
  }

  if (item.logoStyle === 'solid-navy') {
    return (
      <div className="hon-inst__logo hon-inst__logo--navy">
        <span className="hon-inst__logo-abbr">{item.logoAbbr}</span>
        <span className="hon-inst__logo-lines">{item.logoLines}</span>
      </div>
    );
  }

  if (item.logoStyle === 'crimson-shield') {
    return (
      <div className="hon-inst__logo hon-inst__logo--crest">
        <span className="hon-inst__shield hon-inst__shield--crimson">
          <ShieldIcon />
        </span>
        <div>
          <div className="hon-inst__crest-title">{item.logoAbbr}</div>
          <div className="hon-inst__crest-sub">{item.logoLines}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="hon-inst__logo hon-inst__logo--crest">
      <span className="hon-inst__shield hon-inst__shield--green">
        <RibbonAwardIcon />
      </span>
      <div>
        <div className="hon-inst__crest-title hon-inst__crest-title--green">
          {item.logoAbbr}
        </div>
        <div className="hon-inst__crest-sub">{item.logoLines}</div>
      </div>
    </div>
  );
}

/**
 * Three-column Partner Institutions showcase for Honorary Recognition pathways
 * featuring institutional logos, location, recognition categories, standing, and CTA.
 */
export default function HonoraryInstitutions({
  data,
  sectionId = 'honorary-institutions',
  surface = false,
}) {
  const { navigate } = useRouter();
  const visibleCards = filterActiveItems(data.cards);

  return (
    <section
      id={sectionId}
      className={`hon-inst ${surface ? 'hon-inst--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="hon-inst__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading hon-inst__title">{data.title}</h2>
          <p className="hon-inst__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`hon-inst__grid ${
            visibleCards.length <= 2 ? 'hon-inst__grid--two' : ''
          }`.trim()}
        >
          {visibleCards.map((item) => (
            <article key={item.id} className="hon-inst__card">
              <div className="hon-inst__logo-wrap">
                <InstitutionLogoBadge item={item} />
              </div>

              <div className="hon-inst__loc">
                <MapPinIcon />
                <span>{item.location}</span>
              </div>

              <h3 className="hon-inst__card-title">{item.name}</h3>
              <p className="hon-inst__card-desc">{item.description}</p>

              <div className="hon-inst__meta-block">
                <div className="hon-inst__meta-label">
                  {data.categoriesLabel || 'RECOGNITION CATEGORIES'}
                </div>
                <p className="hon-inst__meta-val">{item.categories}</p>
              </div>

              <div className="hon-inst__meta-block">
                <div className="hon-inst__meta-label">
                  {data.standingLabel || 'INSTITUTIONAL STANDING'}
                </div>
                <p className="hon-inst__meta-val">{item.standing}</p>
              </div>

              <button
                type="button"
                className="btn-primary hon-inst__btn"
                onClick={() => navigate(item.targetPage)}
              >
                {item.ctaLabel || 'View Institution'}
              </button>
            </article>
          ))}
        </div>

        {data.closingText && (
          <div className="hon-inst__closing">
            <p className="hon-inst__closing-text">{data.closingText}</p>
            {data.closingButtonLabel && (
              <button
                type="button"
                className="btn-primary hon-inst__closing-btn"
                onClick={() => navigate('contact', '#consultation-form')}
              >
                {data.closingButtonLabel}
              </button>
            )}
          </div>
        )}

        {data.footnotePrefix && (
          <p className="hon-inst__footnote">
            {data.footnotePrefix}{' '}
            <button
              type="button"
              className="hon-inst__footnote-link"
              onClick={() => navigate('contact', '#consultation-form')}
            >
              {data.footnoteLinkLabel}
            </button>{' '}
            {data.footnoteSuffix}
          </p>
        )}
      </div>
    </section>
  );
}
