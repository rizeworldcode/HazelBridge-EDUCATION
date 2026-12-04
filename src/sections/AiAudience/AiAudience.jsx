import { useState } from 'react';
import {
  BarChartIcon,
  BuildingIcon,
  CpuChipIcon,
  GraduationCapIcon,
  SettingsGearIcon,
  ShieldIcon,
  TrendUpIcon,
  UserSingleIcon,
  UsersIcon,
} from '../../components/Icons/Icons';
import { AI_AUDIENCE_TABS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiAudience.css';

const AUDIENCE_ICONS = {
  building: BuildingIcon,
  cap: GraduationCapIcon,
  chart: BarChartIcon,
  gear: SettingsGearIcon,
  shield: ShieldIcon,
  user: UserSingleIcon,
  users: UsersIcon,
  trend: TrendUpIcon,
  cpu: CpuChipIcon,
};

/**
 * Reusable interactive tabbed target audience / professional profiles showcase.
 */
export default function AiAudience({
  eyebrow = 'IS THIS FOR YOU?',
  title = 'Who This Programme Is Designed For',
  subtitle = 'Built for professionals who want to apply AI in their work — no engineering background required.',
  tabs = AI_AUDIENCE_TABS,
  surface = true,
  columns = 3,
  centered = false,
}) {
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const currentTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0];

  const gridVariant =
    columns === 2
      ? 'ai-audience__grid--two'
      : columns === 4
        ? 'ai-audience__grid--four'
        : '';

  return (
    <section className={`ai-audience ${surface ? '' : 'ai-audience--white'}`}>
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="ai-audience__header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading ai-audience__title">{title}</h2>
          <p className="ai-audience__subtitle">{subtitle}</p>
        </div>

        <div className="ai-audience__tabs" role="tablist" aria-label="Target learner roles">
          {tabs.map((tab) => {
            const isActive = tab.id === currentTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`ai-audience__tab ${isActive ? 'ai-audience__tab--active' : ''}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div
          className={`ai-audience__grid ${gridVariant}`}
          role="tabpanel"
        >
          {currentTab.cards.map((card) => {
            const IconComponent = AUDIENCE_ICONS[card.icon] || UsersIcon;
            return (
              <article
                key={card.id}
                className={`ai-audience__card ${centered ? 'ai-audience__card--centered' : ''}`}
              >
                <span className="ai-audience__icon">
                  <IconComponent />
                </span>
                <h3 className="ai-audience__card-title">{card.title}</h3>
                <p className="ai-audience__card-desc">{card.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
