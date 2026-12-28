import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAdmissionPath.css';

/**
 * Two-column Getting Started section pairing numbered application steps
 * on the left with eligibility checklist requirements on the right.
 */
export default function DoctoralAdmissionPath({ data, surface = true }) {
  return (
    <section
      className={`doc-admit-path ${surface ? '' : 'doc-admit-path--white'}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-admit-path__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-admit-path__title">{data.title}</h2>
          <p className="doc-admit-path__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-admit-path__grid">
          <div>
            <h3 className="doc-admit-path__col-title">{data.stepsTitle}</h3>
            <ol className="doc-admit-path__steps">
              {data.steps.map((step, index) => {
                const isObject = typeof step === 'object' && step !== null;
                const key = isObject ? step.title : step;
                const numLabel = isObject && step.num ? step.num : index + 1;
                return (
                  <li key={key} className="doc-admit-path__step">
                    <span className="doc-admit-path__num">{numLabel}</span>
                    <div>
                      {isObject ? (
                        <>
                          <div className="doc-admit-path__step-title">
                            {step.title}
                          </div>
                          {step.description && (
                            <p className="doc-admit-path__step-desc">
                              {step.description}
                            </p>
                          )}
                        </>
                      ) : (
                        <span>{step}</span>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <div>
            <h3 className="doc-admit-path__col-title">
              {data.requirementsTitle}
            </h3>
            <ul className="doc-admit-path__reqs">
              {data.requirements.map((item) => (
                <li key={item} className="doc-admit-path__req">
                  <span className="doc-admit-path__check">
                    <CheckCircleSmallIcon />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
