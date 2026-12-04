import Navbar from '../components/Navbar/Navbar';
import AboutHero from '../sections/AboutHero/AboutHero';
import WhyWeExist from '../sections/WhyWeExist/WhyWeExist';
import Purpose from '../sections/Purpose/Purpose';
import OurStory from '../sections/OurStory/OurStory';
import WhatMakesUsDifferent from '../sections/WhatMakesUsDifferent/WhatMakesUsDifferent';
import AboutMetrics from '../sections/AboutMetrics/AboutMetrics';
import GlobalReach from '../sections/GlobalReach/GlobalReach';
import ExecutivePhilosophy from '../sections/ExecutivePhilosophy/ExecutivePhilosophy';
import AcademicAdvancement from '../sections/AcademicAdvancement/AcademicAdvancement';
import FounderLetter from '../sections/FounderLetter/FounderLetter';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';

/**
 * Full About page presenting HazelBridge Education's philosophy, story, metrics, reach, and founder letter.
 */
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <WhyWeExist />
        <Purpose />
        <OurStory />
        <WhatMakesUsDifferent />
        <AboutMetrics />
        <GlobalReach />
        <ExecutivePhilosophy />
        <AcademicAdvancement />
        <FounderLetter />
        <NextStepCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
