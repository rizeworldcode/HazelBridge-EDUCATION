import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import UpgradHero from '../sections/UpgradHero/UpgradHero';
import UpgradProgramGrid from '../sections/UpgradProgramGrid/UpgradProgramGrid';
import { ALL_UPGRAD_GRID, ALL_UPGRAD_HERO } from '../data/allUpgradData';

/**
 * Overview directory page showcasing all HazelBridge Education x upGrad doctorate and
 * executive leadership programmes.
 */
export default function AllUpgradPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero data={ALL_UPGRAD_HERO} />

        <UpgradProgramGrid data={ALL_UPGRAD_GRID} surface={false} />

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
