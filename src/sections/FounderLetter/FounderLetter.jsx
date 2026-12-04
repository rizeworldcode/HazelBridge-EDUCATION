import founderImg from '../../assets/founder.jpg';
import { FOUNDER_LETTER_DATA } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './FounderLetter.css';

/**
 * Editorial founder letter with sticky portrait, quote callout, and role tags.
 */
export default function FounderLetter() {
  return (
    <section className="founder-letter">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="founder-letter__header">
          <span className="eyebrow">{FOUNDER_LETTER_DATA.eyebrow}</span>
          <h2 className="section-heading founder-letter__title">
            {FOUNDER_LETTER_DATA.title}
          </h2>
        </div>

        <div className="founder-letter__layout">
          <aside className="founder-letter__profile">
            <div className="founder-letter__photo-wrap">
              <img
                src={founderImg}
                alt={`${FOUNDER_LETTER_DATA.founderName}, ${FOUNDER_LETTER_DATA.founderRole}`}
                className="founder-letter__photo"
              />
            </div>
            <div className="founder-letter__name">{FOUNDER_LETTER_DATA.founderName}</div>
            <div className="founder-letter__role">{FOUNDER_LETTER_DATA.founderRole}</div>
          </aside>

          <div className="founder-letter__body">
            {FOUNDER_LETTER_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="founder-letter__paragraph">
                {paragraph}
              </p>
            ))}

            <blockquote className="founder-letter__quote-box">
              {FOUNDER_LETTER_DATA.quote.map((line, idx) => (
                <p key={idx} className="founder-letter__quote-line">
                  {line}
                </p>
              ))}
              <div className="founder-letter__quote-author">
                <span className="founder-letter__quote-dash" aria-hidden="true" />
                <div>
                  <div className="founder-letter__name">{FOUNDER_LETTER_DATA.founderName}</div>
                  <div className="founder-letter__role">{FOUNDER_LETTER_DATA.founderRole}</div>
                </div>
              </div>
            </blockquote>
          </div>
        </div>

        <div className="founder-letter__tags">
          {FOUNDER_LETTER_DATA.tags.map((tag) => (
            <span key={tag} className="founder-letter__tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
