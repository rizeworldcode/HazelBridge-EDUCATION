import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { useRouter } from '../../context/useRouter';
import './NextStepCta.css';

/**
 * Dark closing section highlighting global academic learning and recognition.
 * Optional props allow landing-page-specific copy and buttons without altering
 * other pages that render NextStepCta with defaults.
 */
export default function NextStepCta({
  eyebrow = 'NEXT STEP',
  title = 'Build Your Future With Global Learning & Recognition',
  subtitle = 'Start with a guided consultation and choose the route that aligns with your career, authority, and academic ambitions.',
  primaryLabel = '',
  primaryTarget = null,
  secondaryLabel = '',
  secondaryTarget = null,
  theme = 'default',
  bgImage = '',
}) {
  const { navigate } = useRouter();

  const handleAction = (event, target) => {
    if (target?.page) {
      event.preventDefault();
      navigate(target.page, target.hash || '');
    }
  };

  const bgStyle = bgImage
    ? {
        backgroundImage:
          theme === 'green'
            ? `linear-gradient(rgba(7, 38, 28, 0.86), rgba(11, 51, 39, 0.92)), url(${bgImage})`
            : `linear-gradient(rgba(6, 27, 58, 0.85), rgba(6, 27, 58, 0.9)), url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : undefined;

  return (
    <section
      id="contact"
      className={`next-step ${theme === 'green' ? 'next-step--green' : ''}`}
      style={bgStyle}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container next-step__inner">
        <span className="eyebrow next-step__eyebrow">{eyebrow}</span>
        <h2 className="section-heading next-step__title">{title}</h2>
        <p className="next-step__subtitle">{subtitle}</p>

        {(primaryLabel || secondaryLabel) && (
          <div className="next-step__actions">
            {primaryLabel && (
              <a
                href={primaryTarget?.href || '/contact#consultation-form'}
                className="next-step__btn next-step__btn--light"
                onClick={(event) => handleAction(event, primaryTarget)}
              >
                {primaryLabel}
              </a>
            )}
            {secondaryLabel && (
              <a
                href={secondaryTarget?.href || '#programs'}
                className="next-step__btn next-step__btn--muted"
                onClick={(event) => handleAction(event, secondaryTarget)}
              >
                {secondaryLabel}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
