import {
  BarChartIcon,
  BoltIcon,
  BrainIcon,
  ClipboardListIcon,
  LightbulbIcon,
  LinkChainIcon,
  RocketIcon,
} from '../../components/Icons/Icons';
import { AI_CAREER_OUTCOMES } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiCareerOutcomes.css';

const OUTCOME_ICONS = {
  bolt: BoltIcon,
  clipboard: ClipboardListIcon,
  bulb: LightbulbIcon,
  brain: BrainIcon,
  link: LinkChainIcon,
  chart: BarChartIcon,
  rocket: RocketIcon,
};

/**
 * Reusable dark career outcomes section showing target roles, suitability, and growth paths.
 */
export default function AiCareerOutcomes({
  subtitle = 'These are the roles and positions graduates target — all in high-demand, with strong global hiring activity.',
  roles = AI_CAREER_OUTCOMES,
}) {
  return (
    <section className="ai-outcomes">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ai-outcomes__header">
          <span className="eyebrow ai-outcomes__eyebrow">CAREER OUTCOMES</span>
          <h2 className="section-heading ai-outcomes__title">
            Where This Programme Can Take You
          </h2>
          <p className="ai-outcomes__subtitle">{subtitle}</p>
        </div>

        <div className="ai-outcomes__grid">
          {roles.map((role) => {
            const IconComponent = OUTCOME_ICONS[role.icon] || BoltIcon;
            return (
              <article key={role.id} className="ai-outcomes__card">
                <span className="ai-outcomes__icon">
                  <IconComponent />
                </span>
                <h3 className="ai-outcomes__card-title">{role.title}</h3>
                <p className="ai-outcomes__card-desc">{role.description}</p>

                <div className="ai-outcomes__meta">
                  <div>
                    <span className="ai-outcomes__suitability-label">Suitability: </span>
                    <span>{role.suitability}</span>
                  </div>
                  <div>
                    <span className="ai-outcomes__growth-label">Growth: </span>
                    <span>{role.growth}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
