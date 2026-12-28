import { RibbonAwardIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { useRouter } from '../../context/useRouter';
import './DoctoralHonoraryHero.css';

/**
 * Full-bleed dark ceremonial hero for the Honorary Recognition overview page
 * with gold badge, editorial headline, optional CTA actions, and bottom metrics strip.
 */
export default function DoctoralHonoraryHero({
  data,
  onExploreClick = null,
  onThirdClick = null,
}) {
  const { navigate } = useRouter();

  return (
    <section className="hon-hero">
      <div
        className="hon-hero__bg"
        style={{ backgroundImage: `url(${data.backgroundImage})` }}
        aria-hidden="true"
      />
      <div className="hon-hero__scrim" aria-hidden="true" />

      <CoralRibbonDecor variant="top-right" />
      <div className="container hon-hero__inner">
        <div className="hon-hero__badge">
          <RibbonAwardIcon />
          <span>{data.badge}</span>
        </div>

        <h1 className="section-heading hon-hero__title">{data.title}</h1>
        <p className="hon-hero__subtitle">{data.subtitle}</p>

        {(data.primaryLabel || data.secondaryLabel || data.thirdLabel) && (
          <div className="hon-hero__actions">
            {data.primaryLabel && (
              <button
                type="button"
                className="btn-primary hon-hero__btn-gold"
                onClick={() =>
                  onExploreClick
                    ? onExploreClick()
                    : navigate('contact', '#consultation-form')
                }
              >
                {data.primaryLabel}
              </button>
            )}
            {data.secondaryLabel && (
              <button
                type="button"
                className="hon-hero__btn-ghost"
                onClick={() => navigate('contact', '#consultation-form')}
              >
                {data.secondaryLabel}
              </button>
            )}
            {data.thirdLabel && (
              <button
                type="button"
                className="hon-hero__btn-ghost"
                onClick={() =>
                  onThirdClick
                    ? onThirdClick()
                    : navigate('contact', '#consultation-form')
                }
              >
                {data.thirdLabel}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="hon-hero__stats-bar">
        <div className="container hon-hero__stats-grid">
          {data.stats.map((item) => (
            <div key={item.label} className="hon-hero__stat">
              <div className="hon-hero__stat-val">{item.value}</div>
              <div className="hon-hero__stat-label">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
