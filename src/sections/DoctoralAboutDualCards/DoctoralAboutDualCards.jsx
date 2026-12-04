import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAboutDualCards.css';

/**
 * Top two-column editorial intro + right photo paired with bottom side-by-side
 * checklist cards (e.g. Why Choose + Programme Learning Outcomes).
 */
export default function DoctoralAboutDualCards({ data, surface = true }) {
  return (
    <section
      className={`doc-about-dual ${surface ? '' : 'doc-about-dual--white'}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="doc-about-dual__top">
          <div>
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading doc-about-dual__title">
              {data.title}
            </h2>
            <div className="doc-about-dual__paras">
              {data.paragraphs.map((para, idx) => (
                <p key={idx} className="doc-about-dual__text">
                  {para}
                </p>
              ))}
            </div>
            {data.notice && (
              <p className="doc-about-dual__notice">{data.notice}</p>
            )}
          </div>

          <div className="doc-about-dual__photo-wrap">
            <img
              src={data.image}
              alt={data.imageAlt}
              className="doc-about-dual__photo"
            />
          </div>
        </div>

        <div className="doc-about-dual__cards">
          {[data.leftCard, data.rightCard].map((card) => (
            <article key={card.title} className="doc-about-dual__card">
              <h3 className="doc-about-dual__card-title">{card.title}</h3>
              <ul className="doc-about-dual__list">
                {card.items.map((item) => (
                  <li key={item} className="doc-about-dual__item">
                    <span className="doc-about-dual__icon">
                      <CheckCircleSmallIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
