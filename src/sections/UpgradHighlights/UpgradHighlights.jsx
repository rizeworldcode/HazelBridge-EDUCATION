import {
  BookOpenIcon,
  BuildingIcon,
  CheckCircleSmallIcon,
  ClipboardListIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
  RocketIcon,
  ShieldIcon,
  SparklesIcon,
  TrophyIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradHighlights.css';

const HIGHLIGHT_ICONS = {
  live: SparklesIcon,
  cap: GraduationCapIcon,
  campus: BuildingIcon,
  trophy: TrophyIcon,
  modules: ClipboardListIcon,
  users: UsersIcon,
  check: CheckCircleSmallIcon,
  shield: ShieldIcon,
  rocket: RocketIcon,
  book: BookOpenIcon,
  ribbon: RibbonAwardIcon,
};

/**
 * Three-column horizontal Key Highlights strip with circular pastel-blue badges.
 */
export default function UpgradHighlights({ data, surface = true }) {
  return (
    <section
      className={`upgrad-hl ${surface ? '' : 'upgrad-hl--white'}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="upgrad-hl__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-hl__title">{data.title}</h2>
          <p className="upgrad-hl__subtitle">{data.subtitle}</p>
        </div>

        <div className="upgrad-hl__grid">
          {data.cards.map((card) => {
            const IconComponent = HIGHLIGHT_ICONS[card.icon] || SparklesIcon;
            return (
              <div key={card.id} className="upgrad-hl__card">
                <span className="upgrad-hl__icon" aria-hidden="true">
                  <IconComponent />
                </span>
                <p className="upgrad-hl__text">{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
