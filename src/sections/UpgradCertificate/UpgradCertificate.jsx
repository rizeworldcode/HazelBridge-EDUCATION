import { RibbonAwardIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { getUniversityLogo } from '../../data/universityLogos';
import './UpgradCertificate.css';

/**
 * Dual-institute cream-gold certificate showcase combining award metadata
 * on the left with a miniature rendered completion certificate on the right.
 */
export default function UpgradCertificate({ data, surface = true }) {
  const { certificate } = data;

  return (
    <section
      className={`upgrad-cert ${surface ? '' : 'upgrad-cert--white'}`}
    >
      <CoralRibbonDecor variant="bottom-right" />
      <div className="container">
        <div className="upgrad-cert__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading upgrad-cert__title">{data.title}</h2>
          <p className="upgrad-cert__subtitle">{data.subtitle}</p>
        </div>

        <div className="upgrad-cert__frame">
          <div className="upgrad-cert__info">
            <span className="upgrad-cert__ribbon" aria-hidden="true">
              <RibbonAwardIcon />
            </span>
            <div className="upgrad-cert__kicker">
              {certificate.kicker || 'CERTIFICATE OF COMPLETION'}
            </div>
            <h3 className="upgrad-cert__prog-name">
              {certificate.programName || certificate.degree}
            </h3>
            <p className="upgrad-cert__partners">
              {certificate.partners || certificate.university}
            </p>
          </div>

          {certificate.certificateImage ? (
            <div className="upgrad-cert__image-card">
              <img
                src={certificate.certificateImage}
                alt={
                  certificate.certificateAlt ||
                  certificate.caption ||
                  `${certificate.programName || certificate.degree} sample certificate`
                }
                className="upgrad-cert__image"
                loading="lazy"
              />
            </div>
          ) : data.comingSoon || !certificate.shortProgram ? (
            <div className="upgrad-cert__coming">
              <span className="upgrad-cert__coming-badge" aria-hidden="true">
                <RibbonAwardIcon />
              </span>
              <h3 className="upgrad-cert__coming-title">
                {data.comingSoon?.title || 'Certificate Preview Coming Soon'}
              </h3>
              <p className="upgrad-cert__coming-desc">
                {data.comingSoon?.description ||
                  'An official sample certificate preview for this programme will be added shortly.'}
              </p>
            </div>
          ) : (
            <div
              className={`upgrad-cert__paper${certificate.singlePaper ? ' upgrad-cert__paper--waterloo' : ''}${certificate.paperVariant ? ` upgrad-cert__paper--${certificate.paperVariant}` : ''}`}
            >
            {certificate.watermark ? (
              <span className="upgrad-cert__watermark" aria-hidden="true">
                {certificate.watermark}
              </span>
            ) : null}

            {certificate.cornerRibbon ? (
              <span className="upgrad-cert__corner-ribbon" aria-hidden="true" />
            ) : null}

            {certificate.centerLogo ? (
              <div className="upgrad-cert__paper-center-brand">
                {getUniversityLogo(certificate.centerLogo, certificate.partners) ? (
                  <UniversityLogoImg
                    candidates={[certificate.centerLogo, certificate.partners]}
                    size="sm"
                  />
                ) : (
                  <>
                    <span className="upgrad-cert__center-logo">{certificate.centerLogo}</span>
                    {certificate.centerSubLogo ? (
                      <span className="upgrad-cert__center-sublogo">{certificate.centerSubLogo}</span>
                    ) : null}
                  </>
                )}
              </div>
            ) : (
              <div className="upgrad-cert__paper-logos">
                {getUniversityLogo(certificate.leftLogo) ? (
                  <UniversityLogoImg candidates={[certificate.leftLogo]} size="xs" />
                ) : (
                  <span className="upgrad-cert__logo-left">
                    {certificate.leftLogo}
                  </span>
                )}
                {getUniversityLogo(certificate.rightLogo) ? (
                  <UniversityLogoImg candidates={[certificate.rightLogo]} size="xs" />
                ) : (
                  <span className="upgrad-cert__logo-right">
                    {certificate.rightLogo}
                  </span>
                )}
              </div>
            )}

            <div className="upgrad-cert__line">This is to certify that</div>
            <div className="upgrad-cert__recipient">
              {certificate.recipientPlaceholder}
            </div>
            <div className="upgrad-cert__line">
              {certificate.completionLine || 'has successfully completed the'}
            </div>
            <div className="upgrad-cert__paper-prog">
              {certificate.shortProgram}
            </div>
            {certificate.jointText ? (
              <p className="upgrad-cert__joint-note">{certificate.jointText}</p>
            ) : null}
            {certificate.datePlaceholder ? (
              <div className="upgrad-cert__date">{certificate.datePlaceholder}</div>
            ) : null}

            <div
              className={`upgrad-cert__sigs${certificate.sealText ? ' upgrad-cert__sigs--with-seal' : certificate.signatories.length === 2 ? ' upgrad-cert__sigs--two' : ''}`}
            >
              {certificate.sealText ? (
                <>
                  <div className="upgrad-cert__sig">
                    <div className="upgrad-cert__sig-line" />
                    <div className="upgrad-cert__sig-name">{certificate.signatories[0]?.name}</div>
                    <div className="upgrad-cert__sig-role">{certificate.signatories[0]?.role}</div>
                  </div>
                  <div className="upgrad-cert__seal" aria-hidden="true">
                    <span className="upgrad-cert__seal-inner">{certificate.sealText}</span>
                  </div>
                  <div className="upgrad-cert__sig">
                    <div className="upgrad-cert__sig-line" />
                    <div className="upgrad-cert__sig-name">{certificate.signatories[1]?.name}</div>
                    <div className="upgrad-cert__sig-role">{certificate.signatories[1]?.role}</div>
                  </div>
                </>
              ) : (
                certificate.signatories.map((sig) => (
                  <div key={sig.name} className="upgrad-cert__sig">
                    <div className="upgrad-cert__sig-line" />
                    <div className="upgrad-cert__sig-name">{sig.name}</div>
                    <div className="upgrad-cert__sig-role">{sig.role}</div>
                  </div>
                ))
              )}
            </div>
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
