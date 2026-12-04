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
  SSBM_DBA_ACCREDITATION,
  SSBM_DBA_AUDIENCE,
  SSBM_DBA_CERTIFICATE,
  SSBM_DBA_CURRICULUM,
  SSBM_DBA_DEEP_DIVE,
  SSBM_DBA_FAQS,
  SSBM_DBA_HERO,
  SSBM_DBA_HIGHLIGHTS,
  SSBM_DBA_HOW_TO_APPLY,
  SSBM_DBA_MENTORS,
} from '../data/ssbmDbaData';

/**
 * Swiss School of Business and Management (SSBM) Global DBA page.
 */
export default function SsbmDbaPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={SSBM_DBA_HERO} />

        <UpgradCertificate data={SSBM_DBA_CERTIFICATE} surface={false} />

        <UpgradHighlights data={SSBM_DBA_HIGHLIGHTS} surface={true} />

        <UpgradAccreditation data={SSBM_DBA_ACCREDITATION} surface={false} />

        <UpgradAudienceCarousel
          data={SSBM_DBA_AUDIENCE}
          surface={true}
          cardVariant="photo-top"
        />

        <UpgradCurriculum data={SSBM_DBA_CURRICULUM} surface={false} />

        <UpgradAudienceCarousel
          data={SSBM_DBA_MENTORS}
          surface={true}
          cardVariant="mentor"
        />

        <AcademicGuidanceBanner
          eyebrow=""
          title="Ready to take the next step?"
          subtitle="Download the full brochure or apply to reserve your seat."
          primaryLabel="Apply Now"
          showArrow={false}
          secondaryLabel="Enquire Now"
        />

        <DoctoralStepGrid
          data={SSBM_DBA_HOW_TO_APPLY}
          surface={false}
          columns={3}
          vertical={true}
        />

        <UpgradDeepDive data={SSBM_DBA_DEEP_DIVE} surface={true} />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={SSBM_DBA_FAQS}
          surface={false}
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
