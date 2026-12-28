import Navbar from '../components/Navbar/Navbar';
import DoctoralHonoraryHero from '../sections/DoctoralHonoraryHero/DoctoralHonoraryHero';
import HonoraryInstitutions from '../sections/HonoraryInstitutions/HonoraryInstitutions';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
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
  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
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
          onExploreClick={() => scrollToSection('honorary-institutions')}
          onThirdClick={() => scrollToSection('programme-resources')}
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
          data={HONORARY_OVERVIEW_DATA.whyMatters}
          columns={4}
          dark={true}
          iconTheme="gold"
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
          data={HONORARY_OVERVIEW_DATA.internationalStanding}
          columns={4}
          surface={false}
          iconTheme="gold"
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
          eyebrow={HONORARY_OVERVIEW_DATA.faqsMeta.eyebrow}
          title={HONORARY_OVERVIEW_DATA.faqsMeta.title}
          subtitle={HONORARY_OVERVIEW_DATA.faqsMeta.subtitle}
          items={HONORARY_OVERVIEW_DATA.faqs}
          surface={true}
        />
        <DoctoralSampleMaterials
          data={HONORARY_OVERVIEW_DATA.downloadableResources}
          sectionId="programme-resources"
          surface={false}
          showCardButtons={true}
        />
        <AiAdviserCta
          eyebrow={HONORARY_OVERVIEW_DATA.finalCta.eyebrow}
          title={HONORARY_OVERVIEW_DATA.finalCta.title}
          subtitle={HONORARY_OVERVIEW_DATA.finalCta.subtitle}
          showActions={true}
          primaryLabel={HONORARY_OVERVIEW_DATA.finalCta.primaryLabel}
          secondaryLabel={HONORARY_OVERVIEW_DATA.finalCta.secondaryLabel}
          thirdLabel={HONORARY_OVERVIEW_DATA.finalCta.thirdLabel}
          closingNote={HONORARY_OVERVIEW_DATA.finalCta.closingNote}
          theme="gold"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
