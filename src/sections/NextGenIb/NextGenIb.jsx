import { useState } from 'react';
import opsPhoto from '../../assets/dcs-career-team.jpg';
import middlePhoto from '../../assets/dcs-hero-ai.jpg';
import ubsDeskPhoto from '../../assets/dcs-research-collab.jpg';
import frontPhoto from '../../assets/edd-career.jpg';
import ibCampusPhoto from '../../assets/ib-campus.jpg';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BarChartIcon,
  BotIcon,
  BrainIcon,
  BriefcaseIcon,
  BuildingIcon,
  CalendarIcon,
  CheckCircleSmallIcon,
  CpuChipIcon,
  FolderIcon,
  GlobeIcon,
  MapPinIcon,
  PhoneIcon,
  RocketIcon,
  SettingsGearIcon,
  ShieldIcon,
  TrendUpIcon,
  UsersIcon,
  WhatsAppIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import { CONTACT_PHONES } from '../../data/contactData';
import { IB_SUBNAV_LINKS } from '../../data/nextGenIbData';
import './NextGenIb.css';

const PRIMARY_CONTACT_PHONE = CONTACT_PHONES[0]?.phone || '+91 9205278866';
const WHATSAPP_NUMBER = PRIMARY_CONTACT_PHONE.replace(/\D/g, '');

const ICON_MAP = {
  briefcase: BriefcaseIcon,
  bot: BotIcon,
  folder: FolderIcon,
  globe: GlobeIcon,
  calendar: CalendarIcon,
  rocket: RocketIcon,
  chart: BarChartIcon,
  trend: TrendUpIcon,
  building: BuildingIcon,
  shield: ShieldIcon,
  cpu: CpuChipIcon,
  brain: BrainIcon,
  gear: SettingsGearIcon,
  users: UsersIcon,
};

const TRACK_IMAGES = {
  'front-office': {
    src: frontPhoto,
    alt: 'Investment banking pitch discussion and valuation session',
  },
  'middle-office': {
    src: middlePhoto,
    alt: 'AI-RegTech analytics and compliance risk monitoring',
  },
  operations: {
    src: opsPhoto,
    alt: 'Global banking operations and automation team at work',
  },
};

function renderIcon(name) {
  const IconComp = ICON_MAP[name] || BadgeCheckIcon;
  return <IconComp />;
}

/**
 * Architectural sub-navigation bar connecting all 5 NextGen Investment Banking pages.
 */
