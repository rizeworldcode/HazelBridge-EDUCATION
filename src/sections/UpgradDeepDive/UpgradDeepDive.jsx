import {
  BriefcaseIcon,
  RocketIcon,
  SparklesIcon,
  TrendUpIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradDeepDive.css';

const DIVE_ICONS = {
  trend: TrendUpIcon,
  users: UsersIcon,
  rocket: RocketIcon,
  briefcase: BriefcaseIcon,
  sparkles: SparklesIcon,
};

/**
 * Single-column vertical editorial rationale section with blue left accents.
 */
export default function UpgradDeepDive({ data, surface = true }) {
  return (
    <section
      className={`upgrad-dive ${surface ? '' : 'upgrad-dive--white'}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="upgrad-dive__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-dive__title">{data.title}</h2>
        </div>

        <div className="upgrad-dive__list">
          {data.items.map((item) => {
            const IconComponent = DIVE_ICONS[item.icon] || TrendUpIcon;
            return (
              <article key={item.id} className="upgrad-dive__item">
                <div className="upgrad-dive__heading-row">
                  <span className="upgrad-dive__icon" aria-hidden="true">
                    <IconComponent />
                  </span>
                  <h3 className="upgrad-dive__item-title">{item.title}</h3>
                </div>
                <p className="upgrad-dive__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
