import { ABOUT_METRICS } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AboutMetrics.css';

/**
 * Full-width dark statistics strip summarizing HazelBridge's global reach and guidance model.
 */
export default function AboutMetrics() {
  return (
    <section className="about-metrics">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="about-metrics__grid">
          {ABOUT_METRICS.map((metric) => {
            const isTextValue = metric.value.length > 6;
            return (
              <div key={metric.label}>
                <div
                  className={`about-metrics__value ${
                    isTextValue ? 'about-metrics__value--text' : ''
                  }`}
                >
                  {metric.value}
                </div>
                <div className="about-metrics__label">{metric.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
