import { Fragment } from 'react';
import { ChevronRightIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradLearningPath.css';

/**
 * Four-step horizontal executive learning path with circular numeric badges
 * and directional chevron connectors between cards.
 */
export default function UpgradLearningPath({ data, surface = true }) {
  return (
    <section
      className={`upgrad-path ${surface ? '' : 'upgrad-path--white'}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="upgrad-path__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-path__title">{data.title}</h2>
          <p className="upgrad-path__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`upgrad-path__row${
            data.steps.length === 5 ? ' upgrad-path__row--five' : ''
          }`}
        >
          {data.steps.map((step, index) => (
            <Fragment key={step.num}>
              <article className="upgrad-path__card">
                <span className="upgrad-path__badge">{step.num}</span>
                <h3 className="upgrad-path__card-title">{step.title}</h3>
                <p className="upgrad-path__card-desc">{step.description}</p>
              </article>

              {index < data.steps.length - 1 && (
                <span className="upgrad-path__arrow" aria-hidden="true">
                  <ChevronRightIcon />
                </span>
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}
