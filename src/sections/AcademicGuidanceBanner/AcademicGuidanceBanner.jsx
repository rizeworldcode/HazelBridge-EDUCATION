import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AcademicGuidanceBanner.css';

/**
 * Light horizontal pre-footer guidance banner.
 */
export default function AcademicGuidanceBanner({
  white = false,
  eyebrow = 'ACADEMIC GUIDANCE',
  title = 'Need guidance selecting the right pathway?',
  subtitle = 'Speak with an academic adviser to evaluate programme suitability, eligibility, learning outcomes, and progression opportunities tailored to your professional background.',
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
      </div>
    </section>
  );
}
