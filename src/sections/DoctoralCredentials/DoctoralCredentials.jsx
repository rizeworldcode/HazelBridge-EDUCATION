import {
  CheckCircleSmallIcon,
  RibbonAwardIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { getUniversityLogo } from '../../data/universityLogos';
import './DoctoralCredentials.css';

function TreeCrestIcon() {
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="18" r="11" stroke="currentColor" strokeWidth="1.6" />
      <path d="M24 12v22M24 22l-6-4M24 20l6-4M17 34h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function DiplomaCard({ certificate, showCaption = true }) {
  if (certificate.certificateImage) {
    return (
      <div className="doc-creds__diploma-wrap">
        <div className="doc-creds__image-frame">
          <img
            src={certificate.certificateImage}
            alt={
              certificate.certificateAlt ||
              certificate.caption ||
              `${certificate.university} sample certificate`
            }
            className="doc-creds__image"
            loading="lazy"
          />
        </div>
        {showCaption && <p className="doc-creds__caption">{certificate.caption}</p>}
      </div>
    );
  }

  return (
    <div className="doc-creds__diploma-wrap">
      <div className="doc-creds__diploma">
        <div className="doc-creds__watermark" aria-hidden="true">
          SAMPLE
        </div>

        <div className="doc-creds__diploma-meta">
          <span>{certificate.certNo}</span>
          <span>{certificate.date}</span>
        </div>

        <div className="doc-creds__gothic-uni">{certificate.university}</div>
        <div className="doc-creds__gothic-loc">{certificate.location}</div>

        <div className="doc-creds__crest">
          {getUniversityLogo(certificate.university) ? (
            <UniversityLogoImg candidates={[certificate.university]} size="sm" />
          ) : (
            <TreeCrestIcon />
          )}
        </div>

        <div className="doc-creds__confers">hereby confers upon</div>
        <div className="doc-creds__recipient">{certificate.recipient}</div>
        <div className="doc-creds__confers">
          {certificate.degreeLabel || 'the Degree of'}
        </div>
        <div className="doc-creds__degree">{certificate.degree}</div>

        <p className="doc-creds__fine">
          {certificate.conferralLine}
          <br />
          {certificate.dateLine}
        </p>

        <div className="doc-creds__diploma-footer">
          <div className="doc-creds__signatory">{certificate.leftSignatory}</div>
          <div className="doc-creds__seal">{certificate.sealText}</div>
          <div className="doc-creds__signatory">{certificate.rightSignatory}</div>
        </div>
      </div>

      <p className="doc-creds__caption">{certificate.caption}</p>
    </div>
  );
}

/**
 * Doctoral Credentials section featuring an official sample degree certificate
 * preview (single, side-by-side showcase, or coming-soon card) and included items.
 */
export default function DoctoralCredentials({
  data,
  surface = true,
  layout = 'default',
}) {
  const { certificate, certificates, comingSoon } = data;

  if (layout === 'split') {
    return (
      <section className={`doc-creds ${surface ? '' : 'doc-creds--white'}`}>
        <CoralRibbonDecor variant="top-left" />
        <div className="container doc-creds__split">
          <div className="doc-creds__split-media">
            {comingSoon ? (
              <div className="doc-creds__coming">
                <div className="doc-creds__coming-badge" aria-hidden="true">
                  <RibbonAwardIcon />
                </div>
                <h3 className="doc-creds__coming-title">{comingSoon.title}</h3>
                <p className="doc-creds__coming-desc">{comingSoon.description}</p>
              </div>
            ) : (
              <DiplomaCard certificate={certificate} showCaption={false} />
            )}
          </div>
          <div className="doc-creds__split-body">
            <span className="eyebrow">{data.eyebrow}</span>
            <h2 className="section-heading doc-creds__title">{data.title}</h2>
            <p className="doc-creds__subtitle doc-creds__subtitle--left">
              {data.subtitle}
            </p>
            {data.itemsTitle && (
              <h3 className="doc-creds__items-heading">{data.itemsTitle}</h3>
            )}
            {data.items?.length > 0 && (
              <div className="doc-creds__split-items">
                {data.items.map((item) => {
                  const isObj = typeof item === 'object' && item !== null;
                  return (
                    <article
                      key={isObj ? item.title : item}
                      className="doc-creds__split-item"
                    >
                      <h4 className="doc-creds__item-title">
                        {isObj ? item.title : item}
                      </h4>
                      {isObj && item.description && (
                        <p className="doc-creds__item-desc">{item.description}</p>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
            {comingSoon?.includes?.length > 0 && (
              <div className="doc-creds__includes doc-creds__includes--split">
                <div className="doc-creds__includes-title doc-creds__includes-title--left">
                  {comingSoon.includesTitle || 'Certificate Details'}
                </div>
                <div className="doc-creds__includes-grid">
                  {comingSoon.includes.map((entry) => (
                    <div key={entry} className="doc-creds__includes-item">
                      <span className="doc-creds__includes-icon">
                        <CheckCircleSmallIcon />
                      </span>
                      <span>{entry}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {certificate?.caption && !comingSoon && (
              <p className="doc-creds__caption doc-creds__caption--left">
                {certificate.caption}
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={`doc-creds ${surface ? '' : 'doc-creds--white'}`}>
      <CoralRibbonDecor variant="top-left" />
      <div className="container">
        <div className="doc-creds__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-creds__title">{data.title}</h2>
          <p className="doc-creds__subtitle">{data.subtitle}</p>
        </div>

        {comingSoon ? (
          <div className="doc-creds__coming-wrap">
            <div className="doc-creds__coming">
              <div className="doc-creds__coming-badge" aria-hidden="true">
                <RibbonAwardIcon />
              </div>
              <h3 className="doc-creds__coming-title">{comingSoon.title}</h3>
              <p className="doc-creds__coming-desc">{comingSoon.description}</p>

              {comingSoon.includes?.length > 0 && (
                <div className="doc-creds__includes">
                  <div className="doc-creds__includes-title">
                    {comingSoon.includesTitle || 'Certificate Includes'}
                  </div>
                  <div className="doc-creds__includes-grid">
                    {comingSoon.includes.map((entry) => (
                      <div key={entry} className="doc-creds__includes-item">
                        <span className="doc-creds__includes-icon">
                          <CheckCircleSmallIcon />
                        </span>
                        <span>{entry}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : certificates?.length > 0 ? (
          <div className="doc-creds__diploma-grid">
            {certificates.map((cert) => (
              <DiplomaCard key={cert.caption || cert.university} certificate={cert} />
            ))}
          </div>
        ) : (
          <DiplomaCard certificate={certificate} />
        )}

        {data.items?.length > 0 && (
          <div className="doc-creds__grid">
            {data.items.map((item) => {
              const isObject = typeof item === 'object' && item !== null;
              if (isObject) {
                return (
                  <article
                    key={item.title}
                    className="doc-creds__item doc-creds__item--detailed"
                  >
                    <h3 className="doc-creds__item-title">{item.title}</h3>
                    <p className="doc-creds__item-desc">{item.description}</p>
                  </article>
                );
              }
              return (
                <div key={item} className="doc-creds__item">
                  {item}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
