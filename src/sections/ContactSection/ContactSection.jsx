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
 * consultation request form.
 */
export default function ContactSection({
  defaultInterest = FORM_INTEREST_AREAS[0],
}) {
  const { navigate } = useRouter();
  const [formState, setFormState] = useState(() =>
    createInitialForm(defaultInterest),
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
    setFormState(createInitialForm(defaultInterest));
  };

  return (
    <section id="consultation-form" className="contact-section">
      <CoralRibbonDecor variant="top-right" />
      <div className="container contact-section__grid">
        <aside className="contact-details">
          <h2 className="contact-details__title">Contact Details</h2>

          {CONTACT_PHONES.map((item) => (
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
            <div className="contact-details__label">EMAIL</div>
            <a href={`mailto:${CONTACT_EMAIL}`} className="contact-details__pill">
              <span className="contact-details__icon">
                <MailIcon />
              </span>
              <span>{CONTACT_EMAIL}</span>
            </a>
          </div>

          <div className="contact-details__group">
            <div className="contact-details__label">OFFICES</div>
            <div className="contact-details__rows">
              {CONTACT_OFFICES.map((office) => (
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
            <div className="contact-details__label">FOLLOW HAZELBRIDGE EDUCATION</div>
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
              <h2 className="contact-form__title">Consultation Request</h2>
              <p className="contact-form__subtitle">
                Tell us about your goals and we&apos;ll guide you forward.
              </p>
            </div>
          </div>

          <form className="contact-form__fields" onSubmit={handleSubmit}>
            <div className="contact-form__row-2">
              <div className="contact-form__field">
                <label htmlFor="fullName" className="contact-form__label">
                  Full name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Full name"
                  value={formState.fullName}
                  onChange={handleChange}
                  className="contact-form__input"
                />
              </div>

              <div className="contact-form__field">
                <label htmlFor="email" className="contact-form__label">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="Email address"
                  value={formState.email}
                  onChange={handleChange}
                  className="contact-form__input"
                />
              </div>
            </div>

            <div className="contact-form__field contact-form__half">
              <label htmlFor="phone" className="contact-form__label">
                Phone number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Phone number"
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
                I agree to receive SMS messages from HazelBridge Education regarding appointment reminders,
                customer support, service notifications, delivery notifications, and educational
                updates. Message frequency varies. Message and data rates may apply. Reply STOP to
                opt out and HELP for assistance.
              </span>
            </label>

            <div className="contact-form__field contact-form__half">
              <label htmlFor="country" className="contact-form__label">
                Country
              </label>
              <select
                id="country"
                name="country"
                value={formState.country}
                onChange={handleChange}
                className="contact-form__select"
              >
                <option value="">Select country</option>
                {FORM_COUNTRIES.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form__field">
              <label htmlFor="interest" className="contact-form__label">
                Area of interest
              </label>
              <select
                id="interest"
                name="interest"
                value={formState.interest}
                onChange={handleChange}
                className="contact-form__select"
              >
                {FORM_INTEREST_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div className="contact-form__field">
              <label htmlFor="goals" className="contact-form__label">
                Goals
              </label>
              <textarea
                id="goals"
                name="goals"
                placeholder="Tell us what you want to achieve."
                value={formState.goals}
                onChange={handleChange}
                className="contact-form__textarea"
              />
            </div>

            <p className="contact-form__legal">
              By submitting this form, you agree to our{' '}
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
                Terms &amp; Conditions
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
              Submit Consultation Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
