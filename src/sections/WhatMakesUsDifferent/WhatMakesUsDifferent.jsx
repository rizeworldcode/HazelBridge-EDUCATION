import { DIFFERENT_PRINCIPLES } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './WhatMakesUsDifferent.css';

/**
 * Numbered 2x2 grid outlining four guiding principles that distinguish HazelBridge Education.
 */
export default function WhatMakesUsDifferent() {
  return (
    <section className="different">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="different__header">
          <span className="eyebrow">WHAT MAKES US DIFFERENT</span>
          <h2 className="section-heading different__title">
            Four principles that separate HazelBridge Education from traditional institutions
          </h2>
          <p className="different__subtitle">
            HazelBridge Education is not a university, a course platform, or a training provider. It is a guided
            academic advancement platform — and that distinction shapes everything about how it
            operates.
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
