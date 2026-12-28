import {
  BarChartIcon,
  BoltIcon,
  BookOpenIcon,
  BuildingIcon,
  CheckCircleSmallIcon,
  FileTextIcon,
  GlobeIcon,
  GraduationCapIcon,
  LightbulbIcon,
  RibbonAwardIcon,
  RocketIcon,
  ShieldIcon,
  SparklesIcon,
  TargetConcentricIcon,
  TrendUpIcon,
  TrophyIcon,
  UserSingleIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAdvantages.css';

const ADVANTAGE_ICONS = {
  bolt: BoltIcon,
  globe: GlobeIcon,
  users: UsersIcon,
  book: BookOpenIcon,
  target: TargetConcentricIcon,
  chart: BarChartIcon,
  check: CheckCircleSmallIcon,
  cap: GraduationCapIcon,
  ribbon: RibbonAwardIcon,
  shield: ShieldIcon,
  sparkles: SparklesIcon,
  file: FileTextIcon,
  rocket: RocketIcon,
  building: BuildingIcon,
  user: UserSingleIcon,
  lightbulb: LightbulbIcon,
  trend: TrendUpIcon,
  trophy: TrophyIcon,
};

/**
 * Reusable advantage/criteria cards section supporting 2–5 column grids,
 * light/white/dark backgrounds, gold icon variants, and optional quote block.
 */
export default function DoctoralAdvantages({
  data,
  columns = 3,
  surface = true,
  dark = false,
  cardLayout = 'vertical',
  iconTheme = 'blue',
  cardAlign = 'left',
  cardSurface = 'white',
  headerAlign = 'left',
}) {
  const gridClass =
    columns === 2
      ? 'doc-adv__grid--two'
      : columns === 4
        ? 'doc-adv__grid--four'
        : columns === 5
          ? 'doc-adv__grid--five'
          : '';

  const cardSurfaceClass =
    !dark && cardSurface === 'tint' ? 'doc-adv__card--tint' : '';

  return (
    <section
      className={`doc-adv ${
        dark ? 'doc-adv--dark' : surface ? '' : 'doc-adv--white'
      } ${cardAlign === 'center' ? 'doc-adv--center' : ''}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div
          className={`doc-adv__header ${
            headerAlign === 'center' ? 'doc-adv__header--center' : ''
          }`}
        >
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-adv__title">{data.title}</h2>
          <p className="doc-adv__subtitle">{data.subtitle}</p>
        </div>

        <div className={`doc-adv__grid ${gridClass}`}>
          {data.cards.map((card) => {
            const IconComponent = ADVANTAGE_ICONS[card.icon] || BoltIcon;
            if (cardLayout === 'horizontal-dark-gold') {
              return (
                <article
                  key={card.id}
                  className="doc-adv__card doc-adv__card--horizontal"
                >
                  <span className="doc-adv__icon doc-adv__icon--dark-gold">
                    <IconComponent />
                  </span>
                  <div>
                    <h3 className="doc-adv__card-title">{card.title}</h3>
                    <p className="doc-adv__card-desc">{card.description}</p>
                  </div>
                </article>
              );
            }

            const iconThemeClass =
              iconTheme === 'soft-gold'
                ? 'doc-adv__icon--soft-gold'
                : iconTheme === 'dark-gold'
                  ? 'doc-adv__icon--dark-gold doc-adv__icon--dark-gold-vert'
                  : iconTheme === 'gold'
                    ? 'doc-adv__icon--gold'
                    : '';

            return (
              <article
                key={card.id}
                className={`doc-adv__card ${cardSurfaceClass}`}
              >
                <span className={`doc-adv__icon ${iconThemeClass}`}>
                  <IconComponent />
                </span>
                <h3 className="doc-adv__card-title">{card.title}</h3>
                {card.kicker && (
                  <div className="doc-adv__card-kicker">{card.kicker}</div>
                )}
                <p className="doc-adv__card-desc">{card.description}</p>
              </article>
            );
          })}
        </div>

        {data.quote && (
          <blockquote className="doc-adv__quote">{data.quote}</blockquote>
        )}

        {data.closingNote && (
          <p className="doc-adv__closing">{data.closingNote}</p>
        )}

        {data.statsRow?.length > 0 && (
          <div className="doc-adv__stats-row">
            {data.statsRow.map((stat) => (
              <div key={stat.label} className="doc-adv__stat-item">
                <div className="doc-adv__stat-value">{stat.value}</div>
                <div className="doc-adv__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        )}

        {data.badges && (
          <div
            className={`doc-adv__badges ${
              data.badges.length % 4 === 0 ? 'doc-adv__badges--four' : ''
            }`}
          >
            {data.badges.map((badge) => (
              <div key={badge.title} className="doc-adv__badge-card">
                <div className="doc-adv__badge-title">{badge.title}</div>
                <p className="doc-adv__badge-desc">{badge.description}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
