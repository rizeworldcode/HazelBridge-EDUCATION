import { useState } from 'react';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import {
  ArrowRightIcon,
  CheckCircleSmallIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  PhoneIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import {
  INVESTMENT_BANKING_APART,
  INVESTMENT_BANKING_OFFERINGS,
  INVESTMENT_BANKING_SIDEBAR,
  INVESTMENT_BANKING_SUPPORT,
  INVESTMENT_BANKING_TESTIMONIALS,
  INVESTMENT_BANKING_TOOLS,
} from '../../data/investmentBankingData';
import './InvestmentBanking.css';

const SOCIAL_ICON_MAP = {
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  Instagram: InstagramIcon,
};

/**
 * Section 1: Split Warm Cream showcase combining "What Our Program Offers?" grid
 * with sticky Deep Espresso "Investment Banking Program" & "Course Features" sidebar.
 */
export function InvestmentOfferingsSplit() {
  return (
    <section className="ib-offerings">
      <CoralRibbonDecor variant="top-right" />
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container ib-offerings__layout">
        <div className="ib-offerings__main">
          <span className="eyebrow">{INVESTMENT_BANKING_OFFERINGS.eyebrow}</span>
          <h2 className="section-heading ib-offerings__title">
            {INVESTMENT_BANKING_OFFERINGS.title}
          </h2>
          <p className="ib-offerings__subtitle">
            {INVESTMENT_BANKING_OFFERINGS.subtitle}
          </p>

          <div className="ib-offerings__grid">
            {INVESTMENT_BANKING_OFFERINGS.items.map((item) => (
              <div key={item} className="ib-offerings__tile">
                <span className="ib-offerings__check" aria-hidden="true">
                  <CheckCircleSmallIcon />
                </span>
                <span className="ib-offerings__item-text">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="ib-sidebar">
          <div className="ib-sidebar__card">
            <h3 className="ib-sidebar__title">{INVESTMENT_BANKING_SIDEBAR.title}</h3>
            <p className="ib-sidebar__meta">{INVESTMENT_BANKING_SIDEBAR.meta}</p>

            <div className="ib-sidebar__section">
              <div className="ib-sidebar__label">
                {INVESTMENT_BANKING_SIDEBAR.featuresTitle}
              </div>
              <ul className="ib-sidebar__features">
                {INVESTMENT_BANKING_SIDEBAR.features.map((feature) => (
                  <li key={feature} className="ib-sidebar__feature">
                    <span className="ib-sidebar__dot" aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ib-sidebar__phone-box">
              <span className="ib-sidebar__phone-title">
                {INVESTMENT_BANKING_SIDEBAR.contactTitle}
              </span>
              <a
                href={`tel:${INVESTMENT_BANKING_SIDEBAR.phone.replace(/\s+/g, '')}`}
                className="ib-sidebar__phone-link"
              >
                <PhoneIcon />
                <span>{INVESTMENT_BANKING_SIDEBAR.phone}</span>
              </a>
            </div>

            <div className="ib-sidebar__socials">
              {INVESTMENT_BANKING_SIDEBAR.socials.map((social) => {
                const IconComp = SOCIAL_ICON_MAP[social.label] || LinkedInIcon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="ib-sidebar__social-btn"
                  >
                    <IconComp />
                  </a>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}

/**
 * Section 2: 4-column Eduvera staircase stepped cards ("What Sets GradeLearner Apart?").
 */
export function InvestmentApartSection() {
  return (
    <section className="ib-apart">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="ib-apart__header">
          <span className="eyebrow">{INVESTMENT_BANKING_APART.eyebrow}</span>
          <h2 className="section-heading ib-apart__title">
            {INVESTMENT_BANKING_APART.title}
          </h2>
        </div>

        <div className="ib-apart__grid">
          {INVESTMENT_BANKING_APART.cards.map((card) => (
            <article key={card.id} className="ib-apart__card">
              <span className="ib-apart__num">{card.num}</span>
              <h3 className="ib-apart__card-title">{card.title}</h3>
              <p className="ib-apart__card-desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 3: Deep Espresso architectural band ("Languages and Tools Covered").
 */
export function InvestmentToolsSection() {
  return (
    <section className="ib-tools">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="ib-tools__header">
          <span className="eyebrow ib-tools__eyebrow">
            {INVESTMENT_BANKING_TOOLS.eyebrow}
          </span>
          <h2 className="section-heading ib-tools__title">
            {INVESTMENT_BANKING_TOOLS.title}
          </h2>
        </div>

        <div className="ib-tools__grid">
          {INVESTMENT_BANKING_TOOLS.tools.map((tool) => (
            <div key={tool.id} className="ib-tools__card">
              <span className="ib-tools__cat">{tool.category}</span>
              <h3 className="ib-tools__name">{tool.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 4: Warm Cream architectural grid Testimonials showcase.
 */
export function InvestmentTestimonialsSection() {
  return (
    <section className="ib-testimonials">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ib-testimonials__header">
          <span className="eyebrow">{INVESTMENT_BANKING_TESTIMONIALS.eyebrow}</span>
          <h2 className="section-heading ib-testimonials__title">
            {INVESTMENT_BANKING_TESTIMONIALS.title}
          </h2>
          <p className="ib-testimonials__subtitle">
            {INVESTMENT_BANKING_TESTIMONIALS.subtitle}
          </p>
        </div>

        <div className="ib-testimonials__grid">
          {INVESTMENT_BANKING_TESTIMONIALS.items.map((item) => (
            <article key={item.id} className="ib-testimonials__card">
              <div className="ib-testimonials__author">
                <div
                  className="ib-testimonials__avatar"
                  style={{ backgroundColor: item.avatarColor }}
                >
                  {item.initials}
                </div>
                <div>
                  <h3 className="ib-testimonials__name">{item.name}</h3>
                  <div className="ib-testimonials__role">{item.role}</div>
                </div>
              </div>
              <p className="ib-testimonials__quote">&ldquo;{item.quote}&rdquo;</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Section 5: "Still Have Questions? We're Here to Help" split with direct Contact Us form.
 */
export function InvestmentSupportContactSection() {
  const { navigate } = useRouter();
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setSubmitted(false);
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="ib-contact">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container ib-contact__grid">
        <div className="ib-contact__info">
          <span className="eyebrow ib-contact__eyebrow">
            {INVESTMENT_BANKING_SUPPORT.eyebrow}
          </span>
          <h2 className="section-heading ib-contact__title">
            {INVESTMENT_BANKING_SUPPORT.title}
          </h2>
          <p className="ib-contact__subtitle">
            {INVESTMENT_BANKING_SUPPORT.subtitle}
          </p>

          <div className="ib-contact__call-box">
            <span className="ib-contact__call-label">
              {INVESTMENT_BANKING_SUPPORT.callLabel}
            </span>
            <a
              href={`tel:${INVESTMENT_BANKING_SUPPORT.phone.replace(/\s+/g, '')}`}
              className="ib-contact__call-number"
            >
              <PhoneIcon />
              <span>{INVESTMENT_BANKING_SUPPORT.phone}</span>
            </a>
          </div>

          <a
            href="/contact"
            className="ib-contact__page-link"
            onClick={(event) => {
              event.preventDefault();
              navigate('contact');
            }}
          >
            <span>{INVESTMENT_BANKING_SUPPORT.contactPageLabel}</span>
            <ArrowRightIcon />
          </a>
        </div>

        <div className="ib-contact__form-card">
          <h3 className="ib-contact__form-title">
            {INVESTMENT_BANKING_SUPPORT.formTitle}
          </h3>

          <form onSubmit={handleSubmit} className="ib-contact__form">
            <div className="ib-contact__row">
              <div className="ib-contact__field">
                <label htmlFor="ib-first-name" className="ib-contact__label">
                  First Name
                </label>
                <input
                  id="ib-first-name"
                  name="firstName"
                  type="text"
                  required
                  placeholder="First Name"
                  value={formState.firstName}
                  onChange={handleChange}
                  className="ib-contact__input"
                />
              </div>

              <div className="ib-contact__field">
                <label htmlFor="ib-last-name" className="ib-contact__label">
                  Last Name
                </label>
                <input
                  id="ib-last-name"
                  name="lastName"
                  type="text"
                  required
                  placeholder="Last Name"
                  value={formState.lastName}
                  onChange={handleChange}
                  className="ib-contact__input"
                />
              </div>
            </div>

            <div className="ib-contact__row">
              <div className="ib-contact__field">
                <label htmlFor="ib-email" className="ib-contact__label">
                  Email Address
                </label>
                <input
                  id="ib-email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email Address"
                  value={formState.email}
                  onChange={handleChange}
                  className="ib-contact__input"
                />
              </div>

              <div className="ib-contact__field">
                <label htmlFor="ib-phone" className="ib-contact__label">
                  Phone Number
                </label>
                <input
                  id="ib-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="Phone Number"
                  value={formState.phone}
                  onChange={handleChange}
                  className="ib-contact__input"
                />
              </div>
            </div>

            <div className="ib-contact__field">
              <label htmlFor="ib-subject" className="ib-contact__label">
                Subject
              </label>
              <input
                id="ib-subject"
                name="subject"
                type="text"
                required
                placeholder="Subject"
                value={formState.subject}
                onChange={handleChange}
                className="ib-contact__input"
              />
            </div>

            <div className="ib-contact__field">
              <label htmlFor="ib-message" className="ib-contact__label">
                Message
              </label>
              <textarea
                id="ib-message"
                name="message"
                required
                placeholder="Message"
                value={formState.message}
                onChange={handleChange}
                className="ib-contact__textarea"
              />
            </div>

            {submitted && (
              <div className="ib-contact__success" role="status">
                Thank you! Your inquiry for the Investment Banking Program has been received.
              </div>
            )}

            <button type="submit" className="btn-primary ib-contact__submit">
              <span>Send</span>
              <ArrowRightIcon />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
