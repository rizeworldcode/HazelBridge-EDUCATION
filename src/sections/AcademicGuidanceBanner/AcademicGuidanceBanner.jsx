import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AcademicGuidanceBanner.css';

/**
 * Light horizontal pre-footer guidance banner with optional primary & secondary buttons.
 */
export default function AcademicGuidanceBanner({
  white = false,
  eyebrow = 'ACADEMIC GUIDANCE',
  title = 'Need guidance selecting the right pathway?',
  subtitle = 'Speak with an academic adviser to evaluate programme suitability, eligibility, learning outcomes, and progression opportunities tailored to your professional background.',
  ctaLabel = '',
  onCtaClick = null,
  secondaryLabel = '',
  onSecondaryClick = null,
}) {
  return (
    <section
      className={`guidance-banner ${white ? 'guidance-banner--white' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container guidance-banner__inner">
        <div className="guidance-banner__content">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h2 className="section-heading guidance-banner__title">{title}</h2>
          <p className="guidance-banner__subtitle">{subtitle}</p>
        </div>

        {(ctaLabel || secondaryLabel) && (
          <div className="guidance-banner__actions">
            {ctaLabel && (
              <button
                type="button"
                className="btn-primary guidance-banner__cta"
                onClick={onCtaClick}
              >
                {ctaLabel}
              </button>
            )}
            {secondaryLabel && (
              <button
                type="button"
                className="guidance-banner__secondary"
                onClick={onSecondaryClick}
              >
                {secondaryLabel}
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
