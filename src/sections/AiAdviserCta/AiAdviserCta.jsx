import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { useRouter } from '../../context/useRouter';
import './AiAdviserCta.css';

/**
 * Reusable dark Academic Adviser CTA banner.
 * Optional `showActions` renders up to three CTA buttons, and `bgImage` adds a subtle backdrop.
 */
export default function AiAdviserCta({
  eyebrow = 'PERSONALISED GUIDANCE',
  title = 'Speak with an Academic Adviser',
  subtitle = "Book a free eligibility review. We'll walk you through the right programme path, upgrade options, and next steps — no commitment required.",
  theme = 'default',
  bgImage = '',
  showActions = false,
  primaryLabel = '',
  primaryTarget = { page: 'contact', hash: '#consultation-form' },
  secondaryLabel = '',
  secondaryTarget = null,
  onSecondaryClick = null,
  thirdLabel = '',
  thirdTarget = null,
  closingNote = '',
}) {
  const { navigate } = useRouter();

  const handleAction = (target) => {
    if (target?.page) {
      navigate(target.page, target.hash || '');
    } else {
      navigate('contact', '#consultation-form');
    }
  };

  return (
    <section
      className={`adviser-cta ${
        theme === 'gold' ? 'adviser-cta--gold' : ''
      } ${bgImage ? 'adviser-cta--with-bg' : ''}`}
      style={
        bgImage
          ? {
              backgroundImage: `linear-gradient(rgba(6, 27, 58, 0.84), rgba(6, 27, 58, 0.9)), url(${bgImage})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : undefined
      }
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container adviser-cta__inner">
        <span className="eyebrow adviser-cta__eyebrow">{eyebrow}</span>
        <h2 className="section-heading adviser-cta__title">{title}</h2>
        <p className="adviser-cta__subtitle">{subtitle}</p>

        {showActions && (primaryLabel || secondaryLabel || thirdLabel) && (
          <div className="adviser-cta__actions">
            {primaryLabel && (
              <button
                type="button"
                className="btn-primary adviser-cta__btn-primary"
                onClick={() => handleAction(primaryTarget)}
              >
                {primaryLabel}
              </button>
            )}
            {secondaryLabel && (
              <button
                type="button"
                className="adviser-cta__btn-ghost"
                onClick={() =>
                  onSecondaryClick
                    ? onSecondaryClick()
                    : handleAction(secondaryTarget)
                }
              >
                {secondaryLabel}
              </button>
            )}
            {thirdLabel && (
              <button
                type="button"
                className="adviser-cta__btn-ghost"
                onClick={() => handleAction(thirdTarget)}
              >
                {thirdLabel}
              </button>
            )}
          </div>
        )}

        {closingNote && (
          <p className="adviser-cta__closing-note">{closingNote}</p>
        )}
      </div>
    </section>
  );
}
