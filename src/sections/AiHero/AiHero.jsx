import {
  BriefcaseIcon,
  CalendarIcon,
  RadioTargetIcon,
  TrendUpIcon,
  UserSingleIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { AI_HERO_DATA } from '../../data/agenticAiData';
import './AiHero.css';

const HERO_STAT_ICONS = {
  briefcase: BriefcaseIcon,
  calendar: CalendarIcon,
  radio: RadioTargetIcon,
  user: UserSingleIcon,
  trend: TrendUpIcon,
};

/**
 * Reusable dark programme hero banner with CTAs and key highlight cards.
 */
export default function AiHero({
  data = AI_HERO_DATA,
}) {
  return (
    <section className="ai-hero">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ai-hero__top">
          <span className="ai-hero__badge">{data.badge}</span>
          <h1 className="ai-hero__title">{data.title}</h1>
          <p className="ai-hero__lead">{data.lead}</p>
          <p className="ai-hero__subtitle">{data.subtitle}</p>
        </div>

        <div className="ai-hero__divider">
          <div className="ai-hero__stats">
            {data.highlights.map((item) => {
              const IconComponent = HERO_STAT_ICONS[item.icon] || CalendarIcon;
              return (
                <div key={item.id} className="ai-hero__stat-card">
                  <span className="ai-hero__stat-icon">
                    <IconComponent />
                  </span>
                  <div>
                    <div className="ai-hero__stat-label">{item.label}</div>
                    <div className="ai-hero__stat-value">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <p className="ai-hero__split-note">{data.splitNote}</p>
          <p className="ai-hero__refund">{data.refundNote}</p>
        </div>
      </div>
    </section>
  );
}
