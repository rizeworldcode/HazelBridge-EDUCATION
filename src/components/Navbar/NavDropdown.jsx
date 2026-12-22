import { useRouter } from '../../context/useRouter';
import { filterActiveItems } from '../../data/pausedPages';
import { SparklesIcon } from '../Icons/Icons';
import './NavDropdown.css';

/**
 * Dropdown panel supporting both rich mega-header menus (e.g. Programs)
 * and compact link lists.
 */
export default function NavDropdown({ featuredHeader, items, onSelect }) {
  const { page, navigate } = useRouter();
  const isRich = Boolean(featuredHeader);
  const visibleItems = filterActiveItems(items);

  const handleItemClick = (event, subItem) => {
    event.preventDefault();
    if (subItem.page) {
      navigate(subItem.page, subItem.hash || '');
    } else {
      navigate('home', subItem.href);
    }
    onSelect();
  };

  return (
    <div className={`nav-dropdown ${isRich ? 'nav-dropdown--rich' : ''}`}>
      {featuredHeader && (
        <div className="nav-dropdown__banner">
          <div className="nav-dropdown__eyebrow">
            <SparklesIcon />
            <span>{featuredHeader.eyebrow}</span>
          </div>
          <p className="nav-dropdown__banner-desc">{featuredHeader.description}</p>
        </div>
      )}

      <div className="nav-dropdown__list">
        {visibleItems.map((subItem) => {
          const isUniqueTarget =
            visibleItems.filter((entry) => entry.page === subItem.page).length === 1;
          const isCurrent = Boolean(
            isUniqueTarget && subItem.page && subItem.page === page,
          );
          return (
            <a
              key={subItem.label}
              href={subItem.href}
              className={`nav-dropdown__item ${
                isCurrent ? 'nav-dropdown__item--current' : ''
              }`}
              onClick={(event) => handleItemClick(event, subItem)}
            >
              <span className="nav-dropdown__item-title">{subItem.label}</span>
              {subItem.description && (
                <span className="nav-dropdown__item-desc">{subItem.description}</span>
              )}
            </a>
          );
        })}
      </div>
    </div>
  );
}
