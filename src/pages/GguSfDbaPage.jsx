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
  GGU_SF_ACCREDITATION,
  GGU_SF_ALUMNI,
  GGU_SF_AUDIENCE,
  GGU_SF_CERTIFICATE,
  GGU_SF_CURRICULUM,
  GGU_SF_DEEP_DIVE,
  GGU_SF_FAQS,
  GGU_SF_HERO,
  GGU_SF_HIGHLIGHTS,
  GGU_SF_HOW_TO_APPLY,
  GGU_SF_MENTORS,
} from '../data/gguSfDbaData';

/**
 * Golden Gate University (San Francisco) Doctor of Business Administration page.
 */
export default function GguSfDbaPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={GGU_SF_HERO} />

        <UpgradCertificate data={GGU_SF_CERTIFICATE} surface={false} />

        <UpgradHighlights data={GGU_SF_HIGHLIGHTS} surface={true} />

        <UpgradAccreditation data={GGU_SF_ACCREDITATION} surface={false} />

        <UpgradAudienceCarousel
          data={GGU_SF_AUDIENCE}
          surface={true}
          cardVariant="photo-top"
        />

        <UpgradCurriculum data={GGU_SF_CURRICULUM} surface={false} />

        <UpgradAudienceCarousel
          data={GGU_SF_MENTORS}
          surface={true}
          cardVariant="mentor"
        />

        <UpgradAudienceCarousel
          data={GGU_SF_ALUMNI}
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
          data={GGU_SF_HOW_TO_APPLY}
          surface={true}
          columns={3}
          vertical={true}
        />

        <UpgradDeepDive data={GGU_SF_DEEP_DIVE} surface={false} />

        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying."
          items={GGU_SF_FAQS}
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
