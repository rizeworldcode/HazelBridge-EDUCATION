import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralInstitution from '../sections/DoctoralInstitution/DoctoralInstitution';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import AiOpportunity from '../sections/AiOpportunity/AiOpportunity';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralGallery from '../sections/DoctoralGallery/DoctoralGallery';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { LSBS_HONORARY_DATA } from '../data/lsbsHonoraryData';

/**
 * London School of Business & Science (LSBS) Honorary Doctorate — Doctor Honoris Causa page.
 */
export default function LsbsHonoraryPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={LSBS_HONORARY_DATA} />
        <DoctoralInstitution
          data={LSBS_HONORARY_DATA.institution}
          surface={true}
        />
        <DoctoralAdvantages
          data={LSBS_HONORARY_DATA.distinction}
          columns={4}
          surface={false}
        />
        <AiOpportunity
          eyebrow={LSBS_HONORARY_DATA.eligibilityPillars.eyebrow}
          title={LSBS_HONORARY_DATA.eligibilityPillars.title}
          subtitle={LSBS_HONORARY_DATA.eligibilityPillars.subtitle}
          cards={LSBS_HONORARY_DATA.eligibilityPillars.cards}
          surface={true}
        />
        <DoctoralStepGrid
          data={LSBS_HONORARY_DATA.nominationProcess}
          surface={false}
        />
        <DoctoralAdvantages
          data={LSBS_HONORARY_DATA.idealCandidates}
          columns={3}
          surface={true}
          cardLayout="horizontal-dark-gold"
        />
        <DoctoralOverviewSplit
          data={LSBS_HONORARY_DATA.globalPositioning}
          surface={false}
        />
        <DoctoralOutcomes
          data={LSBS_HONORARY_DATA.lsbsDifference}
          columns={3}
          surface={true}
        />
        <DoctoralAdvantages
          data={LSBS_HONORARY_DATA.institutionalCredentials}
          columns={2}
          surface={false}
        />
        <DoctoralGallery
          data={LSBS_HONORARY_DATA.gallery}
          surface={true}
        />
        <Faq
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to understand before initiating your LSBS Doctor Honoris Causa nomination"
          items={LSBS_HONORARY_DATA.faqs}
          surface={false}
        />
        <AiAdviserCta
          eyebrow="Your Legacy Awaits"
          title="Honour Your Lifetime of Achievement"
          subtitle="Submit your credentials for a confidential, obligation-free assessment by our senior facilitation team. Discover whether you qualify for the LSBS Doctor Honoris Causa."
          primaryLabel="Start Confidential Assessment"
          middleLabel="Book Consultation"
          secondaryLabel="Download Brochure"
          theme="gold"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
