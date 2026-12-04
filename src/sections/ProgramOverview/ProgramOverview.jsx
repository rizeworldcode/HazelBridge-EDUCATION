import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BotIcon,
  BuildingIcon,
  CheckCircleSmallIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import { AI_LEADERS_OVERVIEW } from '../../data/aiLeadersData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './ProgramOverview.css';

const APPLY_ICONS = {
  bot: BotIcon,
  cap: GraduationCapIcon,
  ribbon: RibbonAwardIcon,
  badge: BadgeCheckIcon,
  building: BuildingIcon,
};

/**
 * Reusable overview, highlights, target applicants, and learning outcomes section
 * for executive programme pages.
 */
export default function ProgramOverview({ data = AI_LEADERS_OVERVIEW }) {
  const { navigate } = useRouter();

  return (
    <section className="prog-overview">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="prog-overview__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading prog-overview__title">{data.title}</h2>
          <p className="prog-overview__subtitle">{data.subtitle}</p>
        </div>

        <div className="prog-overview__split">
          <div className="prog-overview__card">
            <div>
              <h3 className="prog-overview__card-title">{data.overviewTitle}</h3>
              <p className="prog-overview__card-text">{data.overviewText}</p>
            </div>

            <div className="prog-overview__tags">
              {data.overviewTags.map((tag) => (
                <div key={tag} className="prog-overview__tag">
                  <span className="prog-overview__tag-icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{tag}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="prog-overview__dark-card">
            <span className="eyebrow prog-overview__dark-eyebrow">
              {data.highlightsEyebrow}
            </span>
            <h3 className="prog-overview__dark-title">{data.highlightsTitle}</h3>
            <ul className="prog-overview__highlights">
              {data.highlightsList.map((item) => (
                <li key={item} className="prog-overview__highlight-item">
                  <span className="prog-overview__highlight-dot" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="prog-overview__subblock">
          <div className="prog-overview__subhead">
            <span className="eyebrow">{data.applyEyebrow}</span>
            <h3 className="section-heading prog-overview__subtitle-sm">
              {data.applyTitle}
            </h3>
          </div>

          <div className="prog-overview__apply-grid">
            {data.applyCards.map((card) => {
              const IconComponent = APPLY_ICONS[card.icon] || BadgeCheckIcon;
              return (
                <article key={card.id} className="prog-overview__apply-card">
                  <div className="prog-overview__apply-icon">
                    <IconComponent />
                  </div>
                  <h4 className="prog-overview__apply-title">{card.title}</h4>
                  <p className="prog-overview__apply-desc">{card.description}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="prog-overview__outcomes">
          <div className="prog-overview__outcomes-main">
            <span className="eyebrow">{data.outcomesEyebrow}</span>
            <h3 className="prog-overview__outcomes-title">{data.outcomesTitle}</h3>
            <div className="prog-overview__outcomes-grid">
              {data.outcomesList.map((item) => (
                <div key={item} className="prog-overview__outcome-item">
                  <span className="prog-overview__outcome-icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            className="btn-primary prog-overview__cta"
            onClick={() => navigate('contact', '#consultation-form')}
          >
            <span>{data.outcomesCta}</span>
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
