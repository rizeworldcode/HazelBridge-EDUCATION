import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import AiAudience from '../sections/AiAudience/AiAudience';
import AiJourney from '../sections/AiJourney/AiJourney';
import AiToolsStack from '../sections/AiToolsStack/AiToolsStack';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import DoctoralPartnership from '../sections/DoctoralPartnership/DoctoralPartnership';
import DoctoralAlumni from '../sections/DoctoralAlumni/DoctoralAlumni';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  BIRCHWOOD_ADVANTAGES,
  BIRCHWOOD_CANDIDATES,
  BIRCHWOOD_CREDENTIALS,
  BIRCHWOOD_CURRICULUM,
  BIRCHWOOD_DISTINCTION,
  BIRCHWOOD_ELIGIBILITY,
  BIRCHWOOD_FAQS,
  BIRCHWOOD_GRADUATE_STORIES,
  BIRCHWOOD_HERO_DATA,
  BIRCHWOOD_JOURNEY,
  BIRCHWOOD_LEADERSHIP_PATHWAYS,
  BIRCHWOOD_PARTNERSHIP,
  BIRCHWOOD_PROGRAMME_OUTCOMES,
  BIRCHWOOD_RESEARCH_AREAS,
  BIRCHWOOD_UNDERSTANDING_DBA,
} from '../data/birchwoodDbaData';

/**
 * Birchwood University (United States) DBA programme page.
 */
export default function BirchwoodDbaPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={BIRCHWOOD_HERO_DATA} />
        <UpgradCertificate data={BIRCHWOOD_CREDENTIALS} surface={false} />
        <DoctoralAdvantages data={BIRCHWOOD_ADVANTAGES} columns={3} />
        <DoctoralOverviewSplit data={BIRCHWOOD_UNDERSTANDING_DBA} />
        <AiAudience
          eyebrow={BIRCHWOOD_CANDIDATES.eyebrow}
          title={BIRCHWOOD_CANDIDATES.title}
          subtitle={BIRCHWOOD_CANDIDATES.subtitle}
          tabs={BIRCHWOOD_CANDIDATES.tabs}
          columns={4}
        />
        <AiJourney
          sectionId="birchwood-journey"
          eyebrow={BIRCHWOOD_JOURNEY.eyebrow}
          title={BIRCHWOOD_JOURNEY.title}
          subtitle={BIRCHWOOD_JOURNEY.subtitle}
          months={BIRCHWOOD_JOURNEY.phases}
        />
        <AiToolsStack
          eyebrow={BIRCHWOOD_CURRICULUM.eyebrow}
          title={BIRCHWOOD_CURRICULUM.title}
          subtitle={BIRCHWOOD_CURRICULUM.subtitle}
          tabs={BIRCHWOOD_CURRICULUM.tabs}
        />
        <DoctoralSpecialisations
          data={BIRCHWOOD_RESEARCH_AREAS}
          columns={5}
          surface={true}
        />
        <DoctoralOutcomes
          data={BIRCHWOOD_PROGRAMME_OUTCOMES}
          columns={5}
          surface={false}
        />
        <DoctoralAdvantages
          data={BIRCHWOOD_DISTINCTION}
          columns={4}
          surface={true}
        />
        <DoctoralCredentials data={BIRCHWOOD_CREDENTIALS} />
        <DoctoralSpecialisations
          data={BIRCHWOOD_LEADERSHIP_PATHWAYS}
          columns={5}
          surface={false}
        />
        <DoctoralAdvantages
          data={BIRCHWOOD_ELIGIBILITY}
          columns={3}
          surface={true}
        />
        <DoctoralPartnership data={BIRCHWOOD_PARTNERSHIP} />
        <DoctoralAlumni data={BIRCHWOOD_GRADUATE_STORIES} />
        <Faq
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about the Birchwood University DBA."
          items={BIRCHWOOD_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Find out if Birchwood's accelerated DBA is the right fit for your goals — book a free consultation with our doctoral advisers."
          primaryLabel="Book a Free Consultation"
          secondaryLabel="Explore All DBA Programmes"
          secondaryTarget={{ page: 'all-dba' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
