import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import DoctoralDirectory from '../sections/DoctoralDirectory/DoctoralDirectory';
import DoctoralPathComparison from '../sections/DoctoralPathComparison/DoctoralPathComparison';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralThemeGrid from '../sections/DoctoralThemeGrid/DoctoralThemeGrid';
import DoctoralAccreditationsSummary from '../sections/DoctoralAccreditationsSummary/DoctoralAccreditationsSummary';
import DoctoralSampleMaterials from '../sections/DoctoralSampleMaterials/DoctoralSampleMaterials';
import DoctoralTimeline from '../sections/DoctoralTimeline/DoctoralTimeline';
import DoctoralAdmissionPath from '../sections/DoctoralAdmissionPath/DoctoralAdmissionPath';
import Faq from '../sections/Faq/Faq';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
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
          showActions={true}
          primaryLabel={ALL_DBA_DATA.hero.primaryLabel}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          secondaryLabel={ALL_DBA_DATA.hero.secondaryLabel}
          onSecondaryClick={scrollToUniversities}
        />
        <DoctoralDirectory
          data={ALL_DBA_DATA.directory}
          sectionId="dba-universities"
          surface={false}
          includePaused={true}
        />
        <DoctoralPathComparison
          data={ALL_DBA_DATA.comparison}
          surface={true}
        />
        <DoctoralOutcomes
          data={ALL_DBA_DATA.whoPursues}
          columns={4}
          surface={false}
          align="left"
        />
        <DoctoralOutcomes
          data={ALL_DBA_DATA.careerOutcomes}
          columns={4}
          surface={true}
          align="left"
        />
        <DoctoralThemeGrid
          data={ALL_DBA_DATA.specializations}
          surface={false}
        />
        <DoctoralAccreditationsSummary
          data={ALL_DBA_DATA.accreditations}
          surface={true}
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
          eyebrow={ALL_DBA_DATA.faqsMeta.eyebrow}
          title={ALL_DBA_DATA.faqsMeta.title}
          subtitle={ALL_DBA_DATA.faqsMeta.subtitle}
          items={ALL_DBA_DATA.faqs}
          surface={false}
        />
        <NextStepCta
          eyebrow={ALL_DBA_DATA.nextAcademicStep.eyebrow}
          title={ALL_DBA_DATA.nextAcademicStep.title}
          subtitle={ALL_DBA_DATA.nextAcademicStep.subtitle}
          primaryLabel={ALL_DBA_DATA.nextAcademicStep.primaryLabel}
          primaryTarget={ALL_DBA_DATA.nextAcademicStep.primaryTarget}
          secondaryLabel={ALL_DBA_DATA.nextAcademicStep.secondaryLabel}
          secondaryTarget={ALL_DBA_DATA.nextAcademicStep.secondaryTarget}
        />
        <AcademicGuidanceBanner
          white={true}
          eyebrow={ALL_DBA_DATA.scholarshipBanner.eyebrow}
          title={ALL_DBA_DATA.scholarshipBanner.title}
          subtitle={ALL_DBA_DATA.scholarshipBanner.subtitle}
          ctaLabel={ALL_DBA_DATA.scholarshipBanner.ctaLabel}
          onCtaClick={() => navigate('contact', '#consultation-form')}
        />
        <AiAdviserCta
          eyebrow={ALL_DBA_DATA.closingCta.eyebrow}
          title={ALL_DBA_DATA.closingCta.title}
          subtitle={ALL_DBA_DATA.closingCta.subtitle}
          showActions={true}
          primaryLabel={ALL_DBA_DATA.closingCta.primaryLabel}
          primaryTarget={ALL_DBA_DATA.closingCta.primaryTarget}
          secondaryLabel={ALL_DBA_DATA.closingCta.secondaryLabel}
          secondaryTarget={ALL_DBA_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