export function IbSubnav() {
  const { page, navigate } = useRouter();

  return (
    <nav className="ib-subnav" aria-label="Investment Banking sections">
      <div className="container ib-subnav__inner">
        <span className="ib-subnav__brand-tag">NextGen IB</span>
        <div className="ib-subnav__links">
          {IB_SUBNAV_LINKS.map((item, idx) => {
            const isCurrent = page === item.page;
            return (
              <a
                key={item.page}
                href={item.href}
                className={`ib-subnav__link ${isCurrent ? 'ib-subnav__link--active' : ''}`}
                aria-current={isCurrent ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault();
                  navigate(item.page);
                }}
              >
                <span className="ib-subnav__num">0{idx + 1}</span>
                <span>{item.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

/**
 * Hero + inline "Plan your next step" callback enquiry form for the Investment Banking Home/Overview page.
 */
export function IbHomeHero({ hero, enquiryForm }) {
  const { navigate } = useRouter();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    track: enquiryForm.fields.tracks[0],
    consent: false,
  });
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setSubmittedUrl('');
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const queryMessage = [
      'Hello HazelBridge Team,',
      'I would like to enquire about the NextGen Investment Banking Program.',
      '',
      `Name: ${formState.name.trim()}`,
      `Email: ${formState.email.trim()}`,
      `Phone: ${formState.phone.trim()}`,
      `Preferred Track: ${formState.track}`,
      `Call/WhatsApp Consent: ${formState.consent ? 'Yes' : 'No'}`,
    ].join('\n');

    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(queryMessage)}`;
    setSubmittedUrl(waUrl);
    if (typeof window !== 'undefined') {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }

    setFormState({
      name: '',
      email: '',
      phone: '',
      track: enquiryForm.fields.tracks[0],
      consent: false,
    });
  };

  const focusEnquiryForm = () => {
    const el = document.getElementById('ib-enquiry-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    const nameInput = document.getElementById('ib-enquiry-name');
    if (nameInput) {
      nameInput.focus({ preventScroll: true });
    }
  };

  return (
    <section className="ib-hero">
      <CoralRibbonDecor variant="top-right" />
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container ib-hero__grid">
        <div className="ib-hero__content">
          <div className="ib-hero__badge">
            <span className="ib-hero__badge-dot" aria-hidden="true" />
            <span>{hero.eyebrow}</span>
          </div>

          <h1 className="section-heading ib-hero__title">{hero.title}</h1>
          <p className="ib-hero__subtitle">{hero.subtitle}</p>

          <div className="ib-hero__meta-grid">
            {hero.chips.map((chip, idx) => (
              <div key={chip} className="ib-hero__meta-box">
                <span className="ib-hero__meta-index">0{idx + 1}</span>
                <span className="ib-hero__meta-value">{chip}</span>
              </div>
            ))}
          </div>

          <div className="ib-hero__actions">
            <a
              href="/investment-banking/program"
              className="btn-primary ib-hero__btn-primary"
              onClick={(event) => {
                event.preventDefault();
                navigate('ib-program');
              }}
            >
              <span>{hero.primaryLabel}</span>
              <ArrowRightIcon />
            </a>
            <button
              type="button"
              className="ib-hero__btn-secondary"
              onClick={focusEnquiryForm}
            >
              {hero.secondaryLabel}
            </button>
            <a
              href="/contact#consultation-form"
              className="ib-hero__btn-ghost"
              onClick={(event) => {
                event.preventDefault();
                navigate('contact', '#consultation-form');
              }}
            >
              {hero.thirdLabel}
            </a>
          </div>
        </div>

        <aside id="ib-enquiry-form" className="ib-enquiry">
          <div className="ib-enquiry__head">
            <span className="ib-enquiry__eyebrow">{enquiryForm.eyebrow}</span>
            <h2 className="ib-enquiry__title">{enquiryForm.title}</h2>
            <p className="ib-enquiry__subtitle">{enquiryForm.subtitle}</p>
            <a
              href={`tel:${PRIMARY_CONTACT_PHONE.replace(/\s+/g, '')}`}
              className="ib-enquiry__helpline"
            >
              <PhoneIcon />
              <span>Counselor Desk: {PRIMARY_CONTACT_PHONE}</span>
            </a>
          </div>

          <form className="ib-enquiry__form" onSubmit={handleSubmit}>
            <div className="ib-enquiry__field">
              <label htmlFor="ib-enquiry-name">{enquiryForm.fields.nameLabel}</label>
              <input
                id="ib-enquiry-name"
                name="name"
                type="text"
                required
                placeholder={enquiryForm.fields.namePlaceholder}
                value={formState.name}
                onChange={handleChange}
              />
            </div>

            <div className="ib-enquiry__row">
              <div className="ib-enquiry__field">
                <label htmlFor="ib-enquiry-email">{enquiryForm.fields.emailLabel}</label>
                <input
                  id="ib-enquiry-email"
                  name="email"
                  type="email"
                  required
                  placeholder={enquiryForm.fields.emailPlaceholder}
                  value={formState.email}
                  onChange={handleChange}
                />
              </div>

              <div className="ib-enquiry__field">
                <label htmlFor="ib-enquiry-phone">{enquiryForm.fields.phoneLabel}</label>
                <input
                  id="ib-enquiry-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder={enquiryForm.fields.phonePlaceholder}
                  value={formState.phone}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="ib-enquiry__field">
              <label htmlFor="ib-enquiry-track">{enquiryForm.fields.trackLabel}</label>
              <select
                id="ib-enquiry-track"
                name="track"
                value={formState.track}
                onChange={handleChange}
              >
                {enquiryForm.fields.tracks.map((track) => (
                  <option key={track} value={track}>
                    {track}
                  </option>
                ))}
              </select>
            </div>

            <label className="ib-enquiry__consent">
              <input
                type="checkbox"
                name="consent"
                required
                checked={formState.consent}
                onChange={handleChange}
              />
              <span>{enquiryForm.fields.consentLabel}</span>
            </label>

            <button type="submit" className="btn-primary ib-enquiry__submit">
              <WhatsAppIcon size={18} />
              <span>{enquiryForm.submitLabel}</span>
              <ArrowRightIcon />
            </button>

            {submittedUrl && (
              <div className="ib-enquiry__success" role="status">
                <span>{enquiryForm.successMessage}</span>
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ib-enquiry__success-link"
                >
                  Send Query on WhatsApp ({PRIMARY_CONTACT_PHONE}) →
                </a>
              </div>
            )}
          </form>
        </aside>
      </div>
    </section>
  );
}

/**
 * Architectural subpage hero for Program, Curriculum, Internship & Careers, and Admissions pages.
 */
export function IbPageHero({ data }) {
  const { navigate } = useRouter();

  const handleAction = (event, target) => {
    event.preventDefault();
    if (target === 'contact') {
      navigate('contact', '#consultation-form');
    } else {
      navigate(target);
    }
  };

  return (
    <section className="ib-subhero">
      <CoralRibbonDecor variant="top-right" />
      <div className="container ib-subhero__layout">
        <div className="ib-subhero__inner">
          <div className="ib-hero__badge">
            <span className="ib-hero__badge-dot" aria-hidden="true" />
            <span>{data.eyebrow}</span>
          </div>
          <h1 className="section-heading ib-subhero__title">{data.title}</h1>
          <p className="ib-subhero__subtitle">{data.subtitle}</p>

          {data.chips?.length > 0 && (
            <div className="ib-hero__chips">
              {data.chips.map((chip) => (
                <span key={chip} className="ib-hero__chip">
                  {chip}
                </span>
              ))}
            </div>
          )}

          <div className="ib-hero__actions">
            <button
              type="button"
              className="btn-primary ib-hero__btn-primary"
              onClick={(event) => handleAction(event, data.primaryTarget)}
            >
              <span>{data.primaryLabel}</span>
              <ArrowRightIcon />
            </button>
            {data.secondaryLabel && (
              <button
                type="button"
                className="ib-hero__btn-secondary"
                onClick={(event) => handleAction(event, data.secondaryTarget)}
              >
                {data.secondaryLabel}
              </button>
            )}
          </div>
        </div>

        <div className="ib-subhero__visual" aria-hidden="true">
          <img src={ibCampusPhoto} alt="" className="ib-subhero__img" />
          <div className="ib-subhero__visual-caption">
            <span className="ib-subhero__visual-tag">NextGen IB · 9 Months</span>
            <span className="ib-subhero__visual-sub">
              Live Valuation, AI &amp; UBS Internship Track
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Front Office · Middle Office · Operations career tracks band with real photography.
 */
export function IbTracksBand({ data }) {
  const { navigate } = useRouter();
  const [selectedId, setSelectedId] = useState(data.cards[0]?.id || 'front-office');

  return (
    <section id="ib-tracks" className="ib-band ib-band--surface">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="ib-tracks__header">
          <div>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading ib-band__title">{data.title}</h2>
            <p className="ib-tracks__lead">
              <strong>{data.lead}</strong> {data.tagline}
            </p>
          </div>
          <button
            type="button"
            className="btn-primary ib-tracks__cta"
            onClick={() => navigate('ib-careers', '#ib-career-roles')}
          >
            <span>{data.ctaLabel}</span>
            <ArrowRightIcon />
          </button>
        </div>

        <div className="ib-grid ib-grid--3">
          {data.cards.map((card, idx) => {
            const isSelected = selectedId === card.id;
            const media = TRACK_IMAGES[card.id];
            return (
              <article
                key={card.id}
                className={`ib-track-card ${isSelected ? 'ib-track-card--active' : ''}`}
                onClick={() => setSelectedId(card.id)}
              >
                {media && (
                  <div className="ib-track-card__media">
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="ib-track-card__img"
                      loading="lazy"
                    />
                    <span className="ib-track-card__track-num">Track 0{idx + 1}</span>
                  </div>
                )}

                <div className="ib-track-card__body">
                  <div className="ib-track-card__top">
                    <h3 className="ib-track-card__name">{card.name}</h3>
                    <span className="ib-track-card__focus">{card.focus}</span>
                  </div>
                  <p className="ib-track-card__desc">{card.description}</p>
                  <ul className="ib-track-card__roles">
                    {card.roles.map((role) => (
                      <li key={role} className="ib-track-card__role">
                        <CheckCircleSmallIcon />
                        <span>{role}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/**
 * 6-card architectural grid supporting White, Cream Surface, and Dark Navy bands.
 */
export function IbIconCardGrid({
  data,
  surface = false,
  dark = false,
  cardTone = 'white',
}) {
  const toneClass = dark
    ? 'ib-band--dark'
    : surface
      ? 'ib-band--surface'
      : 'ib-band--white';

  return (
    <section className={`ib-band ${toneClass}`}>
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ib-grid ib-grid--3">
          {data.cards.map((card, idx) => (
            <article
              key={card.id}
              className={`ib-feature-card ${
                dark
                  ? 'ib-feature-card--dark'
                  : cardTone === 'cream'
                    ? 'ib-feature-card--cream'
                    : ''
              }`}
            >
              <div className="ib-feature-card__top">
                <div className="ib-feature-card__icon">{renderIcon(card.icon)}</div>
                <span className="ib-feature-card__index">0{idx + 1}</span>
              </div>
              <h3 className="ib-feature-card__title">{card.title}</h3>
              <p className="ib-feature-card__desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * 4 real-world projects grid with numbered editorial styling and tag chips.
 */
export function IbProjectsGrid({ data, surface = false, showCta = true }) {
  const { navigate } = useRouter();

  return (
    <section className={`ib-band ${surface ? 'ib-band--surface' : 'ib-band--white'}`}>
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ib-tracks__header">
          <div>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading ib-band__title">{data.title}</h2>
            <p className="ib-band__subtitle">{data.subtitle}</p>
          </div>
          {showCta && data.ctaLabel && (
            <button
              type="button"
              className="btn-primary ib-tracks__cta"
              onClick={() => navigate('contact', '#consultation-form')}
            >
              <span>{data.ctaLabel}</span>
              <ArrowRightIcon />
            </button>
          )}
        </div>

        <div className="ib-grid ib-grid--2">
          {data.cards.map((project) => (
            <article key={project.id} className="ib-project-card">
              <div className="ib-project-card__head">
                <span className="ib-project-card__num">Project {project.num}</span>
                <span className="ib-project-card__deliverable">Portfolio Artifact</span>
              </div>
              <h3 className="ib-project-card__title">{project.title}</h3>
              <p className="ib-project-card__desc">{project.description}</p>
              <div className="ib-project-card__tags">
                {project.tags.map((tag) => (
                  <span key={tag} className="ib-project-card__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Program page: "Your program in brief" split architectural layout.
 */
export function IbBriefSection({ data }) {
  return (
    <section className="ib-band ib-band--white">
      <div className="container ib-brief__layout">
        <div className="ib-brief__intro">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.subtitle}</p>

          <div className="ib-brief__summary-card">
            <div className="ib-brief__summary-stat">9 Months</div>
            <div className="ib-brief__summary-label">
              6 months live weekend classes + 3-month UBS internship track
            </div>
          </div>
        </div>

        <div className="ib-brief__list">
          {data.rows.map((row, idx) => (
            <article key={row.question} className="ib-brief__row">
              <div className="ib-brief__q-wrap">
                <span className="ib-brief__num">0{idx + 1}</span>
                <h3 className="ib-brief__question">{row.question}</h3>
              </div>
              <p className="ib-brief__answer">{row.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Program page: "What sets HazelBridge apart" comparison matrix.
 */
export function IbComparisonTable({ data }) {
  return (
    <section className="ib-band ib-band--surface">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ib-compare">
          <div className="ib-compare__head">
            <div>{data.columns.matter}</div>
            <div>{data.columns.shortCourse}</div>
            <div className="ib-compare__head-hb">{data.columns.hazelBridge}</div>
          </div>

          {data.rows.map((row) => (
            <div key={row.matter} className="ib-compare__row">
              <div className="ib-compare__cell ib-compare__cell--matter">
                <span className="ib-compare__mobile-label">{data.columns.matter}</span>
                <strong>{row.matter}</strong>
              </div>
              <div className="ib-compare__cell ib-compare__cell--muted">
                <span className="ib-compare__mobile-label">{data.columns.shortCourse}</span>
                <span>{row.shortCourse}</span>
              </div>
              <div className="ib-compare__cell ib-compare__cell--hb">
                <span className="ib-compare__mobile-label">{data.columns.hazelBridge}</span>
                <CheckCircleSmallIcon />
                <span>{row.hazelBridge}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Curriculum page: Months 1–6 three-phase roadmap.
 */
export function IbRoadmapSection({ data }) {
  return (
    <section className="ib-band ib-band--white">
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ib-grid ib-grid--3">
          {data.phases.map((phase, idx) => (
            <article key={phase.id} className="ib-phase-card">
              <div className="ib-phase-card__head">
                <span className="ib-phase-card__period">{phase.period}</span>
                <span className="ib-phase-card__step">Stage 0{idx + 1}</span>
              </div>
              <h3 className="ib-phase-card__title">{phase.title}</h3>

              <ul className="ib-phase-card__bullets">
                {phase.bullets.map((bullet) => (
                  <li key={bullet.lead} className="ib-phase-card__bullet">
                    <span className="ib-phase-card__dot" aria-hidden="true" />
                    <div>
                      <strong>{bullet.lead}: </strong>
                      <span>{bullet.text}</span>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="ib-phase-card__outcome">
                <span className="ib-phase-card__outcome-label">
                  {phase.outcomeLabel}
                </span>
                <p className="ib-phase-card__outcome-text">{phase.outcome}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Curriculum page: 6 case studies from real business events (Dark Navy band).
 */
export function IbCaseStudiesSection({ data }) {
  return (
    <section className="ib-band ib-band--dark">
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ib-grid ib-grid--3">
          {data.cards.map((item) => (
            <article key={item.id} className="ib-case-card">
              <span className="ib-case-card__num">Case {item.num}</span>
              <h3 className="ib-case-card__title">{item.title}</h3>
              <p className="ib-case-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Curriculum page: Finance and AI toolkit badges.
 */
export function IbToolkitSection({ data }) {
  return (
    <section className="ib-band ib-band--surface">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ib-grid ib-grid--2">
          <article className="ib-toolkit-card ib-toolkit-card--primary">
            <span className="ib-toolkit-card__kicker">Hands-On Mastery</span>
            <h3 className="ib-toolkit-card__title">{data.practiseTitle}</h3>
            <div className="ib-toolkit-card__pills">
              {data.practiseTools.map((tool) => (
                <span key={tool} className="ib-toolkit-card__pill">
                  {tool}
                </span>
              ))}
            </div>
          </article>

          <article className="ib-toolkit-card ib-toolkit-card--dark">
            <span className="ib-toolkit-card__kicker ib-toolkit-card__kicker--gold">
              Institutional Platforms
            </span>
            <h3 className="ib-toolkit-card__title">{data.exposureTitle}</h3>
            <div className="ib-toolkit-card__pills">
              {data.exposureTools.map((tool) => (
                <span
                  key={tool}
                  className="ib-toolkit-card__pill ib-toolkit-card__pill--dark"
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

/**
 * Internship & Careers page: Months 7–9 UBS internship track + photo + Eligibility notice.
 */
export function IbUbsInternship({ data }) {
  return (
    <section className="ib-band ib-band--white">
      <div className="container">
        <div className="ib-ubs__split">
          <div className="ib-ubs__left">
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading ib-band__title">{data.title}</h2>
            <p className="ib-band__subtitle">{data.subtitle}</p>

            <div className="ib-ubs__locations">
              {data.locations.map((loc) => (
                <span key={loc} className="ib-ubs__loc-pill">
                  <MapPinIcon />
                  <span>{loc}</span>
                </span>
              ))}
            </div>

            <div className="ib-ubs__photo-wrap">
              <img
                src={ubsDeskPhoto}
                alt="Finance professionals collaborating during UBS internship track"
                className="ib-ubs__photo"
                loading="lazy"
              />
            </div>
          </div>

          <div className="ib-ubs__pillars">
            {data.pillars.map((pillar, idx) => (
              <article key={pillar.id} className="ib-ubs__pillar-card">
                <div className="ib-feature-card__icon">{renderIcon(pillar.icon)}</div>
                <div>
                  <span className="ib-ubs__pillar-step">Focus 0{idx + 1}</span>
                  <h3 className="ib-feature-card__title">{pillar.title}</h3>
                  <p className="ib-feature-card__desc">{pillar.description}</p>
                </div>
              </article>
            ))}

            <aside className="ib-eligibility-box">
              <div className="ib-eligibility-box__badge">{data.eligibilityTitle}</div>
              <p className="ib-eligibility-box__text">{data.eligibilityText}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Internship & Careers page: Front Office / Middle Office / Operations roles.
 */
export function IbCareerRoles({ data }) {
  return (
    <section id="ib-career-roles" className="ib-band ib-band--surface">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{data.title}</h2>
          <p className="ib-band__subtitle">{data.tagline}</p>
        </div>

        <div className="ib-grid ib-grid--3">
          {data.tracks.map((track) => (
            <article key={track.id} className="ib-track-card ib-track-card--roles-only">
              <div className="ib-track-card__body">
                <h3 className="ib-track-card__name">{track.badge}</h3>
                <p className="ib-track-card__desc">{track.description}</p>
                <ul className="ib-track-card__roles">
                  {track.roles.map((role) => (
                    <li key={role} className="ib-track-card__role">
                      <CheckCircleSmallIcon />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Internship & Careers page: Target employers & Lifetime career support.
 */
export function IbEmployersAndSupport({ employers, support }) {
  return (
    <section className="ib-band ib-band--white">
      <div className="container">
        <div className="ib-band__header">
          <span className="eyebrow">{employers.eyebrow}</span>
          <h2 className="section-heading ib-band__title">{employers.title}</h2>
          <p className="ib-band__subtitle">{employers.subtitle}</p>
        </div>

        <div className="ib-grid ib-grid--3">
          {employers.groups.map((group) => (
            <article key={group.id} className="ib-employer-card">
              <div className="ib-employer-card__head">
                <h3 className="ib-employer-card__title">{group.title}</h3>
                <span className="ib-employer-card__count">
                  {group.companies.length} pathways
                </span>
              </div>
              <div className="ib-employer-card__list">
                {group.companies.map((company) => (
                  <span key={company} className="ib-employer-card__pill">
                    {company}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="ib-support-banner">
          <div>
            <span className="ib-hero__eyebrow">{support.eyebrow}</span>
            <h3 className="ib-support-banner__title">{support.title}</h3>
            <p className="ib-support-banner__desc">{support.description}</p>
          </div>
          <ul className="ib-support-banner__list">
            {support.highlights.map((item) => (
              <li key={item} className="ib-support-banner__item">
                <CheckCircleSmallIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/**
 * Admissions, Fees & FAQs page: 4-step "Your route in" + "Your investment" ₹1,50,000 fee card.
 */
export function IbAdmissionsSection({ routeSteps, investment }) {
  const { navigate } = useRouter();

  return (
    <section className="ib-band ib-band--white">
      <div className="container">
        <div className="ib-admissions__split">
          <div>
            <span className="eyebrow">{routeSteps.eyebrow}</span>
            <h2 className="section-heading ib-band__title">{routeSteps.title}</h2>
            <p className="ib-band__subtitle">{routeSteps.subtitle}</p>

            <div className="ib-route-list">
              {routeSteps.steps.map((item) => (
                <article key={item.step} className="ib-route-step">
                  <div className="ib-route-step__num">0{item.step}</div>
                  <div>
                    <h3 className="ib-route-step__title">{item.title}</h3>
                    <p className="ib-route-step__desc">{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="ib-fee-card">
            <span className="ib-hero__eyebrow">{investment.eyebrow}</span>
            <h3 className="ib-fee-card__title">{investment.title}</h3>
            <div className="ib-fee-card__amount">{investment.amount}</div>
            <div className="ib-fee-card__period">{investment.period}</div>
            <p className="ib-fee-card__desc">{investment.description}</p>

            <ul className="ib-fee-card__highlights">
              {investment.highlights.map((item) => (
                <li key={item} className="ib-fee-card__highlight">
                  <CheckCircleSmallIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="ib-fee-card__actions">
              <button
                type="button"
                className="btn-primary ib-fee-card__btn"
                onClick={() => navigate('contact', '#consultation-form')}
              >
                <span>{investment.primaryLabel}</span>
                <ArrowRightIcon />
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ib-fee-card__wa"
              >
                <WhatsAppIcon />
                <span>{investment.secondaryLabel}</span>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
