import { useState } from 'react';
import {
  ArrowRightIcon,
  BotIcon,
  BriefcaseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { filterActiveItems } from '../../data/pausedPages';
import { GOAL_PATHWAYS } from '../../data/pathData';
import './FindYourPath.css';

const PATH_ICONS = {
  bot: BotIcon,
  briefcase: BriefcaseIcon,
  cap: GraduationCapIcon,
  ribbon: RibbonAwardIcon,
};

const VISIBLE_COUNT = 3;

/**
 * Goal-matching carousel displaying 3 cards at a time out of 4 pathways
 * with previous/next pagination controls.
 */
export default function FindYourPath() {
  const { navigate } = useRouter();
  const [startIndex, setStartIndex] = useState(0);
  const activePathways = filterActiveItems(GOAL_PATHWAYS);
  const maxStart = Math.max(0, activePathways.length - VISIBLE_COUNT);
  const visibleCards = activePathways.slice(startIndex, startIndex + VISIBLE_COUNT);

  const rangeStart = startIndex + 1;
  const rangeEnd = startIndex + visibleCards.length;

  return (
    <section className="find-path">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="find-path__header">
          <span className="eyebrow">FIND YOUR PATH</span>
          <h2 className="section-heading find-path__title">
            Choose The Path That Matches Your Goals
          </h2>
          <p className="find-path__subtitle">
            Every professional journey is different. Select the pathway that aligns with where you
            are and where you are going.
          </p>
        </div>

        <div className="find-path__grid">
          {visibleCards.map((card) => {
            const IconComponent = PATH_ICONS[card.icon] || BriefcaseIcon;
            return (
              <article
                key={card.id}
                className={`find-path__card find-path__card--${card.theme}`}
              >
                <div className={`find-path__icon find-path__icon--${card.theme}`}>
                  <IconComponent />
                </div>

                <h3 className="find-path__card-title">{card.title}</h3>
                <p className="find-path__card-desc">{card.description}</p>

                <div className="find-path__leads">
                  <span className="find-path__leads-label">Where this leads</span>
                  <p className="find-path__leads-value">{card.leadsTo}</p>
                </div>

                <a
                  href={card.href}
                  className={`find-path__link find-path__link--${card.theme}`}
                  onClick={(event) => {
                    if (card.page) {
                      event.preventDefault();
                      navigate(card.page);
                    }
                  }}
                >
                  <span>{card.cta}</span>
                  <ArrowRightIcon />
                </a>
              </article>
            );
          })}
        </div>

        <div className="find-path__controls">
          <button
            type="button"
            className="find-path__nav-btn"
            onClick={() => setStartIndex((prev) => Math.max(0, prev - 1))}
            disabled={startIndex === 0}
            aria-label="Previous pathways"
          >
            <ChevronLeftIcon />
          </button>
          <span className="find-path__counter">
            {rangeStart}–{rangeEnd} / {activePathways.length}
          </span>
          <button
            type="button"
            className="find-path__nav-btn"
            onClick={() => setStartIndex((prev) => Math.min(maxStart, prev + 1))}
            disabled={startIndex >= maxStart}
            aria-label="Next pathways"
          >
            <ChevronRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
