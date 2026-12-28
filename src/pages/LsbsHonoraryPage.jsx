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
import { useRouter } from '../context/useRouter';
import { LSBS_HONORARY_DATA } from '../data/lsbsHonoraryData';

/**
 * London School of Business & Science (LSBS) Honorary Doctorate — Doctor Honoris Causa page.
 */
export default function LsbsHonoraryPage() {
  const { navigate } = useRouter();

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero
          data={LSBS_HONORARY_DATA}
          layout="split"
          showActions={true}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          onSecondaryClick={() => navigate('contact', '#consultation-form')}
          onThirdClick={() => navigate('contact', '#consultation-form')}
        />
        <DoctoralInstitution
          data={LSBS_HONORARY_DATA.institution}
          layout="split-cards"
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
          data={LSBS_HONORARY_DATA.benefitsOfRecognition}
          columns={4}
          surface={true}
        />
        <DoctoralOutcomes
          data={LSBS_HONORARY_DATA.whyHazelBridge}
          columns={3}
          surface={false}
        />
        <DoctoralAdvantages
          data={LSBS_HONORARY_DATA.institutionalCredentials}
          columns={2}
          surface={true}
        />
        <DoctoralGallery
          data={LSBS_HONORARY_DATA.gallery}
          surface={false}
        />
        <Faq
          eyebrow={LSBS_HONORARY_DATA.faqsMeta.eyebrow}
          title={LSBS_HONORARY_DATA.faqsMeta.title}
          subtitle={LSBS_HONORARY_DATA.faqsMeta.subtitle}
          items={LSBS_HONORARY_DATA.faqs}
          surface={true}
        />
        <AiAdviserCta
          eyebrow={LSBS_HONORARY_DATA.closingCta.eyebrow}
          title={LSBS_HONORARY_DATA.closingCta.title}
          subtitle={LSBS_HONORARY_DATA.closingCta.subtitle}
          showActions={true}
          primaryLabel={LSBS_HONORARY_DATA.closingCta.primaryLabel}
          primaryTarget={LSBS_HONORARY_DATA.closingCta.primaryTarget}
          secondaryLabel={LSBS_HONORARY_DATA.closingCta.secondaryLabel}
          secondaryTarget={LSBS_HONORARY_DATA.closingCta.secondaryTarget}
          thirdLabel={LSBS_HONORARY_DATA.closingCta.thirdLabel}
          thirdTarget={LSBS_HONORARY_DATA.closingCta.thirdTarget}
          theme="gold"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
