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

/**
 * Main landing page composing modular layout components and sections.
 */
export default function HomePage() {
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
        <FeaturedProgram />
        <UniversityNetwork />
        <SuccessStories />
        <Process />
        <Faq />
        <NextStepCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
