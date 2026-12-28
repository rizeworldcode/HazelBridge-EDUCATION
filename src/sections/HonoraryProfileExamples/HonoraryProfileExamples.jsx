import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './HonoraryProfileExamples.css';

/**
 * Three-column showcase of representative Honorary Doctorate profiles with
 * warm cream headers and Achievements / Recognition summary blocks.
 */
export default function HonoraryProfileExamples({ data, surface = false }) {
  return (
    <section className={`hon-ex ${surface ? 'hon-ex--surface' : ''}`}>
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="hon-ex__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading hon-ex__title">{data.title}</h2>
          <p className="hon-ex__subtitle">{data.subtitle}</p>
        </div>

        <div className="hon-ex__grid">
          {data.cards.map((card) => (
            <article key={card.id} className="hon-ex__card">
              <div className="hon-ex__top">
                <div className="hon-ex__role">{card.role}</div>
                <div className="hon-ex__honorific">→ {card.honorific}</div>
              </div>

              <div className="hon-ex__body">
                <div className="hon-ex__group">
                  <div className="hon-ex__label">
                    {data.achievementLabel || 'ACHIEVEMENTS'}
                  </div>
                  <p className="hon-ex__text">{card.achievements}</p>
                </div>

                <div className="hon-ex__group">
                  <div className="hon-ex__label">
                    {data.recognitionLabel || 'RECOGNITION'}
                  </div>
                  <p className="hon-ex__text">{card.recognition}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
