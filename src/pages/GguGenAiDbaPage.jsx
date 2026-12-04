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
import UpgradHero from '../sections/UpgradHero/UpgradHero';
import UpgradHighlights from '../sections/UpgradHighlights/UpgradHighlights';
import UpgradLearningPath from '../sections/UpgradLearningPath/UpgradLearningPath';
import {
  GGU_DBA_ACCREDITATION,
  GGU_DBA_ARCHITECTS,
  GGU_DBA_CERTIFICATE,
  GGU_DBA_CURRICULUM,
  GGU_DBA_FACULTY,
  GGU_DBA_FAQS,
  GGU_DBA_HERO,
  GGU_DBA_HIGHLIGHTS,
  GGU_DBA_HOW_TO_APPLY,
  GGU_DBA_LEARNING_PATH,
} from '../data/gguGenAiDbaData';

/**
 * Golden Gate University DBA in Emerging Technologies (Generative AI) page.
 */
export default function GguGenAiDbaPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={GGU_DBA_HERO} />

        <UpgradCertificate data={GGU_DBA_CERTIFICATE} surface={false} />

        <UpgradHighlights data={GGU_DBA_HIGHLIGHTS} surface={true} />

        <UpgradAccreditation data={GGU_DBA_ACCREDITATION} surface={false} />

        <UpgradLearningPath data={GGU_DBA_LEARNING_PATH} surface={true} />

        <UpgradCurriculum data={GGU_DBA_CURRICULUM} surface={false} />

        <UpgradAudienceCarousel
          data={GGU_DBA_ARCHITECTS}
          surface={true}
          cardVariant="mentor"
        />

        <UpgradAudienceCarousel
          data={GGU_DBA_FACULTY}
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

        <DoctoralStepGrid
          data={GGU_DBA_HOW_TO_APPLY}
          surface={true}
          columns={3}
          vertical={true}
        />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={GGU_DBA_FAQS}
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
