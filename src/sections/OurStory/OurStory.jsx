import { OUR_STORY_DATA } from '../../data/aboutData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './OurStory.css';

/**
 * Our Story section combining the dark origin narrative with four foundational pillars.
 */
export default function OurStory() {
  return (
    <section className="our-story">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container our-story__layout">
        <div className="our-story__dark-card">
          <span className="eyebrow our-story__eyebrow">{OUR_STORY_DATA.eyebrow}</span>
          <h2 className="our-story__title">{OUR_STORY_DATA.title}</h2>

          <div className="our-story__paragraphs">
            {OUR_STORY_DATA.paragraphs.map((paragraph, idx) => (
              <p key={idx} className="our-story__text">
                {paragraph}
              </p>
            ))}
          </div>
        </div>

        <div className="our-story__grid">
          {OUR_STORY_DATA.pillars.map((pillar) => (
            <article key={pillar.id} className="our-story__pillar">
              <h3 className="our-story__pillar-title">{pillar.title}</h3>
              <p className="our-story__pillar-desc">{pillar.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
