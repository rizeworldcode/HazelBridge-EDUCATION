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
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  LSMT_ADMISSION,
  LSMT_ADVANTAGES,
  LSMT_CANDIDATES,
  LSMT_CAREER_PATHWAYS,
  LSMT_CREDENTIALS,
  LSMT_FAQS,
  LSMT_HERO_DATA,
  LSMT_JOURNEY,
  LSMT_PARTNERSHIP,
  LSMT_SPECIALISATIONS,
  LSMT_STANDS_OUT,
  LSMT_UNDERSTANDING_DBA,
} from '../data/lsmtDbaData';

/**
 * London School of Management and Technology (LSMT) DBA programme page.
 */
export default function LsmtDbaPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={LSMT_HERO_DATA} />
        <UpgradCertificate data={LSMT_CREDENTIALS} surface={false} />
        <DoctoralAdvantages data={LSMT_ADVANTAGES} columns={4} />
        <DoctoralOverviewSplit data={LSMT_UNDERSTANDING_DBA} />
        <AiAudience
          eyebrow={LSMT_CANDIDATES.eyebrow}
          title={LSMT_CANDIDATES.title}
          subtitle={LSMT_CANDIDATES.subtitle}
          tabs={LSMT_CANDIDATES.tabs}
          columns={4}
        />
        <AiJourney
          sectionId="lsmt-journey"
          eyebrow={LSMT_JOURNEY.eyebrow}
          title={LSMT_JOURNEY.title}
          subtitle={LSMT_JOURNEY.subtitle}
          months={LSMT_JOURNEY.years}
        />
        <DoctoralSpecialisations data={LSMT_SPECIALISATIONS} />
        <DoctoralAdvantages data={LSMT_STANDS_OUT} columns={4} surface={false} />
        <DoctoralOutcomes data={LSMT_CAREER_PATHWAYS} columns={4} />
        <DoctoralCredentials data={LSMT_CREDENTIALS} />
        <DoctoralAdvantages data={LSMT_ADMISSION} columns={3} surface={false} />
        <DoctoralPartnership data={LSMT_PARTNERSHIP} />
        <Faq
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about the LSMT DBA."
          items={LSMT_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Explore how the LSMT DBA can advance your leadership influence — speak with a doctoral adviser at no obligation."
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
