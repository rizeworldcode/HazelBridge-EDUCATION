import { useEffect, useState } from 'react';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { HERO_ENROLLMENTS, HERO_RECOGNITIONS } from '../../data/heroData';
import { isUniversityPaused } from '../../data/pausedPages';
import './Hero.css';

/**
 * Full-bleed 100vh campus Hero (`00:00–00:02`) backed by `/hero.avif` with
 * transparent frosted navbar space above and bottom-anchored two-column content.
 */
export default function Hero() {
  const [tickerIndex, setTickerIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % HERO_ENROLLMENTS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeRecognitions = HERO_RECOGNITIONS.filter(
    (name) => !isUniversityPaused(name),
  );
  const recognitionsList =
    activeRecognitions.length > 0 ? activeRecognitions : ['Dunster'];

  const currentEnrollment = HERO_ENROLLMENTS[tickerIndex];
  const currentPartner =
    recognitionsList[(tickerIndex + 2) % recognitionsList.length];

  return (
    <section id="top" className="hero">
      <div className="hero__backdrop">
        <img
          src="/hero.avif"
          alt="HazelBridge Education university campus"
          className="hero__bg-img"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <CoralRibbonDecor variant="bottom-left" />
      <div className="container hero__inner">
        <div className="hero__bottom-grid">
          <div className="hero__left">
            <div className="hero__recognition">
              <span>Recognized at</span>
              <span className="hero__recognition-pill">{recognitionsList[0]}</span>
            </div>

            <h1 className="hero__title">
              Your next
              <br />
              credential should
              <br />
              carry{' '}
              <span className="hero__highlight">
                real authority.
              </span>
            </h1>
          </div>

          <div className="hero__right">
            <p className="hero__subtitle">
              Executive doctoral pathways and academic recognition for leaders who need their
              investment to signal trust — not just completion.
            </p>

            <div className="hero__meta-strip">
              <div className="hero__ticker" aria-live="polite">
                <span className="hero__status-dot" aria-hidden="true" />
                <span>
                  <strong>{currentEnrollment.name}</strong> from {currentEnrollment.location} enrolled in{' '}
                  <span className="hero__ticker-program">{currentEnrollment.program}</span>
                </span>
              </div>

              <div className="hero__partners">
                <span className="hero__partners-label">PARTNERS</span>
                <span className="hero__partner-name">{currentPartner}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
