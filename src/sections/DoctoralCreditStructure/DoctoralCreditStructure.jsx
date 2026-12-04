import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralCreditStructure.css';

/**
 * 3- or 4-card credit hour distribution showcase with optional detailed course syllabus items.
 */
export default function DoctoralCreditStructure({
  eyebrow,
  title,
  subtitle,
  blocks,
  surface = false,
}) {
  const hasCourses = blocks.some((block) => block.courses?.length > 0);
  const gridClass = hasCourses
    ? 'doc-credits__grid doc-credits__grid--detailed'
    : blocks.length === 4
      ? 'doc-credits__grid doc-credits__grid--four'
      : 'doc-credits__grid';

  return (
    <section className={`doc-credits ${surface ? 'doc-credits--surface' : ''}`}>
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="doc-credits__header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading doc-credits__title">{title}</h2>
          <p className="doc-credits__subtitle">{subtitle}</p>
        </div>

        <div className={gridClass}>
          {blocks.map((block) => (
            <article
              key={block.label}
              className={`doc-credits__card ${
                hasCourses ? 'doc-credits__card--detailed' : ''
              }`}
            >
              <div className="doc-credits__top">
                <div className="doc-credits__num">{block.value}</div>
                <div>
                  <div className="doc-credits__unit">{block.unit || 'Credits'}</div>
                  <h3 className="doc-credits__label">{block.label}</h3>
                </div>
              </div>

              {block.courses?.length > 0 && (
                <ul className="doc-credits__courses">
                  {block.courses.map((course) => (
                    <li key={course.code} className="doc-credits__course-row">
                      <span className="doc-credits__course-code">{course.code}</span>
                      <span className="doc-credits__course-title">{course.title}</span>
                      <span className="doc-credits__course-cr">{course.credits}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
