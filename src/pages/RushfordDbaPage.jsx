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
import UpgradLearningPath from '../sections/UpgradLearningPath/UpgradLearningPath';
import {
  RUSHFORD_DBA_ACCREDITATION,
  RUSHFORD_DBA_ALUMNI,
  RUSHFORD_DBA_AUDIENCE,
  RUSHFORD_DBA_CERTIFICATE,
  RUSHFORD_DBA_CURRICULUM,
  RUSHFORD_DBA_DEEP_DIVE,
  RUSHFORD_DBA_FAQS,
  RUSHFORD_DBA_HERO,
  RUSHFORD_DBA_HIGHLIGHTS,
  RUSHFORD_DBA_HOW_TO_APPLY,
  RUSHFORD_DBA_LEARNING_PATH,
  RUSHFORD_DBA_MENTORS,
} from '../data/rushfordDbaData';

/**
 * Rushford Business School, Switzerland Doctor of Business Administration (DBA) page.
 */
export default function RushfordDbaPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={RUSHFORD_DBA_HERO} />

        <UpgradCertificate data={RUSHFORD_DBA_CERTIFICATE} surface={false} />

        <UpgradHighlights data={RUSHFORD_DBA_HIGHLIGHTS} surface={true} />

        <UpgradAccreditation
          data={RUSHFORD_DBA_ACCREDITATION}
          surface={false}
        />

        <UpgradAudienceCarousel
          data={RUSHFORD_DBA_AUDIENCE}
          surface={true}
          cardVariant="photo-top"
        />

        <UpgradLearningPath
          data={RUSHFORD_DBA_LEARNING_PATH}
          surface={false}
        />

        <UpgradCurriculum data={RUSHFORD_DBA_CURRICULUM} surface={true} />

        <UpgradAudienceCarousel
          data={RUSHFORD_DBA_MENTORS}
          surface={false}
          cardVariant="mentor"
        />

        <UpgradAudienceCarousel
          data={RUSHFORD_DBA_ALUMNI}
          surface={true}
          cardVariant="mentor"
        />

        <AcademicGuidanceBanner
          eyebrow=""
          title="Ready to take the next step?"
          subtitle="Download the full brochure or apply to reserve your seat."
          primaryLabel="Apply Now"
          showArrow={false}
          secondaryLabel="Download Brochure"
        />

        <DoctoralStepGrid
          data={RUSHFORD_DBA_HOW_TO_APPLY}
          surface={false}
          columns={3}
          vertical={true}
        />

        <UpgradDeepDive data={RUSHFORD_DBA_DEEP_DIVE} surface={true} />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={RUSHFORD_DBA_FAQS}
          surface={false}
        />

        <AiAdviserCta
          eyebrow="HAZELBRIDGE EDUCATION × UPGRAD"
          title="Ready to Advance Your Leadership?"
          subtitle="Speak with a HazelBridge Education adviser for honest, personalised guidance on programme fit, eligibility, and your enrolment path."
          primaryLabel="Apply Now"
          secondaryLabel="Download Syllabus"
          whiteSecondary={true}
          bottomLinkLabel="Explore All Programmes"
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
