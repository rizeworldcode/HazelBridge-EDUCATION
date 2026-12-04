import {
  BoltIcon,
  BuildingIcon,
  CpuChipIcon,
  GlobeIcon,
  RibbonAwardIcon,
  ShieldIcon,
  TrendUpIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import { AI_OPPORTUNITY_CARDS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiOpportunity.css';

const OPPORTUNITY_ICONS = {
  trend: TrendUpIcon,
  cpu: CpuChipIcon,
  users: UsersIcon,
  bolt: BoltIcon,
  shield: ShieldIcon,
  globe: GlobeIcon,
  ribbon: RibbonAwardIcon,
  building: BuildingIcon,
};

/**
 * Reusable four-card market opportunity grid with colored accent borders.
 */
export default function AiOpportunity({
  eyebrow = 'THE AI OPPORTUNITY',
  title = 'The AI Opportunity Has Never Been Larger',
  subtitle = 'Organisations across every sector are competing for professionals who can apply AI to real business operations.',
  cards = AI_OPPORTUNITY_CARDS,
  quote = '',
  surface = false,
}) {
  return (
    <section
      className={`ai-opportunity ${surface ? 'ai-opportunity--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="ai-opportunity__header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading ai-opportunity__title">{title}</h2>
          <p className="ai-opportunity__subtitle">{subtitle}</p>
        </div>

        <div className="ai-opportunity__grid">
          {cards.map((card) => {
            const IconComponent = OPPORTUNITY_ICONS[card.icon] || TrendUpIcon;
            return (
              <article
                key={card.id}
                className={`ai-opportunity__card ai-opportunity__card--${card.accent}`}
              >
                <span className={`ai-opportunity__icon ai-opportunity__icon--${card.accent}`}>
                  <IconComponent />
                </span>
                <div className="ai-opportunity__stat">{card.stat}</div>
                <div className="ai-opportunity__label">{card.label}</div>
                <p className="ai-opportunity__desc">{card.description}</p>
              </article>
            );
          })}
        </div>

        {quote && (
          <blockquote className="ai-opportunity__quote">{quote}</blockquote>
        )}
      </div>
    </section>
  );
}
