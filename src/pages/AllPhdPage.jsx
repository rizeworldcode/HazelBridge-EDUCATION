import researcherBgImg from '../assets/kennedy-phd-banner.jpg';
import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import DoctoralDirectory from '../sections/DoctoralDirectory/DoctoralDirectory';
import DoctoralKnowledgePillar from '../sections/DoctoralKnowledgePillar/DoctoralKnowledgePillar';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralThemeGrid from '../sections/DoctoralThemeGrid/DoctoralThemeGrid';
import DoctoralAccreditationsSummary from '../sections/DoctoralAccreditationsSummary/DoctoralAccreditationsSummary';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import DoctoralStepGrid from '../sections/DoctoralStepGrid/DoctoralStepGrid';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralPathComparison from '../sections/DoctoralPathComparison/DoctoralPathComparison';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { useRouter } from '../context/useRouter';
import { ALL_PHD_DATA } from '../data/allPhdData';

/**
 * Overview directory page comparing all partner Doctor of Philosophy (PhD) pathways.
 */
export default function AllPhdPage() {
  const { navigate } = useRouter();

  const scrollToUniversities = () => {
    const el = document.getElementById('phd-universities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={ALL_PHD_DATA.hero.eyebrow}
          title={ALL_PHD_DATA.hero.title}
          subtitle={ALL_PHD_DATA.hero.subtitle}
          badge={ALL_PHD_DATA.hero.badge}
          showActions={true}
          primaryLabel={ALL_PHD_DATA.hero.primaryLabel}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          secondaryLabel={ALL_PHD_DATA.hero.secondaryLabel}
          onSecondaryClick={scrollToUniversities}
        />
        <DoctoralDirectory
          data={ALL_PHD_DATA.directory}
          sectionId="phd-universities"
          surface={false}
          columns={2}
        />
        <DoctoralKnowledgePillar
          data={ALL_PHD_DATA.knowledgePillar}
          surface={true}
          checkColumns={2}
        />
        <DoctoralOutcomes
          data={ALL_PHD_DATA.whoPursues}
          columns={4}
          surface={false}
          align="left"
        />
        <DoctoralOutcomes
          data={ALL_PHD_DATA.achievements}
          columns={2}
          surface={true}
          align="left"
        />
        <DoctoralThemeGrid
          data={ALL_PHD_DATA.disciplines}
          surface={false}
          columns={3}
        />
        <DoctoralAccreditationsSummary
          data={ALL_PHD_DATA.accreditations}
          surface={true}
        />
        <DoctoralCredentials
          data={ALL_PHD_DATA.certificateShowcase}
          layout="split"
          surface={false}
        />
        <DoctoralStepGrid
          data={ALL_PHD_DATA.researchProcess}
          columns={5}
          surface={true}
          vertical={true}
        />
        <DoctoralAdvantages
          data={ALL_PHD_DATA.researchImpact}
          columns={3}
          surface={false}
        />
        <DoctoralAccreditationsSummary
          data={ALL_PHD_DATA.institutionalQuality}
          surface={true}
        />
        <DoctoralPathComparison
          data={ALL_PHD_DATA.careerPathways}
          surface={false}
        />
        <DoctoralPathComparison
          data={ALL_PHD_DATA.successProfiles}
          surface={true}
          wide={true}
        />
        <DoctoralPathComparison
          data={ALL_PHD_DATA.eligibilityCriteria}
          surface={false}
        />
        <DoctoralStepGrid
          data={ALL_PHD_DATA.applicationJourney}
          columns={4}
          surface={true}
        />
        <Faq
          eyebrow={ALL_PHD_DATA.faqsMeta.eyebrow}
          title={ALL_PHD_DATA.faqsMeta.title}
          subtitle={ALL_PHD_DATA.faqsMeta.subtitle}
          items={ALL_PHD_DATA.faqs}
          surface={false}
        />
        <AiAdviserCta
          eyebrow={ALL_PHD_DATA.consultationCta.eyebrow}
          title={ALL_PHD_DATA.consultationCta.title}
          subtitle={ALL_PHD_DATA.consultationCta.subtitle}
          bgImage={researcherBgImg}
          showActions={true}
          primaryLabel={ALL_PHD_DATA.consultationCta.primaryLabel}
          primaryTarget={ALL_PHD_DATA.consultationCta.primaryTarget}
          secondaryLabel={ALL_PHD_DATA.consultationCta.secondaryLabel}
          onSecondaryClick={scrollToUniversities}
        />
        <AcademicGuidanceBanner
          white={false}
          eyebrow={ALL_PHD_DATA.exploreMoreCta.eyebrow}
          title={ALL_PHD_DATA.exploreMoreCta.title}
          subtitle={ALL_PHD_DATA.exploreMoreCta.subtitle}
          ctaLabel={ALL_PHD_DATA.exploreMoreCta.primaryLabel}
          onCtaClick={() => navigate('contact', '#consultation-form')}
          secondaryLabel={ALL_PHD_DATA.exploreMoreCta.secondaryLabel}
          onSecondaryClick={() => navigate('home', '#programs')}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
