import Navbar from '../components/Navbar/Navbar';
import {
  DunsterAwardOverview,
  DunsterHonoraryHero,
} from '../sections/DunsterHonoraryHero/DunsterHonoraryHero';
import AiOpportunity from '../sections/AiOpportunity/AiOpportunity';
import DoctoralInstitution from '../sections/DoctoralInstitution/DoctoralInstitution';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import DoctoralGallery from '../sections/DoctoralGallery/DoctoralGallery';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { DUNSTER_HONORARY_DATA } from '../data/dunsterHonoraryData';

/**
 * Dunster Business School (Zug, Switzerland) Swiss Honorary Doctorate page.
 */
export default function DunsterHonoraryPage() {
  return (
    <>
      <Navbar />
      <main>
        <DunsterHonoraryHero data={DUNSTER_HONORARY_DATA} />
        <DunsterAwardOverview data={DUNSTER_HONORARY_DATA.awardOverview} />
        <AiOpportunity
          eyebrow={DUNSTER_HONORARY_DATA.swissAdvantage.eyebrow}
          title={DUNSTER_HONORARY_DATA.swissAdvantage.title}
          subtitle={DUNSTER_HONORARY_DATA.swissAdvantage.subtitle}
          cards={DUNSTER_HONORARY_DATA.swissAdvantage.cards}
          surface={true}
        />
        <DoctoralInstitution
          data={DUNSTER_HONORARY_DATA.institution}
          layout="split-cards"
          surface={false}
        />
        <DoctoralAdvantages
          data={DUNSTER_HONORARY_DATA.eligibility}
          columns={3}
          surface={true}
          headerAlign="center"
        />
        <DoctoralStepGrid
          data={DUNSTER_HONORARY_DATA.process}
          columns={3}
          wide={true}
          surface={false}
        />
        <DoctoralAdvantages
          data={DUNSTER_HONORARY_DATA.awardPackage}
          columns={3}
          surface={true}
          iconTheme="dark-gold"
        />
        <DoctoralSpecialisations
          data={DUNSTER_HONORARY_DATA.recognitionFields}
          columns={4}
          surface={false}
          showGoldIcon
        />
        <DoctoralGallery
          data={DUNSTER_HONORARY_DATA.gallery}
          surface={true}
        />
        <DoctoralCredentials
          data={DUNSTER_HONORARY_DATA.credentials}
          layout="split"
          surface={false}
        />
        <Faq
          eyebrow={DUNSTER_HONORARY_DATA.faqsMeta.eyebrow}
          title={DUNSTER_HONORARY_DATA.faqsMeta.title}
          subtitle={DUNSTER_HONORARY_DATA.faqsMeta.subtitle}
          items={DUNSTER_HONORARY_DATA.faqs}
          surface={true}
        />
        <AiAdviserCta
          eyebrow={DUNSTER_HONORARY_DATA.closingCta.eyebrow}
          title={DUNSTER_HONORARY_DATA.closingCta.title}
          subtitle={DUNSTER_HONORARY_DATA.closingCta.subtitle}
          bgImage={DUNSTER_HONORARY_DATA.closingCta.bgImage}
          showActions={true}
          primaryLabel={DUNSTER_HONORARY_DATA.closingCta.primaryLabel}
          primaryTarget={DUNSTER_HONORARY_DATA.closingCta.primaryTarget}
          secondaryLabel={DUNSTER_HONORARY_DATA.closingCta.secondaryLabel}
          secondaryTarget={DUNSTER_HONORARY_DATA.closingCta.secondaryTarget}
          theme="gold"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
