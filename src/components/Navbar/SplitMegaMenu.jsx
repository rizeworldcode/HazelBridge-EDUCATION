import { useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { filterActiveItems } from '../../data/pausedPages';
import { ChevronRightIcon, SparklesIcon } from '../Icons/Icons';
import './SplitMegaMenu.css';

/**
 * Two-column split mega-menu with dark header banner, interactive category tabs,
 * and a scrollable programme list with optional badges.
 */
export default function SplitMegaMenu({ menu, onSelect }) {
  const { navigate } = useRouter();
  const visibleCategories = menu.categories
    .map((cat) => ({ ...cat, items: filterActiveItems(cat.items) }))
    .filter((cat) => cat.items.length > 0);
  const [activeId, setActiveId] = useState(visibleCategories[0]?.id);
  const activeCategory =
    visibleCategories.find((cat) => cat.id === activeId) || visibleCategories[0];

  const handleItemClick = (event, item) => {
    event.preventDefault();
    if (item.page) {
      navigate(item.page);
    } else {
      navigate('home', item.href);
    }
    onSelect();
  };

  return (
    <div className="split-menu" role="region" aria-label={menu.eyebrow}>
      <div className="split-menu__banner">
        <div className="split-menu__eyebrow">
          <SparklesIcon />
          <span>{menu.eyebrow}</span>
        </div>
        <p className="split-menu__banner-desc">{menu.description}</p>
      </div>

      <div className="split-menu__body">
        <div className="split-menu__sidebar" role="tablist" aria-orientation="vertical">
          {visibleCategories.map((category) => {
            const isActive = category.id === activeCategory.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`split-menu__tab ${isActive ? 'split-menu__tab--active' : ''}`}
                onMouseEnter={() => setActiveId(category.id)}
                onClick={() => setActiveId(category.id)}
              >
                <span>{category.label}</span>
                <span className="split-menu__tab-chevron">
                  <ChevronRightIcon />
                </span>
              </button>
            );
          })}
        </div>

        <div className="split-menu__panel" role="tabpanel">
          {(activeCategory?.items || []).map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="split-menu__item"
              onClick={(event) => handleItemClick(event, item)}
            >
              <div className="split-menu__item-head">
                <span className="split-menu__item-title">{item.title}</span>
                {item.badge && (
                  <span className={`split-menu__badge split-menu__badge--${item.badgeTone}`}>
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="split-menu__item-desc">{item.description}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
