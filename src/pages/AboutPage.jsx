import Navbar from '../components/Navbar/Navbar';
import AboutHero from '../sections/AboutHero/AboutHero';
import OurStory from '../sections/OurStory/OurStory';
import Purpose from '../sections/Purpose/Purpose';
import WhyWeExist from '../sections/WhyWeExist/WhyWeExist';
import WhatMakesUsDifferent from '../sections/WhatMakesUsDifferent/WhatMakesUsDifferent';
import AboutMetrics from '../sections/AboutMetrics/AboutMetrics';
import GlobalReach from '../sections/GlobalReach/GlobalReach';
import ExecutivePhilosophy from '../sections/ExecutivePhilosophy/ExecutivePhilosophy';
import AcademicAdvancement from '../sections/AcademicAdvancement/AcademicAdvancement';
import FounderLetter from '../sections/FounderLetter/FounderLetter';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { ABOUT_NEXT_STEP_DATA } from '../data/aboutData';

/**
 * Full About page presenting HazelBridge's story, objective, approach, reach, and team message.
 */
export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        <AboutHero />
        <OurStory />
        <Purpose />
        <WhyWeExist />
        <WhatMakesUsDifferent />
        <AboutMetrics />
        <GlobalReach />
        <ExecutivePhilosophy />
        <AcademicAdvancement />
        <FounderLetter />
        <NextStepCta
          eyebrow={ABOUT_NEXT_STEP_DATA.eyebrow}
          title={ABOUT_NEXT_STEP_DATA.title}
          subtitle={ABOUT_NEXT_STEP_DATA.subtitle}
          primaryLabel={ABOUT_NEXT_STEP_DATA.primaryLabel}
          primaryTarget={ABOUT_NEXT_STEP_DATA.primaryTarget}
          secondaryLabel={ABOUT_NEXT_STEP_DATA.secondaryLabel}
          secondaryTarget={ABOUT_NEXT_STEP_DATA.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
