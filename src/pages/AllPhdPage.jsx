import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import DoctoralDirectory from '../sections/DoctoralDirectory/DoctoralDirectory';
import DoctoralKnowledgePillar from '../sections/DoctoralKnowledgePillar/DoctoralKnowledgePillar';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralThemeGrid from '../sections/DoctoralThemeGrid/DoctoralThemeGrid';
import DoctoralTimeline from '../sections/DoctoralTimeline/DoctoralTimeline';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralAccreditationsSummary from '../sections/DoctoralAccreditationsSummary/DoctoralAccreditationsSummary';
import DoctoralSampleMaterials from '../sections/DoctoralSampleMaterials/DoctoralSampleMaterials';
import DoctoralCredentials from '../sections/DoctoralCredentials/DoctoralCredentials';
import DoctoralPathComparison from '../sections/DoctoralPathComparison/DoctoralPathComparison';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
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
        />
        <DoctoralOutcomes
          data={ALL_PHD_DATA.whoPursues}
          columns={4}
          surface={false}
          align="left"
        />
        <DoctoralOutcomes
          data={ALL_PHD_DATA.achievements}
          columns={5}
          surface={true}
          align="left"
        />
        <DoctoralThemeGrid
          data={ALL_PHD_DATA.disciplines}
          surface={false}
          columns={3}
        />
        <DoctoralTimeline
          data={ALL_PHD_DATA.researchProcess}
          surface={true}
          columns={2}
        />
        <DoctoralAdvantages
          data={ALL_PHD_DATA.researchImpact}
          columns={3}
          surface={false}
        />
        <DoctoralAccreditationsSummary
          data={ALL_PHD_DATA.accreditations}
          surface={true}
        />
        <DoctoralSampleMaterials
          data={ALL_PHD_DATA.sampleCertificate}
          surface={false}
        />
        <DoctoralCredentials
          data={ALL_PHD_DATA.certificateShowcase}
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
        <DoctoralTimeline
          data={ALL_PHD_DATA.applicationJourney}
          surface={true}
          columns={2}
        />
        <Faq
          eyebrow="Questions answered"
          title="PhD Frequently Asked Questions"
          subtitle="Comprehensive answers about pursuing a Doctor of Philosophy."
          items={ALL_PHD_DATA.faqs}
          surface={false}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Explore research pathways, supervisor matching, and globally recognised PhD programmes — speak with one of our doctoral advisers at no obligation."
          primaryLabel="Book a Free Consultation"
          secondaryLabel="Explore All Doctoral Pathways"
          secondaryTarget={{ page: 'home', hash: '#programs' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
