import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import Faq from '../sections/Faq/Faq';
import UpgradAccreditation from '../sections/UpgradAccreditation/UpgradAccreditation';
import UpgradAudienceCarousel from '../sections/UpgradAudienceCarousel/UpgradAudienceCarousel';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import UpgradCurriculum from '../sections/UpgradCurriculum/UpgradCurriculum';
import UpgradDeepDive from '../sections/UpgradDeepDive/UpgradDeepDive';
import UpgradHero from '../sections/UpgradHero/UpgradHero';
import UpgradHighlights from '../sections/UpgradHighlights/UpgradHighlights';
import {
  ESGCI_DBA_ACCREDITATION,
  ESGCI_DBA_AUDIENCE,
  ESGCI_DBA_CERTIFICATE,
  ESGCI_DBA_CURRICULUM,
  ESGCI_DBA_DEEP_DIVE,
  ESGCI_DBA_EXPERTS,
  ESGCI_DBA_FAQS,
  ESGCI_DBA_HERO,
  ESGCI_DBA_HIGHLIGHTS,
  ESGCI_DBA_HOW_TO_APPLY,
  ESGCI_DBA_LEARNERS,
  ESGCI_DBA_MENTORS,
  ESGCI_DBA_SUPERVISORS,
} from '../data/esgciDbaData';

/**
 * ESGCI, Paris Doctorate of Business Administration (DBA) page.
 */
export default function EsgciDbaPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={ESGCI_DBA_HERO} />

        <UpgradCertificate data={ESGCI_DBA_CERTIFICATE} surface={false} />

        <UpgradHighlights data={ESGCI_DBA_HIGHLIGHTS} surface={true} />

        <UpgradAccreditation data={ESGCI_DBA_ACCREDITATION} surface={false} />

        <UpgradAudienceCarousel
          data={ESGCI_DBA_AUDIENCE}
          surface={true}
          cardVariant="photo-top"
        />

        <UpgradCurriculum data={ESGCI_DBA_CURRICULUM} surface={false} />

        <UpgradAudienceCarousel
          data={ESGCI_DBA_MENTORS}
          surface={true}
          cardVariant="mentor"
        />

        <UpgradAudienceCarousel
          data={ESGCI_DBA_SUPERVISORS}
          surface={false}
          cardVariant="mentor"
        />

        <UpgradAudienceCarousel
          data={ESGCI_DBA_EXPERTS}
          surface={true}
          cardVariant="mentor"
        />

        <DoctoralStepGrid
          data={ESGCI_DBA_HOW_TO_APPLY}
          surface={false}
          columns={3}
          vertical={true}
        />

        <UpgradDeepDive data={ESGCI_DBA_DEEP_DIVE} surface={true} />

        <UpgradAudienceCarousel
          data={ESGCI_DBA_LEARNERS}
          surface={false}
          cardVariant="mentor"
        />

        <AcademicGuidanceBanner
          white={true}
          eyebrow=""
          title="Ready to take the next step?"
          subtitle="Download the full brochure or apply to reserve your seat."
          primaryLabel="Apply Now"
          showArrow={false}
          secondaryLabel="Enquire Now"
        />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={ESGCI_DBA_FAQS}
          surface={true}
        />

        <AiAdviserCta
          eyebrow="HAZELBRIDGE EDUCATION × UPGRAD"
          title="Ready to Advance Your Leadership?"
          subtitle="Speak with a HazelBridge Education adviser for honest, personalised guidance on programme fit, eligibility, and your enrolment path."
          primaryLabel="Apply Now"
          secondaryLabel="Enquire Now"
          whiteSecondary={true}
          bottomLinkLabel="Explore All Programmes"
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
