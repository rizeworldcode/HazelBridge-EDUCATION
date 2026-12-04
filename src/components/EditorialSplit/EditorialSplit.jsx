import { ArrowRightIcon } from '../Icons/Icons';
import CoralRibbonDecor from '../CoralRibbonDecor/CoralRibbonDecor';
import './EditorialSplit.css';

/**
 * Reusable two-column editorial split section (eyebrow + serif heading on left,
 * narrative paragraphs + pill CTA on right).
 */
export default function EditorialSplit({
  eyebrow,
  title,
  paragraphs,
  ctaLabel,
  onCtaClick,
  surface = false,
}) {
  return (
    <section className={`editorial-split ${surface ? 'editorial-split--surface' : ''}`}>
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container editorial-split__grid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading editorial-split__title">{title}</h2>
        </div>

        <div>
          <div className="editorial-split__paragraphs">
            {paragraphs.map((paragraph, idx) => (
              <p key={idx} className="editorial-split__text">
                {paragraph}
              </p>
            ))}
          </div>

          <button type="button" className="editorial-split__cta" onClick={onCtaClick}>
            <span>{ctaLabel}</span>
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}
