import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralTimeline.css';

function TimelineRailColumn({ steps }) {
  return (
    <div className="doc-timeline__list">
      {steps.map((step, index) => (
        <div key={step.num} className="doc-timeline__item">
          <div className="doc-timeline__rail">
            <span className="doc-timeline__badge">{step.num}</span>
            {index < steps.length - 1 && (
              <span className="doc-timeline__line" aria-hidden="true" />
            )}
          </div>

          <div className="doc-timeline__body">
            {step.period && (
              <div className="doc-timeline__period">{step.period}</div>
            )}
            <h3 className="doc-timeline__step-title">{step.title}</h3>
            <p className="doc-timeline__step-desc">{step.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Numbered vertical journey timeline supporting single or balanced two-column rails.
 */
export default function DoctoralTimeline({
  data,
  surface = true,
  columns = 1,
}) {
  const splitIndex = columns === 2 ? Math.ceil(data.steps.length / 2) : 0;

  return (
    <section
      className={`doc-timeline ${surface ? '' : 'doc-timeline--white'}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="doc-timeline__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-timeline__title">{data.title}</h2>
          <p className="doc-timeline__subtitle">{data.subtitle}</p>
        </div>

        {columns === 2 ? (
          <div className="doc-timeline__cols">
            <TimelineRailColumn steps={data.steps.slice(0, splitIndex)} />
            <TimelineRailColumn steps={data.steps.slice(splitIndex)} />
          </div>
        ) : (
          <TimelineRailColumn steps={data.steps} />
        )}
      </div>
    </section>
  );
}
