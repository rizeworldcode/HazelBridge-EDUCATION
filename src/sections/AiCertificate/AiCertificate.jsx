import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './AiCertificate.css';

/**
 * Reusable Sample Certificate of Completion preview card.
 */
export default function AiCertificate({
  programmeName = 'Agentic AI & Automation Mastery',
  certificateCourse = '4 Months Professional Agentic AI & Automation Mastery',
}) {
  return (
    <section className="ai-certificate">
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="ai-certificate__header">
          <span className="eyebrow ai-certificate__eyebrow">SAMPLE CERTIFICATE</span>
          <h2 className="section-heading ai-certificate__title">
            Certificate of Completion
          </h2>
          <p className="ai-certificate__subtitle">
            Upon successful completion of the {programmeName} programme, graduates receive an
            official HazelBridge Education Certificate of Completion.
          </p>
        </div>

        <div className="ai-certificate__frame">
          <div className="ai-certificate__meta-top">
            <div>Certificate ID: 20250418266</div>
            <div>Issued On: 18/04/2025</div>
          </div>

          <div className="ai-certificate__brand">
            <span className="ai-certificate__logo-card">
              <img
                src="/HazelBridge%20Education%20Logo.png"
                alt="HazelBridge EDUCATION"
                className="ai-certificate__logo-img"
              />
            </span>
          </div>

          <h3 className="ai-certificate__heading">CERTIFICATE</h3>
          <div className="ai-certificate__subheading">OF COMPLETION</div>

          <div className="ai-certificate__ack">THIS IS TO ACKNOWLEDGE THAT</div>
          <div className="ai-certificate__name-pill">JOHN DOE</div>

          <p className="ai-certificate__body">
            has successfully completed the
            <br />
            <strong>&ldquo;{certificateCourse}&rdquo;</strong>
            <br />
            training program by HazelBridge Education
          </p>

          <div className="ai-certificate__footer">
            <div className="ai-certificate__sign-left">
              <div className="ai-certificate__sign-val">18/04/2025</div>
              <div className="ai-certificate__sign-label">Date of Issue</div>
            </div>

            <div className="ai-certificate__seal" aria-hidden="true">
              HazelBridge
            </div>

            <div className="ai-certificate__sign-right">
              <div className="ai-certificate__sign-val">SHISHIR SINGH</div>
              <div className="ai-certificate__sign-label">Founder &amp; CEO</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
