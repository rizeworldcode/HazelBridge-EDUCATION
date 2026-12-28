import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './PostdocAchieve.css';

/**
 * Dark two-column achievement outcomes and progression pathways showcase
 * for the Post-Doctoral Fellowship page.
 */
export default function PostdocAchieve({ data }) {
  return (
    <section className="postdoc-achieve">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="postdoc-achieve__header">
          <span className="eyebrow postdoc-achieve__eyebrow">
            {data.eyebrow}
          </span>
          <h2 className="section-heading postdoc-achieve__title">
            {data.title}
          </h2>
          <p className="postdoc-achieve__subtitle">{data.subtitle}</p>
        </div>

        <div className="postdoc-achieve__grid">
          <ul className="postdoc-achieve__list">
            {data.items.map((item) => (
              <li key={item} className="postdoc-achieve__item">
                <span className="postdoc-achieve__check">
                  <CheckCircleSmallIcon />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="postdoc-achieve__card">
            {data.card.eyebrow && (
              <div className="postdoc-achieve__card-eyebrow">
                {data.card.eyebrow}
              </div>
            )}
            {data.card.title && (
              <h3 className="postdoc-achieve__card-title">{data.card.title}</h3>
            )}
            {data.card.lead && (
              <p className="postdoc-achieve__card-lead">{data.card.lead}</p>
            )}
            {data.card.roles && (
              <p className="postdoc-achieve__card-roles">{data.card.roles}</p>
            )}
            {data.card.paragraphs?.map((para, idx) => (
              <p key={idx} className="postdoc-achieve__card-lead">
                {para}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
