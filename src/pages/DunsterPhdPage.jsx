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
  DUNSTER_PHD_ADVANTAGES,
  DUNSTER_PHD_ALUMNI,
  DUNSTER_PHD_CANDIDATES,
  DUNSTER_PHD_COMPARISON,
  DUNSTER_PHD_CREDENTIALS,
  DUNSTER_PHD_FAQS,
  DUNSTER_PHD_HERO,
  DUNSTER_PHD_JOURNEY,
  DUNSTER_PHD_OUTCOMES,
  DUNSTER_PHD_QUALITY,
  DUNSTER_PHD_SPECIALISATIONS,
  DUNSTER_PHD_SWISS_ADVANTAGE,
} from '../data/dunsterPhdData';

/**
 * Dunster Business School (Zug, Switzerland) Doctor of Philosophy (PhD) page.
 */
export default function DunsterPhdPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={DUNSTER_PHD_HERO} />
        <UpgradCertificate data={DUNSTER_PHD_CREDENTIALS} surface={false} />
        <AiOpportunity
          eyebrow={DUNSTER_PHD_SWISS_ADVANTAGE.eyebrow}
          title={DUNSTER_PHD_SWISS_ADVANTAGE.title}
          subtitle={DUNSTER_PHD_SWISS_ADVANTAGE.subtitle}
          cards={DUNSTER_PHD_SWISS_ADVANTAGE.cards}
          quote={DUNSTER_PHD_SWISS_ADVANTAGE.quote}
        />
        <DoctoralModelComparison data={DUNSTER_PHD_COMPARISON} />
        <DoctoralAdvantages data={DUNSTER_PHD_ADVANTAGES} />
        <DoctoralQualityFramework data={DUNSTER_PHD_QUALITY} />
        <DoctoralSpecialisations data={DUNSTER_PHD_SPECIALISATIONS} />
        <AiJourney
          sectionId="dunster-phd-journey"
          eyebrow={DUNSTER_PHD_JOURNEY.eyebrow}
          title={DUNSTER_PHD_JOURNEY.title}
          subtitle={DUNSTER_PHD_JOURNEY.subtitle}
          months={DUNSTER_PHD_JOURNEY.steps}
        />
        <AiAudience
          eyebrow={DUNSTER_PHD_CANDIDATES.eyebrow}
          title={DUNSTER_PHD_CANDIDATES.title}
          subtitle={DUNSTER_PHD_CANDIDATES.subtitle}
          tabs={DUNSTER_PHD_CANDIDATES.tabs}
        />
        <DoctoralOutcomes data={DUNSTER_PHD_OUTCOMES} columns={3} />
        <DoctoralAlumni data={DUNSTER_PHD_ALUMNI} />
        <DoctoralCredentials data={DUNSTER_PHD_CREDENTIALS} />
        <Faq
          eyebrow="Common questions"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before beginning your Dunster PhD journey"
          items={DUNSTER_PHD_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Discuss your research interests, career goals, and eligibility for the Dunster PhD — your path to Swiss doctoral standing starts with a conversation."
          primaryLabel="Book a Free Consultation"
          secondaryLabel="Explore All PhD Programmes"
          secondaryTarget={{ page: 'all-phd' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
