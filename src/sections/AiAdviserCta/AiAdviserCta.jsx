import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiAdviserCta.css';

/**
 * Reusable dark Academic Adviser CTA banner.
 */
export default function AiAdviserCta({
  eyebrow = 'PERSONALISED GUIDANCE',
  title = 'Speak with an Academic Adviser',
  subtitle = "Book a free eligibility review. We'll walk you through the right programme path, upgrade options, and next steps — no commitment required.",
  theme = 'default',
}) {
  return (
    <section
      className={`adviser-cta ${
        theme === 'gold' ? 'adviser-cta--gold' : ''
      }`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container adviser-cta__inner">
        <span className="eyebrow adviser-cta__eyebrow">{eyebrow}</span>
        <h2 className="section-heading adviser-cta__title">{title}</h2>
        <p className="adviser-cta__subtitle">{subtitle}</p>
      </div>
    </section>
  );
}
