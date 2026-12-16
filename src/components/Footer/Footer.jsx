import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../CoralRibbonDecor/CoralRibbonDecor';
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  SmallBuildingIcon,
} from '../Icons/Icons';
import { filterActiveItems } from '../../data/pausedPages';
import {
  FOOTER_DIRECTORY_GROUPS,
  FOOTER_ENTITIES,
  FOOTER_EXPLORE_LINKS,
  FOOTER_LEGAL_LINKS,
  FOOTER_OFFICES,
} from '../../data/footerData';
import './Footer.css';

const SOCIAL_LINKS = [
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/company/hazelbridge-education/about/?viewAsMember=true',
    Icon: LinkedInIcon,
  },
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/profile.php?id=61596867489378',
    Icon: FacebookIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/hazelbridge.education?cnvx=cXQwNW81czN6cTd1',
    Icon: InstagramIcon,
  },
];

const currentYear = new Date().getFullYear();

/**
 * Editorial light-stone footer modeled on the Eduvera layout (`00:29–00:32`):
 * top split with giant brand wordmark + Contact Us / Address key-value stack,
 * left-aligned category labels paired with right-aligned link stacks, bold Coral
 * curved ribbon graphic on the right, and bottom copyright + legal row.
 */
export default function Footer() {
  const { navigate } = useRouter();

  const handleExploreClick = (event, link) => {
    event.preventDefault();
    if (link.page) {
      navigate(link.page, link.hash || '');
    } else {
      navigate('home');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top-split">
          <div className="footer__brand-col">
            <a
              href="/"
              className="footer__wordmark-link"
              aria-label="HazelBridge EDUCATION Home"
              onClick={(event) => {
                event.preventDefault();
                navigate('home');
              }}
            >
              <span className="footer__wordmark-text">HazelBridge</span>
              <img
                src="/HazelBridge%20Education%20Logo.png"
                alt="HazelBridge EDUCATION"
                className="footer__logo-img"
              />
            </a>
          </div>

          <div className="footer__contact-col">
            <div className="footer__kv-row">
              <span className="footer__kv-label">Contact Us</span>
              <div className="footer__kv-values">
                {FOOTER_OFFICES.filter((office) => office.phone).map((office) => (
                  <span key={`${office.id}-phone`}>
                    {office.code}: {office.phone}
                  </span>
                ))}
                <a
                  href={`mailto:${FOOTER_OFFICES[0]?.email}`}
                  className="footer__link"
                >
                  {FOOTER_OFFICES[0]?.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__mid-split">
          <div className="footer__nav-groups">
            <div className="footer__kv-row">
              <h3 className="footer__kv-label">Explore</h3>
              <ul className="footer__links">
                {filterActiveItems(FOOTER_EXPLORE_LINKS).map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="footer__link"
                      onClick={(event) => handleExploreClick(event, link)}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer__kv-row">
              <h3 className="footer__kv-label">Socials Info</h3>
              <ul className="footer__links">
                {SOCIAL_LINKS.map((item) => {
                  const SocialIcon = item.Icon;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer__link footer__link--social"
                      >
                        <SocialIcon />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className="footer__graphic-col" aria-hidden="true">
            <CoralRibbonDecor variant="footer" />
          </div>
        </div>

        <nav className="footer__directory" aria-label="Programmes & Pathways Directory">
          {FOOTER_DIRECTORY_GROUPS.map((group) => ({
            ...group,
            links: filterActiveItems(group.links),
          }))
            .filter((group) => group.links.length > 0)
            .map((group) => (
            <div key={group.id} className="footer__dir-col">
              <h3 className="footer__dir-heading">{group.title}</h3>
              <ul className="footer__dir-list">
                {group.links.map((item) => (
                  <li key={`${group.id}-${item.page}-${item.label}`}>
                    <a
                      href={item.href}
                      className="footer__dir-link"
                      onClick={(event) => handleExploreClick(event, item)}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="footer__offices-grid">
          {FOOTER_OFFICES.map((office) => (
            <div key={office.id} className="footer__office-col">
              <div className="footer__office-heading">
                <span>{office.heading}</span>
                <span className="footer__office-code">{office.code}</span>
              </div>

              <div className="footer__office-rows">
                <div className="footer__office-row">
                  <span className="footer__office-icon" aria-hidden="true">
                    <SmallBuildingIcon />
                  </span>
                  <span>{office.entity}</span>
                </div>

                <a
                  href={`mailto:${office.email}`}
                  className="footer__office-row footer__office-row--link"
                >
                  <span className="footer__office-icon" aria-hidden="true">
                    <MailIcon />
                  </span>
                  <span>{office.email}</span>
                </a>

                {office.phone && (
                  <a
                    href={`tel:${office.phone.replace(/\s+/g, '')}`}
                    className="footer__office-row footer__office-row--link"
                  >
                    <span className="footer__office-icon" aria-hidden="true">
                      <PhoneIcon />
                    </span>
                    <span>{office.phone}</span>
                  </a>
                )}

                <div className="footer__office-row">
                  <span className="footer__office-icon" aria-hidden="true">
                    <MapPinIcon />
                  </span>
                  <span>{office.address}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="footer__bottom">
          <div className="footer__entities">
            <p>&copy; {currentYear} HazelBridge Education LLC. All Rights Reserved.</p>
            <p className="footer__entity-line">{FOOTER_ENTITIES.join(' · ')}</p>
          </div>

          <div className="footer__legal-row">
            {FOOTER_LEGAL_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(event) => {
                  if (!link.page) return;
                  event.preventDefault();
                  navigate(link.page);
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
