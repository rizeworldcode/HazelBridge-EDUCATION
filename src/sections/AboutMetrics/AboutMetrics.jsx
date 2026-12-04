import { ABOUT_METRICS } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AboutMetrics.css';

/**
 * Full-width dark statistics strip summarizing HazelBridge Education's global reach and admissions model.
 */
export default function AboutMetrics() {
  return (
    <section className="about-metrics">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="about-metrics__grid">
          {ABOUT_METRICS.map((metric) => (
            <div key={metric.label}>
              <div className="about-metrics__value">{metric.value}</div>
              <div className="about-metrics__label">{metric.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
