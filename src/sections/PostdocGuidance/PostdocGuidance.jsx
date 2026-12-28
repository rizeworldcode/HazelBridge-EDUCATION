import { CheckCircleSmallIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { useRouter } from '../../context/useRouter';
import './PostdocGuidance.css';

/**
 * Centered single-card institutional partnership matching notice.
 */
export default function PostdocGuidance({
  data,
  sectionId = 'postdoc-universities',
  surface = true,
  showButton = false,
}) {
  const { navigate } = useRouter();

  return (
    <section
      id={sectionId}
      className={`postdoc-guide ${surface ? '' : 'postdoc-guide--white'}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="postdoc-guide__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading postdoc-guide__title">{data.title}</h2>
          <p className="postdoc-guide__subtitle">{data.subtitle}</p>
        </div>

        <div className="postdoc-guide__card">
          <span className="postdoc-guide__icon" aria-hidden="true">
            <CheckCircleSmallIcon />
          </span>
          <h3 className="postdoc-guide__card-title">{data.cardTitle}</h3>
          <p className="postdoc-guide__card-desc">{data.cardDescription}</p>
          {showButton && data.ctaLabel && (
            <button
              type="button"
              className="btn-primary postdoc-guide__btn"
              onClick={() => navigate('contact', '#consultation-form')}
            >
              {data.ctaLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
