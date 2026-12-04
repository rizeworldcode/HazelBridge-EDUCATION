import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import DoctoralDirectory from '../sections/DoctoralDirectory/DoctoralDirectory';
import DoctoralPathComparison from '../sections/DoctoralPathComparison/DoctoralPathComparison';
import DoctoralThemeGrid from '../sections/DoctoralThemeGrid/DoctoralThemeGrid';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralAccreditationsSummary from '../sections/DoctoralAccreditationsSummary/DoctoralAccreditationsSummary';
import DoctoralSampleMaterials from '../sections/DoctoralSampleMaterials/DoctoralSampleMaterials';
import DoctoralTimeline from '../sections/DoctoralTimeline/DoctoralTimeline';
import DoctoralAdmissionPath from '../sections/DoctoralAdmissionPath/DoctoralAdmissionPath';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { useRouter } from '../context/useRouter';
import { ALL_DBA_DATA } from '../data/allDbaData';

/**
 * Overview directory page comparing all partner Doctor of Business Administration (DBA) pathways.
 */
export default function AllDbaPage() {
  const { navigate } = useRouter();

  const scrollToUniversities = () => {
    const el = document.getElementById('dba-universities');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={ALL_DBA_DATA.hero.eyebrow}
          title={ALL_DBA_DATA.hero.title}
          subtitle={ALL_DBA_DATA.hero.subtitle}
          primaryLabel={ALL_DBA_DATA.hero.primaryLabel}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          secondaryLabel={ALL_DBA_DATA.hero.secondaryLabel}
          onSecondaryClick={scrollToUniversities}
        />
        <DoctoralDirectory
          data={ALL_DBA_DATA.directory}
          sectionId="dba-universities"
          surface={false}
        />
        <DoctoralPathComparison
          data={ALL_DBA_DATA.comparison}
          surface={false}
        />
        <DoctoralOutcomes
          data={ALL_DBA_DATA.whoPursues}
          columns={3}
          surface={true}
          align="left"
        />
        <DoctoralOutcomes
          data={ALL_DBA_DATA.careerOutcomes}
          columns={4}
          surface={false}
          align="left"
        />
        <DoctoralThemeGrid
          data={ALL_DBA_DATA.specializations}
          surface={true}
        />
        <DoctoralAccreditationsSummary
          data={ALL_DBA_DATA.accreditations}
          surface={false}
        />
        <DoctoralSampleMaterials
          data={ALL_DBA_DATA.sampleMaterials}
          surface={false}
        />
        <DoctoralTimeline
          data={ALL_DBA_DATA.journey}
          surface={true}
        />
        <DoctoralPathComparison
          data={ALL_DBA_DATA.successProfiles}
          surface={false}
          wide={true}
        />
        <DoctoralAdmissionPath
          data={ALL_DBA_DATA.admissionPath}
          surface={true}
        />
        <Faq
          eyebrow="QUESTIONS ANSWERED"
          title="DBA Frequently Asked Questions"
          subtitle="Everything you need to know about pursuing a Doctor of Business Administration."
          items={ALL_DBA_DATA.faqs}
          surface={false}
        />
        <AiAdviserCta
          eyebrow="EXPERT GUIDANCE"
          title="Speak with an Academic Adviser"
          subtitle="Compare DBA partner universities, accreditation fit, and timeline options with a dedicated doctoral adviser."
          primaryLabel="Book Your Free Consultation"
          secondaryLabel="Explore PhD Programmes"
          secondaryTarget={{ page: 'all-phd' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
