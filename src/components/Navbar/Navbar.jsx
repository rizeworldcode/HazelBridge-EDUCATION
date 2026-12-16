import { useEffect, useRef, useState } from 'react';
import { useRouter } from '../../context/useRouter';
import { NAV_LINKS } from '../../data/navigation';
import { filterActiveItems, isPagePaused } from '../../data/pausedPages';
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
} from '../Icons/Icons';
import NavDropdown from './NavDropdown';
import SplitMegaMenu from './SplitMegaMenu';
import './Navbar.css';

/**
 * Sticky top navigation bar with hover/click rich dropdowns,
 * mobile drawer accordion, and consultation CTA.
 */
export default function Navbar() {
  const { page, navigate } = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const navRef = useRef(null);

  const isHeroOverlay = !mobileOpen;

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenDropdown(null);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const handleLinkClick = (event, link) => {
    event.preventDefault();
    closeMenus();
    if (link.page) {
      navigate(link.page, link.hash || '');
    } else if (link.href && link.href.startsWith('#') && link.href !== '#top') {
      navigate('home', link.href);
    } else {
      navigate('home');
    }
  };

  return (
    <header
      className={`navbar ${isHeroOverlay ? 'navbar--overlay' : ''}`}
      ref={navRef}
    >
      <div className="container navbar__inner">
        <a
          href="/"
          className="navbar__brand"
          aria-label="HazelBridge EDUCATION Home"
          onClick={(event) => {
            event.preventDefault();
            closeMenus();
            navigate('home');
          }}
        >
          <img
            src="/HazelBridge%20Education%20Logo.png"
            alt="HazelBridge EDUCATION"
            className="navbar__logo-img"
          />
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          <ul className="navbar__list">
            {NAV_LINKS.filter((link) => !isPagePaused(link.page)).map((link) => {
              const hasItems = Boolean(link.items);
              const isOpen = openDropdown === link.label;
              const isActivePage =
                (link.page && link.page === page) ||
                (link.label === 'Home' && page === 'home') ||
                Boolean(link.items?.some((item) => item.page === page)) ||
                Boolean(
                  link.splitMenu?.categories?.some((cat) =>
                    cat.items.some((item) => item.page === page),
                  ),
                );

              return (
                <li
                  key={link.label}
                  className="navbar__item"
                  onMouseEnter={() => hasItems && setOpenDropdown(link.label)}
                  onMouseLeave={() => hasItems && setOpenDropdown(null)}
                >
                  {hasItems ? (
                    <button
                      type="button"
                      className={`navbar__link ${isOpen ? 'navbar__link--active' : ''} ${
                        isActivePage ? 'navbar__link--current' : ''
                      }`}
                      aria-expanded={isOpen}
                      onClick={() => setOpenDropdown(link.label)}
                    >
                      <span>{link.label}</span>
                      <span className="navbar__chevron">
                        <ChevronDownIcon />
                      </span>
                    </button>
                  ) : (
                    <a
                      href={link.href}
                      className={`navbar__link ${isActivePage ? 'navbar__link--current' : ''}`}
                      onClick={(event) => handleLinkClick(event, link)}
                    >
                      <span>{link.label}</span>
                    </a>
                  )}

                  {hasItems && isOpen && (
                    link.splitMenu ? (
                      <SplitMegaMenu
                        menu={link.splitMenu}
                        onSelect={() => setOpenDropdown(null)}
                      />
                    ) : (
                      <NavDropdown
                        featuredHeader={link.featuredHeader}
                        items={link.items}
                        onSelect={() => setOpenDropdown(null)}
                      />
                    )
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="navbar__mobile-toggle"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {mobileOpen && (
        <div className="navbar__mobile-drawer">
          <ul className="navbar__mobile-list">
            {NAV_LINKS.filter((link) => !isPagePaused(link.page)).map((link) => {
              const hasItems = Boolean(link.items || link.splitMenu);
              const isExpanded = mobileSubmenu === link.label;

              return (
                <li key={link.label}>
                  {hasItems ? (
                    <>
                      <button
                        type="button"
                        className="navbar__mobile-link"
                        aria-expanded={isExpanded}
                        onClick={() =>
                          setMobileSubmenu((prev) => (prev === link.label ? null : link.label))
                        }
                      >
                        <span>{link.label}</span>
                        <ChevronDownIcon />
                      </button>
                        { isExpanded && link.splitMenu ? (
                          <div className="navbar__mobile-sublist">
                          {
                                link.splitMenu.categories
                                  .map((category) => ({
                                    ...category,
                                    items: filterActiveItems(category.items),
                                  }))
                                  .filter((category) => category.items.length > 0)
                                  .map((category) => (
                                  <div key={category.id} className="navbar__mobile-group">
                                    <span className="navbar__mobile-group-label">
                                      {category.label}
                                    </span>
                                    {category.items.map((subItem) => (
                                      <a
                                        key={subItem.title}
                                        href={subItem.href}
                                        className="navbar__mobile-sublink"
                                        onClick={(event) => {
                                          event.preventDefault();
                                          if (subItem.page) {
                                            navigate(subItem.page);
                                          } else {
                                            navigate('home', subItem.href);
                                          }
                                          closeMenus();
                                        }}
                                      >
                                        {subItem.title}
                                      </a>
                                    ))}
                                  </div>
                                ))
                              }
                        </div>
                        ) : (
                          isExpanded && (
                            <div className="navbar__mobile-sublist">
                              {filterActiveItems(link.items).map((subItem) => (
                                <a
                                  key={subItem.label}
                                  href={subItem.href}
                                  className="navbar__mobile-sublink"
                                  onClick={(event) => {
                                    event.preventDefault();
                                    if (subItem.page) {
                                      navigate(subItem.page, subItem.hash || '');
                                    } else {
                                      navigate('home', subItem.href);
                                    }
                                    closeMenus();
                                  }}
                                >
                                  {subItem.label}
                                </a>
                              ))}
                            </div>
                          )
                        )}
                    </>
                  ) : (
                    <a
                      href={link.href}
                      className="navbar__mobile-link"
                      onClick={(event) => handleLinkClick(event, link)}
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
