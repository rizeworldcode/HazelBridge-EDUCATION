import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import PostdocAchieve from '../sections/PostdocAchieve/PostdocAchieve';
import PostdocGuidance from '../sections/PostdocGuidance/PostdocGuidance';
import DoctoralAccreditationsSummary from '../sections/DoctoralAccreditationsSummary/DoctoralAccreditationsSummary';
import DoctoralSampleMaterials from '../sections/DoctoralSampleMaterials/DoctoralSampleMaterials';
import PostdocEligibility from '../sections/PostdocEligibility/PostdocEligibility';
import Process from '../sections/Process/Process';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { useRouter } from '../context/useRouter';
import { POST_DOCTORATE_DATA } from '../data/postDoctorateData';

/**
 * Post-Doctoral Fellowship overview page for existing doctoral holders
 * seeking institutional affiliation and advanced research distinction.
 */
export default function PostDoctoratePage() {
  const { navigate } = useRouter();

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={POST_DOCTORATE_DATA.hero.eyebrow}
          title={POST_DOCTORATE_DATA.hero.title}
          subtitle={POST_DOCTORATE_DATA.hero.subtitle}
          primaryLabel={POST_DOCTORATE_DATA.hero.primaryLabel}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          secondaryLabel={POST_DOCTORATE_DATA.hero.secondaryLabel}
          onSecondaryClick={() => navigate('home', '#programs')}
        />
        <DoctoralOverviewSplit
          data={POST_DOCTORATE_DATA.overview}
          surface={false}
        />
        <PostdocAchieve data={POST_DOCTORATE_DATA.achieve} />
        <PostdocGuidance
          data={POST_DOCTORATE_DATA.guidance}
          sectionId="postdoc-universities"
          surface={true}
          showButton={true}
        />
        <DoctoralAccreditationsSummary
          data={POST_DOCTORATE_DATA.accreditations}
          surface={false}
        />
        <DoctoralSampleMaterials
          data={POST_DOCTORATE_DATA.sampleCertificate}
          surface={true}
        />
        <PostdocEligibility
          data={POST_DOCTORATE_DATA.eligibility}
          surface={false}
        />
        <Process
          sectionId="postdoc-process"
          eyebrow={POST_DOCTORATE_DATA.process.eyebrow}
          title={POST_DOCTORATE_DATA.process.title}
          subtitle={POST_DOCTORATE_DATA.process.subtitle}
          steps={POST_DOCTORATE_DATA.process.steps}
          surface={true}
          connected={true}
        />
        <AcademicGuidanceBanner
          white={false}
          eyebrow={POST_DOCTORATE_DATA.guidanceBanner.eyebrow}
          title={POST_DOCTORATE_DATA.guidanceBanner.title}
          subtitle={POST_DOCTORATE_DATA.guidanceBanner.subtitle}
          ctaLabel={POST_DOCTORATE_DATA.guidanceBanner.ctaLabel}
          onCtaClick={() => navigate('contact', '#consultation-form')}
        />
        <Faq
          eyebrow={POST_DOCTORATE_DATA.faqsMeta.eyebrow}
          title={POST_DOCTORATE_DATA.faqsMeta.title}
          subtitle={POST_DOCTORATE_DATA.faqsMeta.subtitle}
          items={POST_DOCTORATE_DATA.faqs}
          surface={true}
        />
        <AiAdviserCta
          eyebrow={POST_DOCTORATE_DATA.finalCta.eyebrow}
          title={POST_DOCTORATE_DATA.finalCta.title}
          subtitle={POST_DOCTORATE_DATA.finalCta.subtitle}
          showActions={true}
          primaryLabel={POST_DOCTORATE_DATA.finalCta.primaryLabel}
          primaryTarget={{ page: 'contact', hash: '#consultation-form' }}
          secondaryLabel={POST_DOCTORATE_DATA.finalCta.secondaryLabel}
          secondaryTarget={{ page: 'home', hash: '#programs' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
