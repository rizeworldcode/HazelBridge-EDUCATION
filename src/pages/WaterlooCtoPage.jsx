import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import Faq from '../sections/Faq/Faq';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import UpgradCurriculum from '../sections/UpgradCurriculum/UpgradCurriculum';
import UpgradDeepDive from '../sections/UpgradDeepDive/UpgradDeepDive';
import UpgradHero from '../sections/UpgradHero/UpgradHero';
import UpgradHighlights from '../sections/UpgradHighlights/UpgradHighlights';
import UpgradLearningPath from '../sections/UpgradLearningPath/UpgradLearningPath';
import {
  WATERLOO_CTO_CERTIFICATE,
  WATERLOO_CTO_CURRICULUM,
  WATERLOO_CTO_DEEP_DIVE,
  WATERLOO_CTO_FAQS,
  WATERLOO_CTO_HERO,
  WATERLOO_CTO_HIGHLIGHTS,
  WATERLOO_CTO_HOW_TO_APPLY,
  WATERLOO_CTO_LEARNING_PATH,
} from '../data/waterlooCtoData';

/**
 * University of Waterloo Chief Technology and AI Officer Program page.
 */
export default function WaterlooCtoPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={WATERLOO_CTO_HERO} />

        <UpgradCertificate data={WATERLOO_CTO_CERTIFICATE} surface={false} />

        <UpgradHighlights data={WATERLOO_CTO_HIGHLIGHTS} surface={true} />

        <UpgradLearningPath data={WATERLOO_CTO_LEARNING_PATH} surface={false} />

        <UpgradCurriculum data={WATERLOO_CTO_CURRICULUM} surface={true} />

        <AcademicGuidanceBanner
          eyebrow=""
          title="Ready to take the next step?"
          subtitle="Download the full brochure or apply to reserve your seat."
          primaryLabel="Apply Now"
          showArrow={false}
          secondaryLabel="Enquire Now"
        />

        <DoctoralStepGrid
          data={WATERLOO_CTO_HOW_TO_APPLY}
          surface={false}
          columns={3}
          vertical={true}
        />

        <UpgradDeepDive data={WATERLOO_CTO_DEEP_DIVE} surface={true} />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={WATERLOO_CTO_FAQS}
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
