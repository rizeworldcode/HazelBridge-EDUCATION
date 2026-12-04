import { useState } from 'react';
import {
  CheckCircleSmallIcon,
  ChevronDownIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradCurriculum.css';

/**
 * Interactive timeline accordion showcasing sequential programme modules
 * with institute tags, weekly durations, learning bullets, and deliverables.
 */
export default function UpgradCurriculum({ data, surface = false }) {
  const [openId, setOpenId] = useState(
    data.defaultClosed ? null : data.modules[0]?.id || null,
  );

  const toggleModule = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      className={`upgrad-curr ${surface ? 'upgrad-curr--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="upgrad-curr__header">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="section-heading upgrad-curr__title">{data.title}</h2>
          <p className="upgrad-curr__subtitle">{data.subtitle}</p>
        </div>

        <div className="upgrad-curr__timeline">
          {data.modules.map((mod) => {
            const isOpen = openId === mod.id;
            return (
              <div key={mod.id} className="upgrad-curr__row">
                <div className="upgrad-curr__rail" aria-hidden="true">
                  <span
                    className={`upgrad-curr__dot ${
                      isOpen ? 'upgrad-curr__dot--active' : ''
                    }`}
                  />
                  <span className="upgrad-curr__stem" />
                </div>

                <div
                  className={`upgrad-curr__card ${
                    isOpen ? 'upgrad-curr__card--open' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="upgrad-curr__trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleModule(mod.id)}
                  >
                    <div>
                      {(mod.tag || mod.duration) && (
                        <div className="upgrad-curr__meta">
                          {mod.tag && (
                            <span className="upgrad-curr__pill">{mod.tag}</span>
                          )}
                          {mod.duration && (
                            <span className="upgrad-curr__weeks">
                              {mod.duration}
                            </span>
                          )}
                        </div>
                      )}
                      <h3 className="upgrad-curr__mod-title">{mod.title}</h3>
                    </div>

                    <span className="upgrad-curr__chevron">
                      <ChevronDownIcon />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="upgrad-curr__body">
                      {mod.outcomes?.length > 0 && (
                        <ul className="upgrad-curr__list">
                          {mod.outcomes.map((outcome) => (
                            <li key={outcome} className="upgrad-curr__item">
                              <span className="upgrad-curr__check">
                                <CheckCircleSmallIcon />
                              </span>
                              <span>{outcome}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {mod.deliverable && (
                        <div className="upgrad-curr__deliverable">
                          {mod.deliverable}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
