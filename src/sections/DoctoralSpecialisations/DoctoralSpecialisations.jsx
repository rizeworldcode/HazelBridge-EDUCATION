import { RibbonAwardIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralSpecialisations.css';

/**
 * Grid of doctoral research specialisation areas or honorary recognition fields.
 */
export default function DoctoralSpecialisations({
  data,
  columns = 4,
  surface = true,
  showGoldIcon = false,
}) {
  const gridClass =
    columns === 3
      ? 'doc-specs__grid--three'
      : columns === 5
        ? 'doc-specs__grid--five'
        : '';

  return (
    <section className={`doc-specs ${surface ? '' : 'doc-specs--white'}`}>
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="doc-specs__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-specs__title">{data.title}</h2>
          <p className="doc-specs__subtitle">{data.subtitle}</p>
        </div>

        <div className={`doc-specs__grid ${gridClass}`}>
          {data.items.map((item) => (
            <div
              key={item}
              className={`doc-specs__card ${
                showGoldIcon ? 'doc-specs__card--icon' : ''
              }`}
            >
              {showGoldIcon && (
                <span className="doc-specs__gold-icon" aria-hidden="true">
                  <RibbonAwardIcon />
                </span>
              )}
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
