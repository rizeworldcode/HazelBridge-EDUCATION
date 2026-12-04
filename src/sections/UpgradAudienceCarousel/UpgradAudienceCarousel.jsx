import { useState } from 'react';
import {
  BuildingIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GraduationCapIcon,
  LinkedInIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradAudienceCarousel.css';

/**
 * Interactive 3-up horizontal carousel supporting target leader profiles,
 * faculty/mentor cards with expandable bios, and dark enterprise case studies.
 */
export default function UpgradAudienceCarousel({
  data,
  surface = false,
  dark = false,
  cardVariant = 'role',
}) {
  const [startIndex, setStartIndex] = useState(0);
  const [expandedMap, setExpandedMap] = useState({});
  const visibleCount = Math.min(3, data.cards.length);
  const maxStart = Math.max(0, data.cards.length - visibleCount);

  const visibleCards = data.cards.slice(startIndex, startIndex + visibleCount);
  const rangeLabel = `${startIndex + 1}–${startIndex + visibleCards.length} / ${data.cards.length}`;

  const handlePrev = () => {
    setStartIndex((prev) => (prev > 0 ? prev - 1 : maxStart));
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev < maxStart ? prev + 1 : 0));
  };

  const toggleBio = (id) => {
    setExpandedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      className={`upgrad-aud ${
        dark ? 'upgrad-aud--dark' : surface ? 'upgrad-aud--surface' : ''
      }`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="upgrad-aud__header">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="section-heading upgrad-aud__title">{data.title}</h2>
          <p className="upgrad-aud__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`upgrad-aud__grid ${
            cardVariant === 'mentor' || cardVariant === 'case-study'
              ? 'upgrad-aud__grid--mentor'
              : cardVariant === 'photo-top'
                ? 'upgrad-aud__grid--photo'
                : ''
          }`}
        >
          {visibleCards.map((card) => {
            if (cardVariant === 'photo-top') {
              return (
                <article
                  key={card.id}
                  className="upgrad-aud__card upgrad-aud__card--photo"
                >
                  <div className="upgrad-aud__photo-banner">
                    <img
                      src={card.photo}
                      alt={card.title}
                      className="upgrad-aud__photo-img"
                    />
                  </div>
                  <div className="upgrad-aud__photo-body">
                    <h3 className="upgrad-aud__card-title">{card.title}</h3>
                    <p className="upgrad-aud__card-desc">{card.description}</p>
                  </div>
                </article>
              );
            }

            if (cardVariant === 'case-study') {
              return (
                <article
                  key={card.id}
                  className="upgrad-aud__card upgrad-aud__card--case"
                >
                  <div className="upgrad-aud__case-company">
                    <BuildingIcon />
                    <span>{card.company}</span>
                  </div>
                  <h3 className="upgrad-aud__case-title">{card.title}</h3>
                  <p className="upgrad-aud__case-desc">{card.description}</p>
                </article>
              );
            }

            if (cardVariant === 'mentor') {
              const isExpanded = Boolean(expandedMap[card.id]);
              return (
                <article
                  key={card.id}
                  className="upgrad-aud__card upgrad-aud__card--mentor"
                >
                  <div
                    className={`upgrad-aud__mentor-top${
                      card.affiliations?.length
                        ? ' upgrad-aud__mentor-top--with-badges'
                        : ''
                    }`}
                  >
                    <div
                      className={`upgrad-aud__mentor-ring${
                        card.iconAvatar
                          ? ' upgrad-aud__mentor-ring--icon'
                          : card.squarePhoto
                            ? ' upgrad-aud__mentor-ring--square'
                            : ''
                      }`}
                    >
                      {card.iconAvatar ? (
                        <GraduationCapIcon />
                      ) : (
                        <img
                          src={card.photo}
                          alt={card.name}
                          className="upgrad-aud__avatar"
                        />
                      )}
                    </div>
                    {card.affiliations?.length ? (
                      <div className="upgrad-aud__affiliations">
                        {card.affiliations.map((aff) => (
                          <span
                            key={aff.label}
                            className={`upgrad-aud__aff-chip${
                              aff.tone ? ` upgrad-aud__aff-chip--${aff.tone}` : ''
                            }`}
                          >
                            {aff.label}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="upgrad-aud__mentor-body">
                    <div className="upgrad-aud__mentor-head">
                      <h3 className="upgrad-aud__mentor-name">{card.name}</h3>
                      {!card.hideLinkedin && (
                        <span
                          className="upgrad-aud__linkedin"
                          aria-hidden="true"
                        >
                          <LinkedInIcon />
                        </span>
                      )}
                    </div>
                    <div className="upgrad-aud__mentor-role">{card.role}</div>
                    {card.institute && (
                      <div className="upgrad-aud__mentor-inst">
                        {card.institute}
                      </div>
                    )}
                    <p
                      className={`upgrad-aud__card-desc ${
                        isExpanded || card.hideShowMore
                          ? ''
                          : 'upgrad-aud__card-desc--clamp'
                      }`}
                    >
                      {card.bio}
                    </p>
                    {!card.hideShowMore && (
                      <button
                        type="button"
                        className="upgrad-aud__show-more"
                        onClick={() => toggleBio(card.id)}
                      >
                        <span>{isExpanded ? 'Show less' : 'Show more'}</span>
                        <span
                          className={`upgrad-aud__show-icon ${
                            isExpanded ? 'upgrad-aud__show-icon--open' : ''
                          }`}
                        >
                          <ChevronDownIcon />
                        </span>
                      </button>
                    )}
                  </div>
                </article>
              );
            }

            return (
              <article key={card.id} className="upgrad-aud__card">
                <div className="upgrad-aud__avatar-ring">
                  <img
                    src={card.photo}
                    alt={card.title}
                    className="upgrad-aud__avatar"
                  />
                </div>
                <h3 className="upgrad-aud__card-title">{card.title}</h3>
                <p className="upgrad-aud__card-desc">{card.description}</p>
              </article>
            );
          })}
        </div>

        {data.cards.length > visibleCount && (
          <div className="upgrad-aud__controls">
            <div className="upgrad-aud__nav-row">
              <button
                type="button"
                className="upgrad-aud__nav-btn"
                onClick={handlePrev}
                aria-label="Previous role profile"
              >
                <ChevronLeftIcon />
              </button>
              <span className="upgrad-aud__counter">{rangeLabel}</span>
              <button
                type="button"
                className="upgrad-aud__nav-btn"
                onClick={handleNext}
                aria-label="Next role profile"
              >
                <ChevronRightIcon />
              </button>
            </div>

            <div className="upgrad-aud__dots" aria-hidden="true">
              {data.cards.map((card, idx) => {
                const isActive =
                  idx >= startIndex && idx < startIndex + visibleCount;
                return (
                  <span
                    key={card.id}
                    className={`upgrad-aud__dot ${
                      isActive ? 'upgrad-aud__dot--active' : ''
                    }`}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
