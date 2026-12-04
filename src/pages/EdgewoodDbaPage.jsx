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
  EDGEWOOD_DBA_ACCREDITATION,
  EDGEWOOD_DBA_AUDIENCE,
  EDGEWOOD_DBA_CERTIFICATE,
  EDGEWOOD_DBA_CURRICULUM,
  EDGEWOOD_DBA_DEEP_DIVE,
  EDGEWOOD_DBA_FAQS,
  EDGEWOOD_DBA_HERO,
  EDGEWOOD_DBA_HIGHLIGHTS,
  EDGEWOOD_DBA_HOW_TO_APPLY,
  EDGEWOOD_DBA_LEARNING_PATH,
  EDGEWOOD_DBA_MENTORS,
} from '../data/edgewoodDbaData';

/**
 * Edgewood University Accelerated 24-month Doctorate of Business Administration page.
 */
export default function EdgewoodDbaPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={EDGEWOOD_DBA_HERO} />

        <UpgradCertificate data={EDGEWOOD_DBA_CERTIFICATE} surface={false} />

        <UpgradHighlights data={EDGEWOOD_DBA_HIGHLIGHTS} surface={true} />

        <UpgradAccreditation
          data={EDGEWOOD_DBA_ACCREDITATION}
          surface={false}
        />

        <UpgradAudienceCarousel
          data={EDGEWOOD_DBA_AUDIENCE}
          surface={true}
          cardVariant="photo-top"
        />

        <UpgradLearningPath
          data={EDGEWOOD_DBA_LEARNING_PATH}
          surface={false}
        />

        <UpgradCurriculum data={EDGEWOOD_DBA_CURRICULUM} surface={true} />

        <UpgradAudienceCarousel
          data={EDGEWOOD_DBA_MENTORS}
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
          secondaryLabel="Download Brochure"
        />

        <DoctoralStepGrid
          data={EDGEWOOD_DBA_HOW_TO_APPLY}
          surface={true}
          columns={3}
          vertical={true}
        />

        <UpgradDeepDive data={EDGEWOOD_DBA_DEEP_DIVE} surface={false} />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={EDGEWOOD_DBA_FAQS}
          surface={true}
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
