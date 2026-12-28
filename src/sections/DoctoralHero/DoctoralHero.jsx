import { useState } from 'react';
import { MapPinIcon, RibbonAwardIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { getUniversityLogo } from '../../data/universityLogos';
import './DoctoralHero.css';

/**
 * Reusable Doctoral Programme hero supporting either a full-bleed banner layout
 * or a two-column split hero with floating white metadata card.
 */
export default function DoctoralHero({
  data,
  specialisations,
  activeSpecId,
  onSelectSpec,
  layout = 'banner',
  showActions = false,
  onPrimaryClick = null,
  onSecondaryClick = null,
  onThirdClick = null,
}) {
  const [bannerError, setBannerError] = useState(false);

  const metaClass =
    data.meta.length === 4 || data.meta.length === 8
      ? 'doc-hero__meta-grid--four'
      : data.meta.length === 6
        ? 'doc-hero__meta-grid--six'
        : '';

  const contentBlock = (
    <div className="doc-hero__content">
      <div className="doc-hero__badges">
        <div className="doc-hero__uni">
          {getUniversityLogo(data.universityName, data.universityShort) ? (
            <UniversityLogoImg
              candidates={[data.universityName, data.universityShort]}
              size="sm"
            />
          ) : (
            <span
              className="doc-hero__crest"
              style={{ backgroundColor: data.universityAccent }}
            >
              {data.universityShort}
            </span>
          )}
          <span>{data.universityName}</span>
        </div>

        {data.locationBadge ? (
          <span className="doc-hero__loc-pill">{data.locationBadge}</span>
        ) : (
          <span className="doc-hero__loc-icon" aria-hidden="true">
            <MapPinIcon />
          </span>
        )}

        {data.programmeBadge && (
          <span className="doc-hero__prog-pill">
            <RibbonAwardIcon />
            <span>{data.programmeBadge}</span>
          </span>
        )}
      </div>

      <span className="eyebrow">{data.eyebrow}</span>
      <h1 className="section-heading doc-hero__title">{data.title}</h1>
      <p className="doc-hero__subtitle">{data.subtitle}</p>

      {showActions && (data.primaryLabel || data.secondaryLabel || data.thirdLabel) && (
        <div className="doc-hero__actions">
          {data.primaryLabel && (
            <button
              type="button"
              className="btn-primary doc-hero__btn-primary"
              onClick={onPrimaryClick}
            >
              {data.primaryLabel}
            </button>
          )}
          {data.secondaryLabel && (
            <button
              type="button"
              className="doc-hero__btn-secondary"
              onClick={onSecondaryClick}
            >
              {data.secondaryLabel}
            </button>
          )}
          {data.thirdLabel && (
            <button
              type="button"
              className="doc-hero__btn-secondary"
              onClick={onThirdClick}
            >
              {data.thirdLabel}
            </button>
          )}
        </div>
      )}

      {specialisations?.length > 0 && (
        <div className="doc-hero__spec-wrap">
          <span className="doc-hero__spec-label">
            {data.specialisationLabel || 'Choose your specialisation'}
          </span>
          <div
            className="doc-hero__spec-pills"
            role="tablist"
            aria-label="Specialisations"
          >
            {specialisations.map((spec) => {
              const isActive = spec.id === activeSpecId;
              return (
                <button
                  key={spec.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`doc-hero__spec-pill ${
                    isActive ? 'doc-hero__spec-pill--active' : ''
                  }`}
                  onClick={() => onSelectSpec?.(spec.id)}
                >
                  {spec.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  if (layout === 'split') {
    return (
      <section
        className={`doc-hero doc-hero--split ${
          data.theme === 'gold' ? 'doc-hero--gold' : ''
        }`}
      >
        <CoralRibbonDecor variant="top-right" />
        <div className="container doc-hero__split-grid">
          {contentBlock}

          <div className="doc-hero__split-media">
            {!bannerError && data.bannerImage && (
              <img
                src={data.bannerImage}
                alt={data.bannerAlt}
                className="doc-hero__split-img"
                onError={() => setBannerError(true)}
              />
            )}
          </div>
        </div>

        <div className="container doc-hero__meta-card-wrap">
          <div className={`doc-hero__meta-grid doc-hero__meta-card ${metaClass}`}>
            {data.meta.map((item) => (
              <div key={item.label}>
                <div className="doc-hero__meta-label">{item.label}</div>
                <div className="doc-hero__meta-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`doc-hero ${data.theme === 'gold' ? 'doc-hero--gold' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container doc-hero__top">
        {contentBlock}

        {data.metaPosition === 'above-banner' && (
          <div className={`doc-hero__meta-grid doc-hero__meta-card doc-hero__meta-card--top ${metaClass}`}>
            {data.meta.map((item) => (
              <div key={item.label}>
                <div className="doc-hero__meta-label">{item.label}</div>
                <div className="doc-hero__meta-value">{item.value}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="doc-hero__banner-wrap">
        {!bannerError && data.bannerImage && (
          <img
            src={data.bannerImage}
            alt={data.bannerAlt}
            className="doc-hero__banner-img"
            onError={() => setBannerError(true)}
          />
        )}
        <div className="doc-hero__banner-fade" />
      </div>

      {data.metaPosition !== 'above-banner' && (
        <div className="doc-hero__meta">
          <div className={`container doc-hero__meta-grid ${metaClass}`}>
            {data.meta.map((item) => (
              <div key={item.label}>
                <div className="doc-hero__meta-label">{item.label}</div>
                <div className="doc-hero__meta-value">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
