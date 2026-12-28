import CoralRibbonDecor from '../CoralRibbonDecor/CoralRibbonDecor';
import './PageHero.css';

/**
 * Shared sub-page hero banner with eyebrow and editorial heading + subtitle.
 * Optional `showActions` renders primary and secondary CTA buttons when requested.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  badge,
  showActions = false,
  primaryLabel = '',
  onPrimaryClick = null,
  secondaryLabel = '',
  onSecondaryClick = null,
}) {
  return (
    <section className="page-hero">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="page-hero__inner">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="section-heading page-hero__title">{title}</h1>
          <p className="page-hero__subtitle">{subtitle}</p>
          {badge && <span className="page-hero__badge">{badge}</span>}
          {showActions && (primaryLabel || secondaryLabel) && (
            <div className="page-hero__actions">
              {primaryLabel && (
                <button
                  type="button"
                  className="btn-primary page-hero__btn-primary"
                  onClick={onPrimaryClick}
                >
                  {primaryLabel}
                </button>
              )}
              {secondaryLabel && (
                <button
                  type="button"
                  className="page-hero__btn-secondary"
                  onClick={onSecondaryClick}
                >
                  {secondaryLabel}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
