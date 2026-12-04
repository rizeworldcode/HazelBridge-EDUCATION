import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAdmissionsFees.css';

/**
 * Comprehensive Admissions, Entry Criteria, Application Checklist,
 * 6-step Enrolment Roadmap, and Tuition & Funding overview section.
 */
export default function DoctoralAdmissionsFees({
  data,
  feesTitle,
  hideFeesCard = false,
  surface = true,
}) {
  const feeStats = data.fees.stats || [
    { label: data.fees.totalLabel, value: data.fees.totalValue },
    { label: data.fees.perCreditLabel, value: data.fees.perCreditValue },
  ];

  return (
    <section
      className={`doc-adm ${surface ? '' : 'doc-adm--white'}`}
    >
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="doc-adm__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-adm__title">{data.title}</h2>
          <p className="doc-adm__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-adm__criteria-grid">
          {data.criteria.map((item) => (
            <article key={item.id} className="doc-adm__criterion-card">
              <span className="doc-adm__criterion-label">{item.label}</span>
              <p className="doc-adm__criterion-text">{item.text}</p>
            </article>
          ))}
        </div>

        {hideFeesCard ? (
          <div className="doc-adm__two-cards">
            <div className="doc-adm__submit-card">
              <h3 className="doc-adm__card-heading">{data.submitTitle}</h3>
              <ul className="doc-adm__checklist doc-adm__checklist--tight">
                {data.submitItems.map((item) => (
                  <li key={item} className="doc-adm__check-item">
                    <span className="doc-adm__check-icon">
                      <CheckCircleSmallIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {data.directEntryTitle && (
              <div className="doc-adm__submit-card">
                <h3 className="doc-adm__card-heading">{data.directEntryTitle}</h3>
                <p className="doc-adm__direct-text">{data.directEntryText}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="doc-adm__split">
            <div className="doc-adm__submit-card">
              <h3 className="doc-adm__card-heading">{data.submitTitle}</h3>
              <ul className="doc-adm__checklist">
                {data.submitItems.map((item) => (
                  <li key={item} className="doc-adm__check-item">
                    <span className="doc-adm__check-icon">
                      <CheckCircleSmallIcon />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {data.directEntryTitle && (
                <div className="doc-adm__direct-box">
                  <h4 className="doc-adm__direct-title">
                    {data.directEntryTitle}
                  </h4>
                  <p className="doc-adm__direct-text">{data.directEntryText}</p>
                </div>
              )}
            </div>

            <aside className="doc-adm__fees-card">
              <span className="eyebrow doc-adm__fees-eyebrow">
                {data.fees.eyebrow}
              </span>
              <h3 className="section-heading doc-adm__fees-title">
                {feesTitle || data.fees.title}
              </h3>
              <p className="doc-adm__fees-sub">{data.fees.subtitle}</p>

              <div className="doc-adm__fee-stats">
                {feeStats.map((stat) => (
                  <div key={stat.label} className="doc-adm__fee-box">
                    <div className="doc-adm__fee-label">{stat.label}</div>
                    <div className="doc-adm__fee-val">{stat.value}</div>
                  </div>
                ))}
              </div>

              <div className="doc-adm__support-label">
                {data.fees.supportTitle}
              </div>
              <div className="doc-adm__support-pills">
                {data.fees.supportItems.map((item) => (
                  <span key={item} className="doc-adm__support-pill">
                    {item}
                  </span>
                ))}
              </div>
            </aside>
          </div>
        )}

        <div className="doc-adm__apply-wrap">
          <h3
            className={`section-heading doc-adm__apply-title ${
              hideFeesCard ? 'doc-adm__apply-title--left' : ''
            }`}
          >
            {data.howToApplyTitle}
          </h3>
          <div
            className={`doc-adm__apply-grid ${
              data.applySteps.length === 4 ? 'doc-adm__apply-grid--four' : ''
            }`}
          >
            {data.applySteps.map((step) => (
              <article key={step.step} className="doc-adm__step-card">
                <span className="doc-adm__step-num">{step.step}</span>
                <h4 className="doc-adm__step-title">{step.title}</h4>
                <p className="doc-adm__step-desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
