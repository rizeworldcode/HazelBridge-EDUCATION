import defaultHeroImage from '../../assets/dcs-hero-ai.jpg';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { ArrowRightIcon } from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import {
  AI_TECH_HERO_DATA,
  AI_TECH_LEARNERS_DATA,
  AI_TECH_OUTCOMES_DATA,
  AI_TECH_OVERVIEW_DATA,
  AI_TECH_PRACTICE_DATA,
  AI_TECH_TOPICS_DATA,
} from '../../data/agenticAiData';
import './AiTechCourses.css';

export function AiTechHero({
  data = AI_TECH_HERO_DATA,
  overviewId = 'ai-tech-overview',
  imageSrc = defaultHeroImage,
  imageAlt = 'Artificial Intelligence and modern technology learning',
}) {
  const { navigate } = useRouter();

  const scrollToOverview = () => {
    const target = document.getElementById(overviewId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="ai-tech-hero">
      <CoralRibbonDecor variant="top-right" />
      <div className="container ai-tech-hero__grid">
        <div className="ai-tech-hero__content">
          <span className="eyebrow ai-tech-hero__eyebrow">{data.eyebrow}</span>
          <h1 className="section-heading ai-tech-hero__title">{data.title}</h1>
          <p className="ai-tech-hero__subtitle">{data.subtitle}</p>

          <div className="ai-tech-hero__actions">
            <a
              href="/contact#consultation-form"
              className="btn-primary ai-tech-hero__btn-primary"
              onClick={(event) => {
                event.preventDefault();
                navigate('contact', '#consultation-form');
              }}
            >
              <span>{data.primaryLabel}</span>
              <ArrowRightIcon />
            </a>
            <button
              type="button"
              className="ai-tech-hero__btn-secondary"
              onClick={scrollToOverview}
            >
              {data.secondaryLabel}
            </button>
          </div>
        </div>

        <div className="ai-tech-hero__media">
          <div className="ai-tech-hero__photo-frame">
            <img
              src={imageSrc}
              alt={imageAlt}
              className="ai-tech-hero__photo"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiTechOverview({
  data = AI_TECH_OVERVIEW_DATA,
  sectionId = 'ai-tech-overview',
}) {
  return (
    <section id={sectionId} className="ai-tech-band ai-tech-band--white">
      <div className="container ai-tech-overview__grid">
        <div>
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ai-tech-band__title">{data.title}</h2>
          <p className="ai-tech-band__subtitle">{data.subtitle}</p>
        </div>

        <aside className="ai-tech-highlights">
          <ul className="ai-tech-highlights__list">
            {data.highlights.map((item) => (
              <li key={item.label} className="ai-tech-highlights__item">
                <span className="ai-tech-highlights__dot" aria-hidden="true" />
                <div>
                  <span className="ai-tech-highlights__label">{item.label}: </span>
                  <span className="ai-tech-highlights__value">{item.value}</span>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}

export function AiTechTopics({ data = AI_TECH_TOPICS_DATA }) {
  return (
    <section className="ai-tech-band ai-tech-band--surface">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="ai-tech-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ai-tech-band__title">{data.title}</h2>
          <p className="ai-tech-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ai-tech-grid ai-tech-grid--4">
          {data.cards.map((card) => (
            <article key={card.id} className="ai-tech-card ai-tech-card--white">
              <h3 className="ai-tech-card__title">{card.title}</h3>
              <p className="ai-tech-card__desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiTechOutcomes({ data = AI_TECH_OUTCOMES_DATA }) {
  return (
    <section className="ai-tech-band ai-tech-band--white">
      <div className="container">
        <div className="ai-tech-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ai-tech-band__title">{data.title}</h2>
          <p className="ai-tech-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ai-tech-grid ai-tech-grid--4">
          {data.cards.map((card) => (
            <article key={card.id} className="ai-tech-card ai-tech-card--cream">
              <h3 className="ai-tech-card__title">{card.title}</h3>
              <p className="ai-tech-card__desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiTechLearners({ data = AI_TECH_LEARNERS_DATA }) {
  return (
    <section className="ai-tech-band ai-tech-band--surface">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="ai-tech-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ai-tech-band__title">{data.title}</h2>
          <p className="ai-tech-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ai-tech-grid ai-tech-grid--4">
          {data.cards.map((card) => (
            <article key={card.id} className="ai-tech-card ai-tech-card--white">
              <h3 className="ai-tech-card__title">{card.title}</h3>
              <p className="ai-tech-card__desc">{card.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiTechPractice({ data = AI_TECH_PRACTICE_DATA }) {
  return (
    <section className="ai-tech-band ai-tech-band--white">
      <div className="container">
        <div className="ai-tech-band__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading ai-tech-band__title">{data.title}</h2>
          <p className="ai-tech-band__subtitle">{data.subtitle}</p>
        </div>

        <div className="ai-tech-grid ai-tech-grid--3">
          {data.steps.map((item) => (
            <article key={item.step} className="ai-tech-card ai-tech-card--cream">
              <span className="ai-tech-card__step">{item.step}</span>
              <h3 className="ai-tech-card__title">{item.title}</h3>
              <p className="ai-tech-card__desc">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
