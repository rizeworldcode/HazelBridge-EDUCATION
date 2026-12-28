import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralModelComparison.css';

/**
 * Private Swiss business school comparison table and institutional overview card.
 */
export default function DoctoralModelComparison({ data }) {
  return (
    <section className="doc-model">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="doc-model__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-model__title">{data.title}</h2>
          <p className="doc-model__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-model__compare">
          <div className="doc-model__col">
            <h3 className="doc-model__col-title">{data.publicTitle}</h3>
            <div className="doc-model__rows">
              {data.rows.map((row) => (
                <div key={row.aspect}>
                  <div className="doc-model__row-label">
                    {row.publicAspect || row.aspect}
                  </div>
                  <p className="doc-model__row-val">{row.publicVal}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="doc-model__col doc-model__col--dark">
            <h3 className="doc-model__col-title">{data.dunsterTitle}</h3>
            <div className="doc-model__rows">
              {data.rows.map((row) => (
                <div key={row.aspect}>
                  <div className="doc-model__row-label">
                    {row.dunsterAspect || row.aspect}
                  </div>
                  <p className="doc-model__row-val">{row.dunsterVal}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="doc-model__autonomy">
          {data.autonomyNote}
          {data.closingBrandLine && (
            <span className="doc-model__brand-line">{data.closingBrandLine}</span>
          )}
        </p>

        <div className="doc-model__about">
          <div>
            <span className="eyebrow">{data.aboutEyebrow}</span>
            <h3 className="section-heading doc-model__about-title">{data.aboutTitle}</h3>
            <div className="doc-model__about-paras">
              {data.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="doc-model__about-text">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="doc-model__about-stats">
            {data.aboutStats.map((stat) => (
              <div key={stat.label} className="doc-model__stat-card">
                <div className="doc-model__stat-val">{stat.value}</div>
                <div className="doc-model__stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
