import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralCareerSplit.css';

/**
 * Centered Career Pathways header above left editorial photo and right roles checklist card.
 */
export default function DoctoralCareerSplit({ data, surface = true }) {
  return (
    <section
      className={`doc-career-split ${surface ? '' : 'doc-career-split--white'}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-career-split__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-career-split__title">
            {data.title}
          </h2>
          <p className="doc-career-split__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-career-split__grid">
          <div className="doc-career-split__photo-wrap">
            <img
              src={data.image}
              alt={data.imageAlt}
              className="doc-career-split__photo"
            />
          </div>

          <div className="doc-career-split__card">
            <h3 className="doc-career-split__card-title">
              {data.listTitle || 'Roles you can pursue'}
            </h3>
            <ul className="doc-career-split__list">
              {data.roles.map((role) => (
                <li key={role} className="doc-career-split__item">
                  <span className="doc-career-split__icon">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{role}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
