import { RibbonAwardIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradAccreditation.css';

function AccreditationBadge({ card }) {
  if (card.badgeIcon === 'ribbon') {
    return (
      <span className="upgrad-accred__emblem upgrad-accred__emblem--ribbon" aria-hidden="true">
        <RibbonAwardIcon />
      </span>
    );
  }

  const { badgeCode: code } = card;
  if (code === 'FR') {
    return (
      <span className="upgrad-accred__emblem upgrad-accred__emblem--fr" aria-hidden="true">
        <span className="upgrad-accred__flag">
          <span className="upgrad-accred__flag-blue" />
          <span className="upgrad-accred__flag-white" />
          <span className="upgrad-accred__flag-red" />
        </span>
      </span>
    );
  }

  return (
    <span
      className={`upgrad-accred__emblem upgrad-accred__emblem--${code.toLowerCase()}`}
      aria-hidden="true"
    >
      {code}
    </span>
  );
}

/**
 * Compact 3-column Global Recognition grid with small accreditation emblem tiles.
 */
export default function UpgradAccreditation({ data, surface = false }) {
  return (
    <section
      className={`upgrad-accred ${surface ? 'upgrad-accred--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="upgrad-accred__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-accred__title">{data.title}</h2>
          <p className="upgrad-accred__subtitle">{data.subtitle}</p>
        </div>

        <div className="upgrad-accred__grid">
          {data.cards.map((card) => (
            <article key={card.id} className="upgrad-accred__card">
              <AccreditationBadge card={card} />
              <div className="upgrad-accred__content">
                <h3 className="upgrad-accred__card-title">{card.title}</h3>
                <p className="upgrad-accred__card-desc">{card.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
