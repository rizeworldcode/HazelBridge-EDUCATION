import { useState } from 'react';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BotIcon,
  BuildingIcon,
  GraduationCapIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import campusPhoto from '../../assets/kennedy-phd-campus.jpg';
import { useRouter } from '../../context/useRouter';
import { isPagePaused } from '../../data/pausedPages';
import { PROGRAMS_LIST } from '../../data/programsData';
import './Programs.css';

const PROGRAM_ICONS = {
  bot: BotIcon,
  cap: GraduationCapIcon,
  ribbon: RibbonAwardIcon,
  badge: BadgeCheckIcon,
  building: BuildingIcon,
};

const PROGRAM_ROUTES = {
  'ai-automation': 'agentic-ai',
  'corporate-training': 'corporate-training',
  'doctoral-programs': 'all-dba',
  'honorary-recognition': 'honorary-overview',
  'executive-certifications': 'ai-business-leaders',
};

/**
 * Programs showcase: left-aligned editorial header, sticky rounded campus photo
 * framed over a coral wave graphic, and an interactive accordion list on the right.
 */
export default function Programs() {
  const { navigate } = useRouter();
  const visiblePrograms = PROGRAMS_LIST.filter(
    (program) => !isPagePaused(PROGRAM_ROUTES[program.id]),
  );
  const [openId, setOpenId] = useState(visiblePrograms[0]?.id || null);

  const toggleRow = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="programs" className="programs">
      <div className="container">
        <div className="programs__header">
          <span className="eyebrow">LEARNING &amp; CAREER OPTIONS</span>
          <h2 className="section-heading programs__title">
            Find the Right Learning Path for Your Next Career Move
          </h2>
          <p className="programs__subtitle">
            Explore learning opportunities that help professionals build new skills, improve their
            knowledge and move towards their future goals. From AI education to doctoral admission
            guidance, HazelBridge helps you explore suitable options through its academic partners.
          </p>
        </div>

        <div className="programs__split">
          <div className="programs__media-col">
            <CoralRibbonDecor variant="programs" />
            <div className="programs__dot-decor" aria-hidden="true" />
            <div className="programs__photo-wrap">
              <img
                src={campusPhoto}
                alt="HazelBridge academic pathways and campus showcase"
                className="programs__photo"
              />
            </div>
          </div>

          <div className="programs__accordion-col">
            <div className="programs__list">
              {visiblePrograms.map((program) => {
                const isOpen = openId === program.id;
                const IconComponent = PROGRAM_ICONS[program.icon] || BadgeCheckIcon;
                const targetPage = PROGRAM_ROUTES[program.id];

                return (
                  <div
                    key={program.id}
                    className={`programs__row ${isOpen ? 'programs__row--open' : ''}`}
                  >
                    <button
                      type="button"
                      className="programs__row-trigger"
                      aria-expanded={isOpen}
                      onClick={() => toggleRow(program.id)}
                    >
                      <span className="programs__row-title-wrap">
                        <span className="programs__row-icon">
                          <IconComponent />
                        </span>
                        <span className="programs__row-title">{program.title}</span>
                      </span>

                      <span className="programs__row-toggle" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="programs__row-panel">
                        <p className="programs__card-desc">{program.description}</p>
                        <a
                          href={program.href}
                          className="programs__card-link"
                          onClick={(event) => {
                            if (targetPage) {
                              event.preventDefault();
                              navigate(targetPage);
                            }
                          }}
                        >
                          <span>{program.cta}</span>
                          <ArrowRightIcon />
                        </a>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="programs__cta-wrap">
              <a
                href="/doctoral/dba"
                className="programs__split-btn"
                onClick={(event) => {
                  event.preventDefault();
                  navigate('all-dba');
                }}
              >
                <span>View Doctoral Options</span>
                <span className="programs__split-arrow" aria-hidden="true">
                  <ArrowRightIcon />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
