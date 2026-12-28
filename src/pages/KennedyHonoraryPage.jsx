import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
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
import { useRouter } from '../context/useRouter';
import { KENNEDY_HONORARY_DATA } from '../data/kennedyHonoraryData';

/**
 * Kennedy University Honorary Doctorate Recognition page.
 */
export default function KennedyHonoraryPage() {
  const { navigate } = useRouter();

  const scrollToAbout = () => {
    const el = document.getElementById('kennedy-honorary-about');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero
          data={KENNEDY_HONORARY_DATA}
          layout="split"
          showActions={true}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          onSecondaryClick={scrollToAbout}
          onThirdClick={() => navigate('contact', '#consultation-form')}
        />
        <DoctoralInstitution
          data={KENNEDY_HONORARY_DATA.institution}
          layout="split-cards"
          sectionId="kennedy-honorary-about"
        />
        <DoctoralAdvantages
          data={KENNEDY_HONORARY_DATA.eligibility}
          columns={3}
          surface={true}
          headerAlign="center"
        />
        <DoctoralStepGrid
          data={KENNEDY_HONORARY_DATA.process}
          columns={3}
          wide={true}
          surface={false}
        />
        <DoctoralAdvantages
          data={KENNEDY_HONORARY_DATA.awardPackage}
          columns={3}
          surface={true}
          iconTheme="dark-gold"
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
        <DoctoralCredentials
          data={KENNEDY_HONORARY_DATA.credentials}
          layout="split"
          surface={true}
        />
        <Faq
          eyebrow={KENNEDY_HONORARY_DATA.faqsMeta.eyebrow}
          title={KENNEDY_HONORARY_DATA.faqsMeta.title}
          subtitle={KENNEDY_HONORARY_DATA.faqsMeta.subtitle}
          items={KENNEDY_HONORARY_DATA.faqs}
          surface={false}
        />
        <AiAdviserCta
          eyebrow={KENNEDY_HONORARY_DATA.closingCta.eyebrow}
          title={KENNEDY_HONORARY_DATA.closingCta.title}
          subtitle={KENNEDY_HONORARY_DATA.closingCta.subtitle}
          showActions={true}
          primaryLabel={KENNEDY_HONORARY_DATA.closingCta.primaryLabel}
          primaryTarget={KENNEDY_HONORARY_DATA.closingCta.primaryTarget}
          secondaryLabel={KENNEDY_HONORARY_DATA.closingCta.secondaryLabel}
          secondaryTarget={KENNEDY_HONORARY_DATA.closingCta.secondaryTarget}
          theme="gold"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
