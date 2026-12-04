import CoralRibbonDecor from '../CoralRibbonDecor/CoralRibbonDecor';
import './PageHero.css';

/**
 * Shared sub-page hero banner with eyebrow and editorial heading + subtitle.
 */
export default function PageHero({
  eyebrow,
  title,
  subtitle,
  badge,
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
        </div>
      </div>
    </section>
  );
}
