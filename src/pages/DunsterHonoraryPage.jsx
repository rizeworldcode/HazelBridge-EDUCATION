import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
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
        <DoctoralHero data={DUNSTER_HONORARY_DATA} />
        <AiOpportunity
          eyebrow={DUNSTER_HONORARY_DATA.swissAdvantage.eyebrow}
          title={DUNSTER_HONORARY_DATA.swissAdvantage.title}
          subtitle={DUNSTER_HONORARY_DATA.swissAdvantage.subtitle}
          cards={DUNSTER_HONORARY_DATA.swissAdvantage.cards}
          surface={true}
        />
        <DoctoralInstitution data={DUNSTER_HONORARY_DATA.institution} />
        <DoctoralAdvantages
          data={DUNSTER_HONORARY_DATA.eligibility}
          columns={3}
          surface={true}
        />
        <DoctoralStepGrid
          data={DUNSTER_HONORARY_DATA.process}
          surface={false}
        />
        <DoctoralAdvantages
          data={DUNSTER_HONORARY_DATA.awardPackage}
          columns={3}
          surface={true}
          cardLayout="horizontal-dark-gold"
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
          surface={false}
        />
        <Faq
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about the Dunster Business School honorary doctorate pathway."
          items={DUNSTER_HONORARY_DATA.faqs}
          surface={true}
        />
        <AiAdviserCta
          eyebrow="Dunster Business School · Switzerland"
          title="Begin Your Swiss Recognition Journey"
          subtitle="Submit your credentials for a confidential eligibility assessment. No obligation. No commitment."
          primaryLabel="Apply For Assessment"
          secondaryLabel="Book Consultation"
          secondaryTarget={{ page: 'contact', hash: '#consultation-form' }}
          theme="gold"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
