import Navbar from '../components/Navbar/Navbar';
import Hero from '../sections/Hero/Hero';
import AcademicNetwork from '../sections/AcademicNetwork/AcademicNetwork';
import Programs from '../sections/Programs/Programs';
import TransformationJourney from '../sections/TransformationJourney/TransformationJourney';
import FindYourPath from '../sections/FindYourPath/FindYourPath';
import Advantage from '../sections/Advantage/Advantage';
import FeaturedProgram from '../sections/FeaturedProgram/FeaturedProgram';
import UniversityNetwork from '../sections/UniversityNetwork/UniversityNetwork';
import SuccessStories from '../sections/SuccessStories/SuccessStories';
import Process from '../sections/Process/Process';
import Faq from '../sections/Faq/Faq';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { useRouter } from '../context/useRouter';
import {
  HOME_FAQ,
  HOME_FEATURED_AI,
  HOME_NEXT_STEP,
  HOME_PROCESS,
} from '../data/homeSectionOverrides';

/**
 * Main landing page composing modular layout components and sections.
 */
export default function HomePage() {
  const { navigate } = useRouter();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <AcademicNetwork />
        <Programs />
        <TransformationJourney />
        <FindYourPath />
        <Advantage />
        <FeaturedProgram data={HOME_FEATURED_AI} />
        <UniversityNetwork />
        <SuccessStories />
        <Process
          eyebrow={HOME_PROCESS.eyebrow}
          title={HOME_PROCESS.title}
          subtitle={HOME_PROCESS.subtitle}
          steps={HOME_PROCESS.steps}
          ctaLabel={HOME_PROCESS.ctaLabel}
          ctaHref={HOME_PROCESS.ctaHref}
          onCtaClick={() => navigate('home', '#programs')}
        />
        <Faq
          eyebrow={HOME_FAQ.eyebrow}
          title={HOME_FAQ.title}
          items={HOME_FAQ.items}
          footerNote={HOME_FAQ.footerNote}
        />
        <NextStepCta
          eyebrow={HOME_NEXT_STEP.eyebrow}
          title={HOME_NEXT_STEP.title}
          subtitle={HOME_NEXT_STEP.subtitle}
          primaryLabel={HOME_NEXT_STEP.primaryLabel}
          primaryTarget={HOME_NEXT_STEP.primaryTarget}
          secondaryLabel={HOME_NEXT_STEP.secondaryLabel}
          secondaryTarget={HOME_NEXT_STEP.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
