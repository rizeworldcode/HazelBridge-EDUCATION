import { SUCCESS_STORIES } from '../../data/storiesData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './SuccessStories.css';

/**
 * 3-column learner reviews showcase with subtle coral accent shape
 * and warm cream subtitle pills below each learner name.
 */
export default function SuccessStories() {
  return (
    <section id="stories" className="stories">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="stories__header">
          <span className="eyebrow">LEARNER REVIEWS</span>
          <h2 className="section-heading stories__title">
            What Our Learners Say About Their Experience
          </h2>
          <p className="stories__subtitle">
            Every learning journey is different. Here are some experiences shared by professionals
            about academic guidance, practical learning and personal support.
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
