import { FolderIcon, TrophyIcon, UserSingleIcon } from '../../components/Icons/Icons';
import { AI_CREDENTIALS } from '../../data/agenticAiData';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiCredentials.css';

const CREDENTIAL_ICONS = {
  trophy: TrophyIcon,
  folder: FolderIcon,
  user: UserSingleIcon,
};

/**
 * Reusable three-card showcase detailing programme graduate credentials.
 */
export default function AiCredentials({
  subtitle = 'Three distinct credentials that demonstrate your skill, practical experience, and career readiness.',
  credentials = AI_CREDENTIALS,
}) {
  return (
    <section className="ai-credentials">
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="ai-credentials__header">
          <span className="eyebrow">PROGRAMME CREDENTIALS</span>
          <h2 className="section-heading ai-credentials__title">
            What You Graduate With
          </h2>
          <p className="ai-credentials__subtitle">{subtitle}</p>
        </div>

        <div className="ai-credentials__grid">
          {credentials.map((item) => {
            const IconComponent = CREDENTIAL_ICONS[item.icon] || TrophyIcon;
            return (
              <article
                key={item.id}
                className={`ai-credentials__card ai-credentials__card--${item.tone}`}
              >
                <span className={`ai-credentials__icon ai-credentials__icon--${item.tone}`}>
                  <IconComponent />
                </span>
                <div className="ai-credentials__pill-wrap">
                  <span className={`ai-credentials__pill ai-credentials__pill--${item.tone}`}>
                    {item.pill}
                  </span>
                </div>
                <h3 className="ai-credentials__card-title">{item.title}</h3>
                <div className="ai-credentials__issuer">{item.issuer}</div>
                <p className="ai-credentials__desc">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
