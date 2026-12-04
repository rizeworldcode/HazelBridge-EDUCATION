import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import AiOpportunity from '../sections/AiOpportunity/AiOpportunity';
import DoctoralModelComparison from '../sections/DoctoralModelComparison/DoctoralModelComparison';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralQualityFramework from '../sections/DoctoralQualityFramework/DoctoralQualityFramework';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import AiJourney from '../sections/AiJourney/AiJourney';
import AiAudience from '../sections/AiAudience/AiAudience';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralAlumni from '../sections/DoctoralAlumni/DoctoralAlumni';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  DUNSTER_ADVANTAGES,
  DUNSTER_ALUMNI,
  DUNSTER_CANDIDATES,
  DUNSTER_COMPARISON,
  DUNSTER_CREDENTIALS,
  DUNSTER_FAQS,
  DUNSTER_HERO_DATA,
  DUNSTER_JOURNEY,
  DUNSTER_OUTCOMES,
  DUNSTER_QUALITY,
  DUNSTER_SPECIALISATIONS,
  DUNSTER_SWISS_ADVANTAGE,
} from '../data/dunsterDbaData';

/**
 * Dunster Business School (Zug, Switzerland) Doctor of Business Administration page.
 */
export default function DunsterDbaPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={DUNSTER_HERO_DATA} />
        <UpgradCertificate data={DUNSTER_CREDENTIALS} surface={false} />
        <AiOpportunity
          eyebrow={DUNSTER_SWISS_ADVANTAGE.eyebrow}
          title={DUNSTER_SWISS_ADVANTAGE.title}
          subtitle={DUNSTER_SWISS_ADVANTAGE.subtitle}
          cards={DUNSTER_SWISS_ADVANTAGE.cards}
          quote={DUNSTER_SWISS_ADVANTAGE.quote}
        />
        <DoctoralModelComparison data={DUNSTER_COMPARISON} />
        <DoctoralAdvantages data={DUNSTER_ADVANTAGES} />
        <DoctoralQualityFramework data={DUNSTER_QUALITY} />
        <DoctoralSpecialisations data={DUNSTER_SPECIALISATIONS} />
        <AiJourney
          sectionId="dunster-journey"
          eyebrow={DUNSTER_JOURNEY.eyebrow}
          title={DUNSTER_JOURNEY.title}
          subtitle={DUNSTER_JOURNEY.subtitle}
          months={DUNSTER_JOURNEY.steps}
        />
        <AiAudience
          eyebrow={DUNSTER_CANDIDATES.eyebrow}
          title={DUNSTER_CANDIDATES.title}
          subtitle={DUNSTER_CANDIDATES.subtitle}
          tabs={DUNSTER_CANDIDATES.tabs}
        />
        <DoctoralOutcomes data={DUNSTER_OUTCOMES} columns={3} />
        <DoctoralAlumni data={DUNSTER_ALUMNI} />
        <DoctoralCredentials data={DUNSTER_CREDENTIALS} />
        <Faq
          eyebrow="Common questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before beginning your Dunster DBA journey"
          items={DUNSTER_FAQS}
        />
        <AiAdviserCta
          eyebrow="Your Next Chapter"
          title="Advance Your Professional Legacy Through Swiss Doctoral Education"
          subtitle="Join a select community of executives, founders, and thought leaders earning doctoral credentials from Switzerland's premier private business school."
          primaryLabel="Apply Now"
          secondaryLabel="Book Consultation"
          secondaryTarget={{ page: 'contact', hash: '#consultation-form' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
