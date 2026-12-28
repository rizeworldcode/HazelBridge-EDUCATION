import { ArrowRightIcon, GlobeIcon } from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAccreditationsSummary.css';

/**
 * Multi-tier accreditation summary combining Recognized By badges, detailed
 * "What These Mean" cards, and a "Why This Matters" key-metrics callout.
 */
export default function DoctoralAccreditationsSummary({ data, surface = false }) {
  const { navigate } = useRouter();

  return (
    <section
      className={`doc-accred-sum ${surface ? 'doc-accred-sum--surface' : ''}`}
    >
      <CoralRibbonDecor variant="top-right" />
      <div className="container doc-accred-sum__inner">
        <div className="doc-accred-sum__head">
          {data.eyebrow && <span className="eyebrow">{data.eyebrow}</span>}
          <h2 className="doc-accred-sum__title">{data.title}</h2>
          <p className="doc-accred-sum__subtitle">{data.subtitle}</p>
        </div>

        <div className="doc-accred-sum__block">
          <h3 className="doc-accred-sum__subhead">{data.recognizedTitle}</h3>
          <div
            className={`doc-accred-sum__badges ${
              data.recognizedBy.length === 2 ? 'doc-accred-sum__badges--two' : ''
            }`}
          >
            {data.recognizedBy.map((item) => (
              <div key={item.id} className="doc-accred-sum__badge-card">
                <div className="doc-accred-sum__badge-code">{item.code}</div>
                <div className="doc-accred-sum__badge-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="doc-accred-sum__block">
          <h3 className="doc-accred-sum__subhead">{data.meaningTitle}</h3>
          <div className="doc-accred-sum__meanings">
            {data.meanings.map((item) => (
              <article key={item.id} className="doc-accred-sum__meaning-card">
                <div className="doc-accred-sum__meaning-top">
                  <span className="doc-accred-sum__mono">{item.monogram}</span>
                  <div>
                    <h4 className="doc-accred-sum__meaning-name">
                      {item.name}
                    </h4>
                    <div className="doc-accred-sum__scope">
                      <GlobeIcon />
                      <span>{item.scope}</span>
                    </div>
                  </div>
                </div>
                <p className="doc-accred-sum__meaning-desc">
                  {item.description}
                </p>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="doc-accred-sum__learn"
                  >
                    <span>{item.buttonLabel || 'Learn More'}</span>
                    <ArrowRightIcon />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="doc-accred-sum__learn"
                    onClick={() => navigate('contact', '#consultation-form')}
                  >
                    <span>{item.buttonLabel || 'Learn More'}</span>
                    <ArrowRightIcon />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="doc-accred-sum__why">
          {data.whyEyebrow && (
            <span className="eyebrow doc-accred-sum__why-eyebrow">
              {data.whyEyebrow}
            </span>
          )}
          <h3 className="doc-accred-sum__why-title">{data.whyTitle}</h3>
          {data.whySubtitle && (
            <p className="doc-accred-sum__why-subtitle">{data.whySubtitle}</p>
          )}
          <div className="doc-accred-sum__stats">
            {data.whyStats.map((stat) => (
              <div key={stat.id || stat.label || stat.value}>
                <div className="doc-accred-sum__stat-val">{stat.value}</div>
                {stat.label && (
                  <div className="doc-accred-sum__stat-label">{stat.label}</div>
                )}
                {stat.description && (
                  <p className="doc-accred-sum__stat-desc">
                    {stat.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
