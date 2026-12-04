import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralInstitution from '../sections/DoctoralInstitution/DoctoralInstitution';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralAccreditation from '../sections/DoctoralAccreditation/DoctoralAccreditation';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import DoctoralJourney from '../sections/DoctoralJourney/DoctoralJourney';
import DoctoralExperience from '../sections/DoctoralExperience/DoctoralExperience';
import AiAudience from '../sections/AiAudience/AiAudience';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralAlumni from '../sections/DoctoralAlumni/DoctoralAlumni';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { KENNEDY_PHD_DATA } from '../data/kennedyPhdData';

/**
 * Kennedy University Doctor of Philosophy (PhD) programme page.
 */
export default function KennedyPhdPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={KENNEDY_PHD_DATA} />
        <UpgradCertificate data={KENNEDY_PHD_DATA.credentials} surface={false} />
        <DoctoralInstitution data={KENNEDY_PHD_DATA.institution} />
        <DoctoralAdvantages data={KENNEDY_PHD_DATA.advantages} />
        <DoctoralAccreditation data={KENNEDY_PHD_DATA.accreditation} />
        <DoctoralSpecialisations data={KENNEDY_PHD_DATA.specialisations} />
        <DoctoralJourney data={KENNEDY_PHD_DATA.journey} />
        <DoctoralExperience data={KENNEDY_PHD_DATA.experience} />
        <AiAudience
          eyebrow={KENNEDY_PHD_DATA.profiles.eyebrow}
          title={KENNEDY_PHD_DATA.profiles.title}
          subtitle={KENNEDY_PHD_DATA.profiles.subtitle}
          tabs={KENNEDY_PHD_DATA.profiles.tabs}
          surface={false}
          columns={2}
          centered
        />
        <DoctoralOutcomes data={KENNEDY_PHD_DATA.outcomes} />
        <DoctoralAlumni data={KENNEDY_PHD_DATA.alumni} />
        <DoctoralCredentials data={KENNEDY_PHD_DATA.credentials} />
        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know before applying"
          items={KENNEDY_PHD_DATA.faqs}
          alwaysOpen
        />
        <AiAdviserCta
          eyebrow="EXPERT GUIDANCE"
          title="Speak with an Academic Adviser"
          subtitle="Our advisers are doctoral graduates themselves. Get honest, personalised guidance on programme fit, research direction, and your path to the PhD."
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
