import { useState } from 'react';
import { useRouter } from '../../context/useRouter';
import {
  CalendarIcon,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
} from '../../components/Icons/Icons';
import {
  CONTACT_EMAIL,
  CONTACT_OFFICES,
  CONTACT_PHONES,
  FORM_COUNTRIES,
  FORM_INTEREST_AREAS,
} from '../../data/contactData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './ContactSection.css';

const SOCIAL_ITEMS = [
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

const DEFAULT_LABELS = {
  fullName: 'Full name',
  fullNamePlaceholder: 'Full name',
  email: 'Email address',
  emailPlaceholder: 'Email address',
  phone: 'Phone number',
  phonePlaceholder: 'Phone number',
  smsConsentTitle: '',
  smsConsentText:
    'I agree to receive SMS messages from HazelBridge Education regarding appointment reminders, customer support, service notifications, delivery notifications, and educational updates. Message frequency varies. Message and data rates may apply. Reply STOP to opt out and HELP for assistance.',
  country: 'Country',
  countryPlaceholder: 'Select country',
  interest: 'Area of interest',
  goals: 'Goals',
  goalsPlaceholder: 'Tell us what you want to achieve.',
  legalPrefix: 'By submitting this form, you agree to our',
  termsLabel: 'Terms & Conditions',
  submitLabel: 'Submit Consultation Request',
};

const createInitialForm = (defaultInterest) => ({
  fullName: '',
  email: '',
  phone: '',
  smsConsent: false,
  country: '',
  interest: defaultInterest,
  goals: '',
});

/**
 * Contact section pairing the dark regional details card with an interactive
 * consultation request form. Supports optional overrides so shared pages stay untouched.
 */
export default function ContactSection({
  defaultInterest,
  detailsTitle = 'Contact Details',
  phones = CONTACT_PHONES,
  emailLabel = 'EMAIL',
  email = CONTACT_EMAIL,
  officesLabel = 'OFFICES',
  offices = CONTACT_OFFICES,
  socialLabel = 'FOLLOW HAZELBRIDGE EDUCATION',
  socialSubtext = '',
  formTitle = 'Consultation Request',
  formSubtitle = "Tell us about your goals and we'll guide you forward.",
  interestAreas = FORM_INTEREST_AREAS,
  labels = {},
}) {
  const { navigate } = useRouter();
  const fieldLabels = { ...DEFAULT_LABELS, ...labels };
  const initialInterest = defaultInterest || interestAreas[0];

  const [formState, setFormState] = useState(() =>
    createInitialForm(initialInterest),
  );
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setSubmitted(false);
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setFormState(createInitialForm(initialInterest));
  };

  return (
    <section id="consultation-form" className="contact-section">
      <CoralRibbonDecor variant="top-right" />
      <div className="container contact-section__grid">
        <aside className="contact-details">
          <h2 className="contact-details__title">{detailsTitle}</h2>

          {phones.map((item) => (
            <div key={item.id} className="contact-details__group">
              <div className="contact-details__label">
                <span>{item.country}</span>
                <span className="contact-details__code">{item.code}</span>
              </div>
              <a
                href={`tel:${item.phone.replace(/\s+/g, '')}`}
                className="contact-details__pill"
              >
                <span className="contact-details__icon">
                  <PhoneIcon />
                </span>
                <span>{item.phone}</span>
              </a>
            </div>
          ))}

          <div className="contact-details__group">
            <div className="contact-details__label">{emailLabel}</div>
            <a href={`mailto:${email}`} className="contact-details__pill">
              <span className="contact-details__icon">
                <MailIcon />
              </span>
              <span>{email}</span>
            </a>
          </div>

          <div className="contact-details__group">
            <div className="contact-details__label">{officesLabel}</div>
            <div className="contact-details__rows">
              {offices.map((office) => (
                <div key={office} className="contact-details__pill">
                  <span className="contact-details__icon">
                    <MapPinIcon />
                  </span>
                  <span>{office}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="contact-details__socials-wrap">
            <div className="contact-details__label">{socialLabel}</div>
            {socialSubtext && (
              <p className="contact-details__social-note">{socialSubtext}</p>
            )}
            <div className="contact-details__socials">
              {SOCIAL_ITEMS.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="contact-details__social-btn"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>
        </aside>

        <div className="contact-form-card">
          <div className="contact-form__header">
            <div className="contact-form__badge">
              <CalendarIcon />
            </div>
            <div>
              <h2 className="contact-form__title">{formTitle}</h2>
              <p className="contact-form__subtitle">{formSubtitle}</p>
            </div>
          </div>

          <form className="contact-form__fields" onSubmit={handleSubmit}>
            <div className="contact-form__row-2">
              <div className="contact-form__field">
                <label htmlFor="fullName" className="contact-form__label">
                  {fieldLabels.fullName}
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder={fieldLabels.fullNamePlaceholder}
                  value={formState.fullName}
                  onChange={handleChange}
                  className="contact-form__input"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="email" className="contact-form__label">
                  {fieldLabels.email}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder={fieldLabels.emailPlaceholder}
                  value={formState.email}
                  onChange={handleChange}
                  className="contact-form__input"
                />
              </div>
            </div>

            <div className="contact-form__field contact-form__half">
              <label htmlFor="phone" className="contact-form__label">
                {fieldLabels.phone}
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder={fieldLabels.phonePlaceholder}
                value={formState.phone}
                onChange={handleChange}
                className="contact-form__input"
              />
            </div>

            <label className="contact-form__consent">
              <input
                name="smsConsent"
                type="checkbox"
                checked={formState.smsConsent}
                onChange={handleChange}
                className="contact-form__checkbox"
              />
              <span>
                {fieldLabels.smsConsentTitle && (
                  <strong className="contact-form__consent-title">
                    {fieldLabels.smsConsentTitle}
                    <br />
                  </strong>
                )}
                {fieldLabels.smsConsentText}
              </span>
            </label>

            <div className="contact-form__field contact-form__half">
              <label htmlFor="country" className="contact-form__label">
                {fieldLabels.country}
              </label>
              <select
                id="country"
                name="country"
                value={formState.country}
                onChange={handleChange}
                className="contact-form__select"
              >
                <option value="">{fieldLabels.countryPlaceholder}</option>
                {FORM_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form__field">
              <label htmlFor="interest" className="contact-form__label">
                {fieldLabels.interest}
              </label>
              <select
                id="interest"
                name="interest"
                value={formState.interest}
                onChange={handleChange}
                className="contact-form__select"
              >
                {interestAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form__field">
              <label htmlFor="goals" className="contact-form__label">
                {fieldLabels.goals}
              </label>
              <textarea
                id="goals"
                name="goals"
                placeholder={fieldLabels.goalsPlaceholder}
                value={formState.goals}
                onChange={handleChange}
                className="contact-form__textarea"
              />
            </div>

            <p className="contact-form__legal">
              {fieldLabels.legalPrefix}{' '}
              <a
                href="/privacy-policy"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('privacy-policy');
                }}
              >
                Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href="/terms-and-conditions"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('terms-and-conditions');
                }}
              >
                {fieldLabels.termsLabel}
              </a>
              .
            </p>

            {submitted && (
              <div className="contact-form__success" role="status">
                Thank you! Your consultation request has been received. An academic advisor will
                reach out to you shortly.
              </div>
            )}

            <button type="submit" className="contact-form__submit">
              {fieldLabels.submitLabel}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
