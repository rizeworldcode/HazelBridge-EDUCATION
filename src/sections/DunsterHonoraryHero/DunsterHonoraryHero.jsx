import {
  CalendarIcon,
  GlobeIcon,
  MapPinIcon,
  RibbonAwardIcon,
  UserSingleIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { useRouter } from '../../context/useRouter';
import './DunsterHonoraryHero.css';

const INFO_ICONS = {
  ribbon: RibbonAwardIcon,
  globe: GlobeIcon,
  pin: MapPinIcon,
  calendar: CalendarIcon,
  user: UserSingleIcon,
};

/**
 * Clean light-background hero banner and 5-card award overview strip
 * for the Dunster Business School Swiss Honorary Doctorate page.
 */
export function DunsterHonoraryHero({ data }) {
  const { navigate } = useRouter();

  return (
    <section className="dh-hero">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="dh-hero__inner">
          <div className="dh-hero__brand-row">
            <UniversityLogoImg
              candidates={[data.universityName, data.universityShort]}
              size="sm"
            />
            <span className="dh-hero__location">
              <MapPinIcon />
              <span>{data.locationText}</span>
            </span>
            <span className="dh-hero__rating-badge">
              <span aria-hidden="true">★★★★★</span> {data.programmeBadge}
            </span>
          </div>

          <span className="eyebrow dh-hero__eyebrow">{data.eyebrow}</span>
          <h1 className="section-heading dh-hero__title">{data.title}</h1>
          <p className="dh-hero__subtitle">{data.subtitle}</p>

          <div className="dh-hero__actions">
            <button
              type="button"
              className="btn-primary dh-hero__btn-primary"
              onClick={() => navigate('contact', '#consultation-form')}
            >
              {data.primaryLabel}
            </button>
            <button
              type="button"
              className="dh-hero__btn-secondary"
              onClick={() => navigate('contact', '#consultation-form')}
            >
              {data.secondaryLabel}
            </button>
            <button
              type="button"
              className="dh-hero__btn-secondary"
              onClick={() => navigate('contact', '#consultation-form')}
            >
              {data.thirdLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Five-card horizontal award information strip directly beneath the hero.
 */
export function DunsterAwardOverview({ data }) {
  return (
    <section className="dh-award-info">
      <div className="container">
        <div className="dh-award-info__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading dh-award-info__title">{data.title}</h2>
          <p className="dh-award-info__subtitle">{data.subtitle}</p>
        </div>

        <div className="dh-award-info__grid">
          {data.cards.map((card) => {
            const IconComponent = INFO_ICONS[card.icon] || RibbonAwardIcon;
            return (
              <article key={card.label} className="dh-award-info__card">
                <span className="dh-award-info__icon" aria-hidden="true">
                  <IconComponent />
                </span>
                <h3 className="dh-award-info__card-title">{card.label}</h3>
                <p className="dh-award-info__card-val">{card.value}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
