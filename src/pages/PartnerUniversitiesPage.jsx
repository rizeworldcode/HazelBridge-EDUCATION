import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import CredibilityStandards from '../sections/CredibilityStandards/CredibilityStandards';
import Faq from '../sections/Faq/Faq';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import PartnershipStandardsSplit from '../sections/PartnershipStandardsSplit/PartnershipStandardsSplit';
import Process from '../sections/Process/Process';
import RecognitionPathways from '../sections/RecognitionPathways/RecognitionPathways';
import RegionalPathways from '../sections/RegionalPathways/RegionalPathways';
import UniversityPartnersCarousel from '../sections/UniversityPartnersCarousel/UniversityPartnersCarousel';
import UpgradHero from '../sections/UpgradHero/UpgradHero';
import {
  CREDIBILITY_STANDARDS,
  PARTNERSHIP_STANDARDS,
  PARTNER_PROCESS,
  PARTNER_UNIVERSITIES_CAROUSEL,
  PARTNER_UNIVERSITIES_FAQ,
  PARTNER_UNIVERSITIES_FINAL_CTA,
  PARTNER_UNIVERSITIES_HERO,
  RECOGNITION_PATHWAYS,
  REGIONAL_PATHWAYS,
} from '../data/partnerUniversitiesData';

/**
 * Unified Universities page (`/universities`) serving Partner Universities,
 * Academic Recognition, and Global Network links.
 */
export default function PartnerUniversitiesPage() {
  const scrollToUniversities = () => {
    const el = document.getElementById('university-network');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="top">
      <Navbar />
      <main>
        <UpgradHero
          data={PARTNER_UNIVERSITIES_HERO}
          showActions={true}
          onSecondaryClick={scrollToUniversities}
        />

        <UniversityPartnersCarousel
          data={PARTNER_UNIVERSITIES_CAROUSEL}
          surface={false}
        />

        <RegionalPathways data={REGIONAL_PATHWAYS} surface={true} />

        <RecognitionPathways data={RECOGNITION_PATHWAYS} surface={false} />

        <PartnershipStandardsSplit
          data={PARTNERSHIP_STANDARDS}
          surface={true}
          darkLeft={true}
        />

        <Process
          sectionId="recognition-process"
          eyebrow={PARTNER_PROCESS.eyebrow}
          title={PARTNER_PROCESS.title}
          subtitle={PARTNER_PROCESS.subtitle}
          steps={PARTNER_PROCESS.steps}
          surface={false}
          whiteCards={true}
        />

        <CredibilityStandards data={CREDIBILITY_STANDARDS} theme="green" />

        <Faq
          eyebrow={PARTNER_UNIVERSITIES_FAQ.eyebrow}
          title={PARTNER_UNIVERSITIES_FAQ.title}
          subtitle={PARTNER_UNIVERSITIES_FAQ.subtitle}
          items={PARTNER_UNIVERSITIES_FAQ.items}
          surface={false}
        />

        <NextStepCta
          eyebrow={PARTNER_UNIVERSITIES_FINAL_CTA.eyebrow}
          title={PARTNER_UNIVERSITIES_FINAL_CTA.title}
          subtitle={PARTNER_UNIVERSITIES_FINAL_CTA.subtitle}
          primaryLabel={PARTNER_UNIVERSITIES_FINAL_CTA.primaryLabel}
          primaryTarget={{ page: 'contact', hash: '#consultation-form' }}
          secondaryLabel={PARTNER_UNIVERSITIES_FINAL_CTA.secondaryLabel}
          secondaryTarget={{ page: 'home', hash: '#programs' }}
          theme="green"
          bgImage={PARTNER_UNIVERSITIES_FINAL_CTA.bgImage}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
