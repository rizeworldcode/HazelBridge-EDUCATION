import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import AiAudience from '../sections/AiAudience/AiAudience';
import AiJourney from '../sections/AiJourney/AiJourney';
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
  EIMT_ADVANTAGES,
  EIMT_CANDIDATES,
  EIMT_CAREER_PATHWAYS,
  EIMT_CREDENTIALS,
  EIMT_ELIGIBILITY,
  EIMT_FAQS,
  EIMT_GRADUATE_STORIES,
  EIMT_HERO_DATA,
  EIMT_JOURNEY,
  EIMT_PARTNERSHIP,
  EIMT_PROGRAMME_OUTCOMES,
  EIMT_SPECIALISATIONS,
  EIMT_STANDS_OUT,
  EIMT_UNDERSTANDING_DBA,
} from '../data/eimtDbaData';

/**
 * European Institute of Management and Technology (EIMT) DBA programme page.
 */
export default function EimtDbaPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={EIMT_HERO_DATA} />
        <UpgradCertificate data={EIMT_CREDENTIALS} surface={false} />
        <DoctoralAdvantages data={EIMT_ADVANTAGES} columns={3} />
        <DoctoralOverviewSplit data={EIMT_UNDERSTANDING_DBA} />
        <AiAudience
          eyebrow={EIMT_CANDIDATES.eyebrow}
          title={EIMT_CANDIDATES.title}
          subtitle={EIMT_CANDIDATES.subtitle}
          tabs={EIMT_CANDIDATES.tabs}
          columns={4}
        />
        <AiJourney
          sectionId="eimt-journey"
          eyebrow={EIMT_JOURNEY.eyebrow}
          title={EIMT_JOURNEY.title}
          subtitle={EIMT_JOURNEY.subtitle}
          months={EIMT_JOURNEY.years}
        />
        <DoctoralSpecialisations data={EIMT_SPECIALISATIONS} />
        <DoctoralOutcomes
          data={EIMT_PROGRAMME_OUTCOMES}
          columns={5}
          surface={false}
        />
        <DoctoralAdvantages data={EIMT_STANDS_OUT} columns={4} />
        <DoctoralCredentials data={EIMT_CREDENTIALS} />
        <DoctoralSpecialisations
          data={EIMT_CAREER_PATHWAYS}
          columns={5}
          surface={false}
        />
        <DoctoralAdvantages data={EIMT_ELIGIBILITY} columns={3} />
        <DoctoralPartnership data={EIMT_PARTNERSHIP} />
        <DoctoralAlumni data={EIMT_GRADUATE_STORIES} />
        <Faq
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about the EIMT DBA."
          items={EIMT_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Discover how the EIMT DBA can accelerate your leadership career — book a free consultation with our doctoral advisers today."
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
