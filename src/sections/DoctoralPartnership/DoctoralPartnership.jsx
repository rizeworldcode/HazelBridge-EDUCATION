import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralPartnership.css';

/**
 * HazelBridge Education support role card paired with an 8-point service checklist.
 */
export default function DoctoralPartnership({ data }) {
  return (
    <section className="doc-partner">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container doc-partner__grid">
        <div className="doc-partner__dark-card">
          <span className="eyebrow doc-partner__eyebrow">{data.eyebrow}</span>
          <h2 className="doc-partner__title">{data.title}</h2>
          <div className="doc-partner__paras">
            {data.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="doc-partner__text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="doc-partner__items">
          {data.supportItems.map((item) => (
            <div key={item} className="doc-partner__item">
              <span className="doc-partner__icon">
                <CheckCircleSmallIcon />
              </span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
