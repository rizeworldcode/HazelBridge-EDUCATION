import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { ArrowRightIcon } from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import './Hero.css';

/**
 * Full-bleed 100vh campus Hero backed by `/hero.avif` with
 * transparent frosted navbar space above and bottom-anchored two-column content.
 */
export default function Hero() {
  const { navigate } = useRouter();

  return (
    <section id="top" className="hero">
      <div className="hero__backdrop">
        <img
          src="/hero.avif"
          alt="HazelBridge university campus"
          className="hero__bg-img"
        />
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <CoralRibbonDecor variant="bottom-left" />
      <div className="container hero__inner">
        <div className="hero__bottom-grid">
          <div className="hero__left">
            <div className="hero__recognition">
              <span className="hero__recognition-pill">
                Academic Pathways for Experienced Professionals
              </span>
            </div>

            <h1 className="hero__title">
              Doctoral Programs for{' '}
              <span className="hero__highlight">Working Professionals</span>
            </h1>
          </div>

          <div className="hero__right">
            <p className="hero__supporting">
              Take the next step in your academic journey with a programme that fits
              your experience and future plans.
            </p>

            <p className="hero__subtitle">
              Explore online DBA and PhD options, executive doctorate programmes and
              honorary recognition pathways. HazelBridge helps you understand the
              available choices and eligibility requirements through its partner
              institutions.
            </p>

            <div className="hero__cta-row">
              <a
                href="/contact#consultation-form"
                className="hero__cta"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('contact', '#consultation-form');
                }}
              >
                <span>Book Your Eligibility Review</span>
                <span className="hero__cta-arrow" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </a>
            </div>

            <p className="hero__trust-line">
              Personalised Guidance | International Academic Options
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
