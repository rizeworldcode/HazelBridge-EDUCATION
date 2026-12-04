import { GLOBAL_REACH_REGIONS } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './GlobalReach.css';

/**
 * Regional breakdown showing learner distribution across 18+ countries.
 */
export default function GlobalReach() {
  return (
    <section className="global-reach">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="global-reach__header">
          <span className="eyebrow">GLOBAL REACH</span>
          <h2 className="section-heading global-reach__title">
            18+ countries. One consistent standard of guidance.
          </h2>
          <p className="global-reach__subtitle">
            HazelBridge Education serves professionals across South Asia, the Middle East, Europe, and the
            Americas — with every consultation, programme, and recognition pathway held to the
            same institutional standard.
          </p>
        </div>

        <div className="global-reach__grid">
          {GLOBAL_REACH_REGIONS.map((item) => (
            <article key={item.id} className="global-reach__card">
              <div className="global-reach__count">{item.count}</div>
              <div className="global-reach__region">{item.region}</div>
              <p className="global-reach__countries">{item.countries}</p>
              <p className="global-reach__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
