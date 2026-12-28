import { GLOBAL_REACH_REGIONS } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './GlobalReach.css';

/**
 * Regional breakdown showing learner distribution across international markets.
 */
export default function GlobalReach() {
  return (
    <section className="global-reach">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="global-reach__header">
          <span className="eyebrow">OUR INTERNATIONAL PRESENCE</span>
          <h2 className="section-heading global-reach__title">
            Connecting Professionals with Learning Opportunities Worldwide
          </h2>
          <p className="global-reach__subtitle">
            HazelBridge helps professionals explore academic and career development options through
            partner institutions in different parts of the world. Our approach focuses on clear
            communication, useful information and guidance that considers each person&apos;s goals
            and background.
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
