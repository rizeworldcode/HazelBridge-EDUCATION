import Navbar from '../components/Navbar/Navbar';
import DoctoralHonoraryHero from '../sections/DoctoralHonoraryHero/DoctoralHonoraryHero';
import HonoraryInstitutions from '../sections/HonoraryInstitutions/HonoraryInstitutions';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import HonoraryProfileExamples from '../sections/HonoraryProfileExamples/HonoraryProfileExamples';
import Faq from '../sections/Faq/Faq';
import DoctoralSampleMaterials from '../sections/DoctoralSampleMaterials/DoctoralSampleMaterials';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { HONORARY_OVERVIEW_DATA } from '../data/honoraryOverviewData';

/**
 * Honorary Recognition overview page showcasing global partner institutions
 * and the academic tradition behind the Doctor Honoris Causa pathway.
 */
export default function HonoraryOverviewPage() {
  const scrollToInstitutions = () => {
    const el = document.getElementById('honorary-institutions');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHonoraryHero
          data={HONORARY_OVERVIEW_DATA.hero}
          onExploreClick={scrollToInstitutions}
        />
        <HonoraryInstitutions
          data={HONORARY_OVERVIEW_DATA.institutions}
          sectionId="honorary-institutions"
          surface={false}
        />
        <DoctoralAdvantages
          data={HONORARY_OVERVIEW_DATA.understanding}
          columns={3}
          surface={true}
          iconTheme="soft-gold"
        />
        <DoctoralAdvantages
          data={HONORARY_OVERVIEW_DATA.recognitionProfiles}
          columns={5}
          surface={false}
          cardAlign="center"
        />
        <DoctoralAdvantages
          data={HONORARY_OVERVIEW_DATA.fieldsOfRecognition}
          columns={5}
          surface={false}
          iconTheme="gold"
          cardSurface="tint"
        />
        <DoctoralAdvantages
          data={HONORARY_OVERVIEW_DATA.awardPackage}
          columns={3}
          surface={true}
          iconTheme="dark-gold"
        />
        <DoctoralAdvantages
          data={HONORARY_OVERVIEW_DATA.whyMatters}
          columns={4}
          dark={true}
          iconTheme="gold"
        />
        <DoctoralOverviewSplit
          data={HONORARY_OVERVIEW_DATA.internationalStanding}
          surface={false}
          highlightsLayout="stats"
        />
        <DoctoralStepGrid
          data={HONORARY_OVERVIEW_DATA.recognitionJourney}
          surface={true}
          columns={1}
        />
        <HonoraryProfileExamples
          data={HONORARY_OVERVIEW_DATA.profileExamples}
          surface={false}
        />
        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about honorary doctorate recognition before beginning your journey."
          items={HONORARY_OVERVIEW_DATA.faqs}
          surface={false}
        />
        <DoctoralSampleMaterials
          data={HONORARY_OVERVIEW_DATA.downloadableResources}
          surface={true}
        />
        <AiAdviserCta
          eyebrow="YOUR LEGACY AWAITS"
          title="Begin Your Recognition Journey"
          subtitle="Submit your credentials for a confidential, obligation-free assessment by our senior facilitation team to determine your eligibility for honorary recognition."
          primaryLabel="Apply For Assessment"
          middleLabel="Book Consultation"
          secondaryLabel="Download Brochure"
          theme="gold"
          goldSecondary={true}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
