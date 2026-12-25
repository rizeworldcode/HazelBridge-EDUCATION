import { ArrowRightIcon } from '../../components/Icons/Icons';
import { PROCESS_STEPS } from '../../data/processData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './Process.css';

/**
 * Four-step guided pathway from initial consultation to programme enrollment.
 */
export default function Process({
  sectionId = 'eligibility',
  eyebrow = 'PROCESS',
  title = 'A guided four-step process from consultation to programme start',
  subtitle = '',
  steps = PROCESS_STEPS,
  surface = true,
  connected = false,
  whiteCards = false,
  ctaLabel = '',
  ctaHref = '#programs',
  onCtaClick = null,
}) {
  return (
    <section
      id={sectionId}
      className={`process ${surface ? '' : 'process--white'} ${
        connected ? 'process--connected' : ''
      } ${whiteCards ? 'process--white-cards' : ''}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="process__header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading process__title">{title}</h2>
          {subtitle && <p className="process__subtitle">{subtitle}</p>}
        </div>

        <div className="process__grid">
          {steps.map((item) => (
            <article key={item.step} className="process__card">
              <div className="process__badge">{item.step}</div>
              <h3 className="process__card-title">{item.title}</h3>
              <p className="process__card-desc">{item.description}</p>
            </article>
          ))}
        </div>

        {ctaLabel && (
          <div className="process__cta-wrap">
            <a
              href={ctaHref}
              className="process__cta"
              onClick={(event) => {
                if (onCtaClick) {
                  event.preventDefault();
                  onCtaClick();
                }
              }}
            >
              <span>{ctaLabel}</span>
              <span className="process__cta-arrow" aria-hidden="true">
                <ArrowRightIcon />
              </span>
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
