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

const DEFAULT_FEATURED_DATA = {
  eyebrow: 'FEATURED AI PROGRAM',
  title: 'Practical AI mastery for professionals who need real outcomes',
  subtitle:
    'A focused program for ambitious learners ready to move beyond prompts into agents, automations, and career-relevant applied projects.',
  highlightsHeading: '',
  highlights: AI_PROGRAM_HIGHLIGHTS,
  ctaLabel: 'View Full Program',
  ctaPage: 'agentic-ai',
  ctaHref: '/programs/agentic-ai',
  cardEyebrow: '',
  trackPill: '4 Month Track',
  cardTitle: 'Agentic AI & Automation Mastery',
  cardDescription:
    'Build AI agents, automate knowledge work, and design business workflows that feel credible in real executive settings.',
  tracks: AI_CARD_TRACKS,
  pillarsHeading: '',
  pillars: AI_PROGRAM_PILLARS,
};

/**
 * 3-column featured AI program showcase: left editorial copy & split CTA,
 * center portrait visual over a warm arch backdrop, and right stacked cream/white cards.
 * Accepts optional `data` so other pages keep their default content unchanged.
 */
export default function FeaturedProgram({ data = DEFAULT_FEATURED_DATA }) {
  const { navigate } = useRouter();
  const content = { ...DEFAULT_FEATURED_DATA, ...data };

  return (
    <section id="featured-ai" className="featured-ai">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container featured-ai__grid">
        <div className="featured-ai__content">
          <span className="eyebrow">{content.eyebrow}</span>
          <h2 className="section-heading featured-ai__title">
            {content.title}
          </h2>
          <p className="featured-ai__subtitle">{content.subtitle}</p>

          {content.highlightsHeading && (
            <p className="featured-ai__sublabel">{content.highlightsHeading}</p>
          )}

          <div className="featured-ai__highlights">
            {content.highlights.map((item) => (
              <div key={item} className="featured-ai__highlight-pill">
                <span className="featured-ai__check-icon">
                  <CheckCircleSmallIcon />
                </span>
                <span>{item}</span>
              </div>
            ))}
          </div>

          <a
            href={content.ctaHref}
            className="featured-ai__cta"
            onClick={(event) => {
              event.preventDefault();
              navigate(content.ctaPage);
            }}
          >
            <span>{content.ctaLabel}</span>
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
              alt={content.cardTitle}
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
              <span className="featured-ai__track-pill">{content.trackPill}</span>
            </div>

            {content.cardEyebrow && (
              <span className="featured-ai__card-eyebrow">{content.cardEyebrow}</span>
            )}
            <h3 className="featured-ai__card-title">{content.cardTitle}</h3>
            <p className="featured-ai__card-desc">{content.cardDescription}</p>

            <div className="featured-ai__tracks">
              {content.tracks.map((track) => {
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
            {content.pillarsHeading && (
              <p className="featured-ai__pillars-heading">{content.pillarsHeading}</p>
            )}
            <div className="featured-ai__pillars">
              {content.pillars.map((pillar) => (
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
