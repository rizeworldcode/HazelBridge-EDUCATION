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
import { useRouter } from '../context/useRouter';
import { KENNEDY_DBA_DATA } from '../data/kennedyDbaData';

/**
 * Complete Kennedy University Doctor of Business Administration (DBA) programme page.
 */
export default function KennedyDbaPage() {
  const { navigate } = useRouter();

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero
          data={KENNEDY_DBA_DATA}
          showActions={true}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          onSecondaryClick={() => navigate('contact', '#consultation-form')}
        />
        <UpgradCertificate data={KENNEDY_DBA_DATA.credentials} surface={false} />
        <DoctoralInstitution data={KENNEDY_DBA_DATA.institution} />
        <DoctoralAdvantages data={KENNEDY_DBA_DATA.advantages} />
        <DoctoralAccreditation data={KENNEDY_DBA_DATA.accreditation} />
        <DoctoralSpecialisations data={KENNEDY_DBA_DATA.specialisations} />
        <DoctoralJourney data={KENNEDY_DBA_DATA.journey} />
        <DoctoralExperience data={KENNEDY_DBA_DATA.experience} />
        <AiAudience
          eyebrow={KENNEDY_DBA_DATA.profiles.eyebrow}
          title={KENNEDY_DBA_DATA.profiles.title}
          subtitle={KENNEDY_DBA_DATA.profiles.subtitle}
          tabs={KENNEDY_DBA_DATA.profiles.tabs}
          surface={false}
          columns={2}
          centered
        />
        <DoctoralOutcomes data={KENNEDY_DBA_DATA.outcomes} />
        <DoctoralAlumni data={KENNEDY_DBA_DATA.alumni} />
        <DoctoralCredentials data={KENNEDY_DBA_DATA.credentials} />
        <Faq
          eyebrow={KENNEDY_DBA_DATA.faqsMeta.eyebrow}
          title={KENNEDY_DBA_DATA.faqsMeta.title}
          subtitle={KENNEDY_DBA_DATA.faqsMeta.subtitle}
          items={KENNEDY_DBA_DATA.faqs}
          alwaysOpen
        />
        <AiAdviserCta
          eyebrow={KENNEDY_DBA_DATA.closingCta.eyebrow}
          title={KENNEDY_DBA_DATA.closingCta.title}
          subtitle={KENNEDY_DBA_DATA.closingCta.subtitle}
          showActions={true}
          primaryLabel={KENNEDY_DBA_DATA.closingCta.primaryLabel}
          primaryTarget={KENNEDY_DBA_DATA.closingCta.primaryTarget}
          secondaryLabel={KENNEDY_DBA_DATA.closingCta.secondaryLabel}
          secondaryTarget={KENNEDY_DBA_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
