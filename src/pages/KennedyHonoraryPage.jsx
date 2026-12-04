import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralInstitution from '../sections/DoctoralInstitution/DoctoralInstitution';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import DoctoralGallery from '../sections/DoctoralGallery/DoctoralGallery';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import UpgradCertificate from '../sections/UpgradCertificate/UpgradCertificate';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { KENNEDY_HONORARY_DATA } from '../data/kennedyHonoraryData';

/**
 * Kennedy University Honorary Doctorate Recognition page.
 */
export default function KennedyHonoraryPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero data={KENNEDY_HONORARY_DATA} />
        <UpgradCertificate data={KENNEDY_HONORARY_DATA.credentials} surface={false} />
        <DoctoralInstitution data={KENNEDY_HONORARY_DATA.institution} />
        <DoctoralAdvantages
          data={KENNEDY_HONORARY_DATA.eligibility}
          columns={3}
          surface={true}
        />
        <DoctoralStepGrid
          data={KENNEDY_HONORARY_DATA.process}
          surface={false}
        />
        <DoctoralAdvantages
          data={KENNEDY_HONORARY_DATA.awardPackage}
          columns={3}
          surface={true}
          cardLayout="horizontal-dark-gold"
        />
        <DoctoralSpecialisations
          data={KENNEDY_HONORARY_DATA.recognitionFields}
          columns={4}
          surface={false}
          showGoldIcon
        />
        <DoctoralAdvantages
          data={KENNEDY_HONORARY_DATA.partnerships}
          columns={3}
          surface={true}
        />
        <DoctoralGallery
          data={KENNEDY_HONORARY_DATA.gallery}
          surface={false}
        />
        <DoctoralCredentials data={KENNEDY_HONORARY_DATA.credentials} />
        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about the Kennedy University honorary doctorate pathway."
          items={KENNEDY_HONORARY_DATA.faqs}
        />
        <AiAdviserCta
          eyebrow="KENNEDY UNIVERSITY"
          title="Begin Your Recognition Journey With Kennedy University"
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
