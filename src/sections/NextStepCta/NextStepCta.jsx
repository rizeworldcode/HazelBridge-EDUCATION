import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './NextStepCta.css';

/**
 * Dark closing section highlighting global academic learning and recognition.
 */
export default function NextStepCta() {
  return (
    <section id="contact" className="next-step">
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container next-step__inner">
        <span className="eyebrow next-step__eyebrow">NEXT STEP</span>
        <h2 className="section-heading next-step__title">
          Build Your Future With Global Learning &amp; Recognition
        </h2>
        <p className="next-step__subtitle">
          Start with a guided consultation and choose the route that aligns with your career,
          authority, and academic ambitions.
        </p>
      </div>
    </section>
  );
}
