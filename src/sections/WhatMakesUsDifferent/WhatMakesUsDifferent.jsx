import { DIFFERENT_PRINCIPLES } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './WhatMakesUsDifferent.css';

/**
 * Numbered 2x2 grid outlining four guiding principles of the HazelBridge approach.
 */
export default function WhatMakesUsDifferent() {
  return (
    <section className="different">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="different__header">
          <span className="eyebrow">THE HAZELBRIDGE APPROACH</span>
          <h2 className="section-heading different__title">
            A Better Way to Explore Your Next Learning Step
          </h2>
          <p className="different__subtitle">
            Choosing further education is a personal decision. At HazelBridge, we focus on
            understanding your needs, sharing clear information and helping you explore suitable
            options through our partner institutions.
          </p>
        </div>

        <div className="different__grid">
          {DIFFERENT_PRINCIPLES.map((item) => (
            <article key={item.number} className="different__card">
              <span className="different__number">{item.number}</span>
              <h3 className="different__card-title">{item.title}</h3>
              <p className="different__card-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
