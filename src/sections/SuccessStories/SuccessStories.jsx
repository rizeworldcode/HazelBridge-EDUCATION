import { SUCCESS_STORIES } from '../../data/storiesData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './SuccessStories.css';

/**
 * Eduvera-inspired 3-column showcase (`00:20` / `00:27`) with subtle Coral accent
 * shape peeking behind the left card and warm cream role pills below each quote.
 */
export default function SuccessStories() {
  return (
    <section id="stories" className="stories">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="stories__header">
          <span className="eyebrow">SUCCESS STORIES</span>
          <h2 className="section-heading stories__title">
            Professional outcomes shaped by clarity, guidance, and trust
          </h2>
          <p className="stories__subtitle">
            A premium learning experience should feel personal, credible, and aligned with the
            learner&apos;s long-term authority.
          </p>
        </div>

        <div className="stories__stage">
          <div className="stories__coral-accent" aria-hidden="true" />
          <div className="stories__grid">
            {SUCCESS_STORIES.map((story) => (
              <article key={story.id} className="stories__card">
                <div className="stories__author">
                  <div
                    className="stories__avatar"
                    style={{ backgroundColor: story.avatarColor }}
                  >
                    {story.initials}
                  </div>
                  <div>
                    <h3 className="stories__name">{story.name}</h3>
                    <p className="stories__role-pill">{story.role}</p>
                  </div>
                </div>
                <p className="stories__quote">{story.quote}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
