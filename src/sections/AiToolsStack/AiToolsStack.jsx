import { useState } from 'react';
import { AI_TOOLS_TABS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiToolsStack.css';

/**
 * Reusable interactive tabbed showcase of tools, curriculum modules, labs, and projects.
 */
export default function AiToolsStack({
  eyebrow = 'WHAT YOU WILL BUILD & MASTER',
  title = 'Tools, Labs, and Real Projects',
  subtitle = 'Every programme element is practical. You graduate with applied experience across the full AI stack and three deployed projects.',
  tabs = AI_TOOLS_TABS,
}) {
  const [activeTabId, setActiveTabId] = useState(tabs[0].id);
  const currentTab = tabs.find((tab) => tab.id === activeTabId) || tabs[0];
  const showTabs = tabs.length > 1;
  const colCount = currentTab.columns?.length || 5;

  return (
    <section className="ai-tools">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ai-tools__header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading ai-tools__title">{title}</h2>
          <p className="ai-tools__subtitle">{subtitle}</p>
        </div>

        {showTabs && (
          <div className="ai-tools__tabs" role="tablist" aria-label="Curriculum practical tracks">
            {tabs.map((tab) => {
              const isActive = tab.id === currentTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`ai-tools__tab ${isActive ? 'ai-tools__tab--active' : ''}`}
                  onClick={() => setActiveTabId(tab.id)}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        {currentTab.columns ? (
          <div
            className={`ai-tools__stack-grid ${
              colCount === 2
                ? 'ai-tools__stack-grid--two'
                : colCount === 4
                  ? 'ai-tools__stack-grid--four'
                  : ''
            }`}
            role="tabpanel"
          >
            {currentTab.columns.map((col) => (
              <div
                key={col.id}
                className={`ai-tools__col-card ai-tools__col-card--${col.accent}`}
              >
                <h3 className={`ai-tools__col-heading ai-tools__col-heading--${col.accent}`}>
                  {col.heading}
                </h3>
                <div className="ai-tools__items">
                  {col.items.map((item) => (
                    <div key={item} className="ai-tools__pill">
                      <span className={`ai-tools__dot ai-tools__dot--${col.accent}`} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="ai-tools__detail-grid" role="tabpanel">
            {currentTab.cards.map((card) => (
              <article key={card.id} className="ai-tools__detail-card">
                <span className="ai-tools__detail-tag">{card.tag}</span>
                <h3 className="ai-tools__detail-title">{card.title}</h3>
                <p className="ai-tools__detail-desc">{card.description}</p>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
