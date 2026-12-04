import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralThemeGrid.css';

/**
 * Two-column specialisation grid displaying research theme chips and target industries.
 */
export default function DoctoralThemeGrid({
  data,
  surface = true,
  columns = 2,
}) {
  return (
    <section className={`doc-themes ${surface ? '' : 'doc-themes--white'}`}>
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="doc-themes__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-themes__title">{data.title}</h2>
          <p className="doc-themes__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`doc-themes__grid ${
            columns === 3 ? 'doc-themes__grid--three' : ''
          }`}
        >
          {data.cards.map((card) => (
            <article key={card.id} className="doc-themes__card">
              <h3 className="doc-themes__card-title">{card.title}</h3>
              <p className="doc-themes__card-desc">{card.description}</p>

              <div className="doc-themes__group">
                <div className="doc-themes__label">
                  {data.themesLabel || 'RESEARCH THEMES'}
                </div>
                <div className="doc-themes__pills">
                  {card.themes.map((theme) => (
                    <span key={theme} className="doc-themes__pill">
                      {theme}
                    </span>
                  ))}
                </div>
              </div>

              <div className="doc-themes__group">
                <div className="doc-themes__label">
                  {data.industriesLabel || 'INDUSTRIES'}
                </div>
                <div className="doc-themes__pills">
                  {card.industries.map((industry) => (
                    <span
                      key={industry}
                      className="doc-themes__pill doc-themes__pill--industry"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
