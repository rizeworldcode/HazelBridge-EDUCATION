import {
  SettingsGearIcon,
  TargetConcentricIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralSkillsTools.css';

/**
 * Capabilities grid (4x2 icon-top cards) paired with a centered row of tool pills.
 */
export default function DoctoralSkillsTools({ data, surface = true }) {
  return (
    <section
      className={`doc-skills ${surface ? '' : 'doc-skills--white'}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="doc-skills__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-skills__title">{data.title}</h2>
          <p className="doc-skills__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-skills__cards">
          {data.skills.map((skill) => (
            <article key={skill} className="doc-skills__card">
              <span className="doc-skills__card-icon">
                <TargetConcentricIcon />
              </span>
              <h3 className="doc-skills__card-label">{skill}</h3>
            </article>
          ))}
        </div>

        <div className="doc-skills__tools">
          {data.tools.map((tool) => (
            <span key={tool} className="doc-skills__tool-pill">
              <span className="doc-skills__tool-icon" aria-hidden="true">
                <SettingsGearIcon />
              </span>
              <span>{tool}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
