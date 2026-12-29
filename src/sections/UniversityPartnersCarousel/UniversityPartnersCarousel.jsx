import { useState } from 'react';
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  GlobeIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
  ShieldIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { filterActiveItems } from '../../data/pausedPages';
import { getUniversityLogo } from '../../data/universityLogos';
import './UniversityPartnersCarousel.css';

function renderSealIcon(iconType) {
  if (iconType === 'shield') return <ShieldIcon />;
  if (iconType === 'globe') return <GlobeIcon />;
  if (iconType === 'cap') return <GraduationCapIcon />;
  return <RibbonAwardIcon />;
}

function UniversityLogoMark({ card }) {
  const { logo } = card;
  const realLogo = getUniversityLogo(card.id, card.name);

  if (realLogo) {
    return (
      <div className="uni-partners__real-wrap">
        <UniversityLogoImg candidates={[card.id, card.name]} size="lg" />
        {card.id === 'iiitb-iimu' && (
          <span className="uni-partners__dual-tag">× IIM Udaipur</span>
        )}
      </div>
    );
  }

  if (logo.variant === 'solid-bar') {
    return (
      <div
        className="uni-partners__logo-solid"
        style={{
          backgroundColor: logo.bg || '#0a1e5e',
          color: logo.fg || '#ffffff',
        }}
      >
        <span className="uni-partners__logo-solid-abbr">{logo.abbr}</span>
        {logo.lines && (
          <span className="uni-partners__logo-solid-lines">{logo.lines}</span>
        )}
      </div>
    );
  }

  if (logo.variant === 'circle-letter') {
    return (
      <div
        className="uni-partners__logo-circle"
        style={{
          backgroundColor: logo.bg || '#040814',
          color: logo.fg || '#ffffff',
        }}
      >
        {logo.abbr}
      </div>
    );
  }

  if (logo.variant === 'wordmark-tile') {
    return (
      <div className="uni-partners__logo-tile">
        <span
          className="uni-partners__logo-wordmark"
          style={{ color: logo.accent || '#2563eb' }}
        >
          {logo.abbr}
        </span>
      </div>
    );
  }

  if (logo.variant === 'dark-crest') {
    return (
      <div className="uni-partners__logo-inline uni-partners__logo-inline--dark">
        <span
          className="uni-partners__seal-circle"
          style={{
            backgroundColor: logo.sealBg || '#1e3a8a',
            borderColor: logo.sealBorder || '#eab308',
            color: logo.sealColor || '#fde047',
          }}
        >
          {renderSealIcon(logo.icon)}
        </span>
        <div className="uni-partners__logo-text">
          <span className="uni-partners__logo-name uni-partners__logo-name--white">
            {logo.abbr}
          </span>
          {logo.lines && (
            <span className="uni-partners__logo-sub uni-partners__logo-sub--gold">
              {logo.lines}
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="uni-partners__logo-box">
      <span
        className="uni-partners__seal-circle"
        style={{
          backgroundColor: logo.sealBg || '#f1f5f9',
          borderColor: logo.sealBorder || '#cbd5e1',
          color: logo.accent || '#1e3a8a',
        }}
      >
        {renderSealIcon(logo.icon)}
      </span>
      <div className="uni-partners__logo-text">
        <span
          className="uni-partners__logo-name"
          style={{ color: logo.textColor || '#0f172a' }}
        >
          {logo.abbr}
        </span>
        {logo.lines && (
          <span className="uni-partners__logo-sub">{logo.lines}</span>
        )}
      </div>
    </div>
  );
}

/**
 * Interactive 3-up university partner carousel featuring institutional logo bands,
 * country badges, accredited pathway tags, and direct university page navigation.
 */
export default function UniversityPartnersCarousel({ data, surface = false }) {
  const { navigate } = useRouter();
  const [startIndex, setStartIndex] = useState(0);
  const pageSize = 3;
  const activeCards = filterActiveItems(data.cards);
  const total = activeCards.length;
  const visibleCards = activeCards.slice(startIndex, startIndex + pageSize);
  const endNum = startIndex + visibleCards.length;
  const rangeLabel = `${startIndex + 1}–${endNum} / ${total}`;

  const lastPageStart =
    total <= pageSize ? 0 : Math.floor((total - 1) / pageSize) * pageSize;

  const handlePrev = () => {
    setStartIndex((prev) => (prev - pageSize >= 0 ? prev - pageSize : lastPageStart));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + pageSize < total ? prev + pageSize : 0));
  };

  return (
    <section
      id="university-network"
      className={`uni-partners ${surface ? 'uni-partners--surface' : ''}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="uni-partners__header">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="section-heading uni-partners__title">{data.title}</h2>
          <p className="uni-partners__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`uni-partners__grid ${
            visibleCards.length <= 2 ? 'uni-partners__grid--two' : ''
          }`.trim()}
        >
          {visibleCards.map((card) => (
            <article
              key={card.id}
              className={`uni-partners__card ${
                card.featured ? 'uni-partners__card--featured' : ''
              }`}
            >
              <div
                className={`uni-partners__banner ${
                  card.bannerTheme === 'navy' ? 'uni-partners__banner--navy' : ''
                }`}
              >
                <UniversityLogoMark card={card} />
              </div>

              <div className="uni-partners__body">
                <div className="uni-partners__top-row">
                  <h3 className="uni-partners__name">{card.name}</h3>
                  <span className="uni-partners__country">{card.country}</span>
                </div>

                <p className="uni-partners__desc">{card.description}</p>

                <div className="uni-partners__footer">
                  <div className="uni-partners__tags">
                    {card.programs.map((program) => (
                      <span key={program} className="uni-partners__tag">
                        {program}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    className="uni-partners__btn"
                    onClick={() => navigate(card.targetPage)}
                  >
                    {card.ctaLabel || 'View University'}
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {total > pageSize && (
          <div className="uni-partners__controls">
            <div className="uni-partners__nav-row">
              <button
                type="button"
                className="uni-partners__nav-btn"
                onClick={handlePrev}
                aria-label="Previous partner universities"
              >
                <ChevronLeftIcon />
              </button>
              <span className="uni-partners__counter">{rangeLabel}</span>
              <button
                type="button"
                className="uni-partners__nav-btn"
                onClick={handleNext}
                aria-label="Next partner universities"
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="uni-partners__dots" aria-hidden="true">
              {activeCards.map((card, idx) => {
                const isActive = idx >= startIndex && idx < endNum;
                return (
                  <button
                    key={card.id}
                    type="button"
                    tabIndex={-1}
                    onClick={() => setStartIndex(Math.floor(idx / pageSize) * pageSize)}
                    className={`uni-partners__dot ${
                      isActive ? 'uni-partners__dot--active' : ''
                    }`}
                  />
                );
              })}
            </div>

            {data.footnote && (
              <p className="uni-partners__footnote">{data.footnote}</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
