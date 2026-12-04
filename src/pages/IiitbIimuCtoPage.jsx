import Navbar from '../components/Navbar/Navbar';
import UpgradHero from '../sections/UpgradHero/UpgradHero';
import UpgradHighlights from '../sections/UpgradHighlights/UpgradHighlights';
import UpgradAudienceCarousel from '../sections/UpgradAudienceCarousel/UpgradAudienceCarousel';
import UpgradLearningPath from '../sections/UpgradLearningPath/UpgradLearningPath';
import UpgradCurriculum from '../sections/UpgradCurriculum/UpgradCurriculum';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import UpgradDeepDive from '../sections/UpgradDeepDive/UpgradDeepDive';
import UpgradBatchProfile from '../sections/UpgradBatchProfile/UpgradBatchProfile';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { IIITB_IIMU_CTO_DATA } from '../data/iiitbIimuCtoData';

/**
 * IIIT-Bangalore & IIM Udaipur Chief Technology Officer & AI Leadership Programme page.
 */
export default function IiitbIimuCtoPage() {
  return (
    <>
      <Navbar />
      <main>
        <UpgradHero data={IIITB_IIMU_CTO_DATA.hero} />
        <UpgradCertificate
          data={IIITB_IIMU_CTO_DATA.credential}
          surface={false}
        />
        <UpgradHighlights
          data={IIITB_IIMU_CTO_DATA.highlights}
          surface={true}
        />
        <UpgradAudienceCarousel
          data={IIITB_IIMU_CTO_DATA.audience}
          surface={false}
        />
        <UpgradLearningPath
          data={IIITB_IIMU_CTO_DATA.learningPath}
          surface={true}
        />
        <UpgradCurriculum
          data={IIITB_IIMU_CTO_DATA.curriculum}
          surface={false}
        />
        <UpgradAudienceCarousel
          data={IIITB_IIMU_CTO_DATA.mentors}
          surface={true}
          cardVariant="mentor"
        />
        <UpgradAudienceCarousel
          data={IIITB_IIMU_CTO_DATA.caseStudies}
          dark={true}
          cardVariant="case-study"
        />
        <DoctoralStepGrid
          data={IIITB_IIMU_CTO_DATA.howToApply}
          surface={false}
          columns={3}
          vertical={true}
        />
        <UpgradDeepDive
          data={IIITB_IIMU_CTO_DATA.deepDive}
          surface={true}
        />
        <UpgradBatchProfile
          data={IIITB_IIMU_CTO_DATA.batchProfile}
          surface={false}
        />
        <AcademicGuidanceBanner
          eyebrow=""
          title="Ready to take the next step?"
          subtitle="Download the full brochure or apply to reserve your seat."
          primaryLabel="Apply Now"
          showArrow={false}
          secondaryLabel="Download Brochure"
        />
        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={IIITB_IIMU_CTO_DATA.faqs}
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
          bottomLinkTarget={{ page: 'all-upgrad' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
