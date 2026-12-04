import {
  AgentBranchIcon,
  ArrowRightIcon,
  BoltIcon,
  BotIcon,
  CheckCircleSmallIcon,
  WorkflowNodesIcon,
} from '../../components/Icons/Icons';
import aiShowcasePhoto from '../../assets/dcs-hero-ai.jpg';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { useRouter } from '../../context/useRouter';
import {
  AI_CARD_TRACKS,
  AI_PROGRAM_HIGHLIGHTS,
  AI_PROGRAM_PILLARS,
} from '../../data/featuredAiData';
import './FeaturedProgram.css';

const TRACK_ICONS = {
  branch: AgentBranchIcon,
  workflow: WorkflowNodesIcon,
  bolt: BoltIcon,
};

/**
 * Eduvera-inspired 3-column showcase (`00:24–00:25`): left editorial copy & split CTA,
 * center portrait visual over a warm arch backdrop, and right stacked cream/white cards.
 */
export default function FeaturedProgram() {
  const { navigate } = useRouter();

  return (
    <section id="featured-ai" className="featured-ai">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container featured-ai__grid">
        <div className="featured-ai__content">
          <span className="eyebrow">FEATURED AI PROGRAM</span>
          <h2 className="section-heading featured-ai__title">
            Practical AI mastery for professionals who need real outcomes
          </h2>
          <p className="featured-ai__subtitle">
            A focused program for ambitious learners ready to move beyond prompts into agents,
            automations, and career-relevant applied projects.
          </p>

          <div className="featured-ai__highlights">
            {AI_PROGRAM_HIGHLIGHTS.map((item) => (
              <div key={item} className="featured-ai__highlight-pill">
                <span className="featured-ai__check-icon">
                  <CheckCircleSmallIcon />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href="/programs/agentic-ai"
            className="featured-ai__cta"
            onClick={(event) => {
              event.preventDefault();
              navigate('agentic-ai');
            }}
          >
            <span>View Full Program</span>
            <span className="featured-ai__cta-arrow" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </a>
        </div>

        <div className="featured-ai__portrait-col">
          <div className="featured-ai__arch-bg" aria-hidden="true" />
          <div className="featured-ai__photo-frame">
            <img
              src={aiShowcasePhoto}
              alt="Agentic AI and Automation Mastery executive learning"
              className="featured-ai__photo"
            />
          </div>
        </div>

        <div className="featured-ai__stack">
          <article className="featured-ai__card featured-ai__card--cream">
            <div className="featured-ai__showcase-top">
              <div className="featured-ai__bot-badge">
                <BotIcon />
              </div>
              <span className="featured-ai__track-pill">4 Month Track</span>
            </div>

            <h3 className="featured-ai__card-title">
              Agentic AI &amp; Automation Mastery
            </h3>
            <p className="featured-ai__card-desc">
              Build AI agents, automate knowledge work, and design business workflows that feel
              credible in real executive settings.
            </p>

            <div className="featured-ai__tracks">
              {AI_CARD_TRACKS.map((track) => {
                const IconComponent = TRACK_ICONS[track.icon] || BoltIcon;
                return (
                  <div key={track.id} className="featured-ai__track-item">
                    <span className="featured-ai__track-icon">
                      <IconComponent />
                    </span>
                    <span>{track.label}</span>
                  </div>
                );
              })}
            </div>
          </article>

          <article className="featured-ai__card featured-ai__card--white">
            <div className="featured-ai__pillars">
              {AI_PROGRAM_PILLARS.map((pillar) => (
                <div key={pillar.label} className="featured-ai__pillar-row">
                  <span className="featured-ai__pillar-label">{pillar.label}</span>
                  <p className="featured-ai__pillar-text">{pillar.text}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
