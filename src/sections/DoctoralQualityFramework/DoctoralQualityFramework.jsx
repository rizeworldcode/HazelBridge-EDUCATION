import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralQualityFramework.css';

/**
 * Tiered accreditation standing, optional other affiliations,
 * Global Quality Framework cards, and Industry & Professional Ecosystem affiliations.
 */
export default function DoctoralQualityFramework({ data }) {
  return (
    <section className="doc-quality">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-quality__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-quality__title">{data.title}</h2>
          <p className="doc-quality__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-quality__group-label">{data.flagshipTitle}</div>
        <div className="doc-quality__flagship">
          {data.flagship.map((item) => (
            <article
              key={item.id}
              className="doc-quality__card doc-quality__card--featured"
            >
              <h3 className="doc-quality__card-title">{item.name}</h3>
              <p className="doc-quality__card-desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="doc-quality__group-label">{data.candidacyTitle}</div>
        <div className="doc-quality__candidacy">
          {data.candidacy.map((item) => (
            <article key={item.id} className="doc-quality__card">
              <h3 className="doc-quality__card-title">{item.name}</h3>
              <p className="doc-quality__card-desc">{item.description}</p>
            </article>
          ))}
        </div>

        {data.otherAffiliations?.length > 0 && (
          <>
            <div className="doc-quality__group-label doc-quality__group-label--spaced">
              {data.otherTitle}
            </div>
            <div className="doc-quality__other-grid">
              {data.otherAffiliations.map((item) => (
                <article key={item.id} className="doc-quality__card">
                  <h3 className="doc-quality__card-title">{item.name}</h3>
                  <p className="doc-quality__card-desc">{item.description}</p>
                </article>
              ))}
            </div>
          </>
        )}

        <div className="doc-quality__block">
          <div className="doc-quality__subhead">
            <span className="eyebrow">{data.frameworkEyebrow}</span>
            <h3 className="section-heading doc-quality__subtitle-sm">
              {data.frameworkTitle}
            </h3>
            <p className="doc-quality__subtitle">{data.frameworkSubtitle}</p>
          </div>

          <div className="doc-quality__framework-grid">
            {data.frameworkCards.map((card) => (
              <article key={card.id} className="doc-quality__fw-card">
                <span className="doc-quality__badge">{card.badge}</span>
                <h4 className="doc-quality__card-title">{card.title}</h4>
                <p className="doc-quality__card-desc">{card.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="doc-quality__block">
          <div className="doc-quality__subhead">
            <span className="eyebrow">{data.ecosystemEyebrow}</span>
            <h3 className="section-heading doc-quality__subtitle-sm">
              {data.ecosystemTitle}
            </h3>
            <p className="doc-quality__subtitle">{data.ecosystemSubtitle}</p>
          </div>

          <div className="doc-quality__ecosystem-grid">
            {data.affiliations.map((item) => (
              <article key={item.id} className="doc-quality__eco-card">
                <span className="doc-quality__eco-code">{item.code}</span>
                <h4 className="doc-quality__eco-name">{item.name}</h4>
                {item.title && (
                  <p className="doc-quality__eco-title">{item.title}</p>
                )}
                <p className="doc-quality__card-desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
