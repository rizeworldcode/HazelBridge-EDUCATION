import cyberHeroImg from '../assets/dcs-hero-ai.jpg';
import Navbar from '../components/Navbar/Navbar';
import {
  AiTechHero,
  AiTechLearners,
  AiTechOutcomes,
  AiTechOverview,
  AiTechPractice,
  AiTechTopics,
} from '../sections/AiTechCourses/AiTechCourses';
import Faq from '../sections/Faq/Faq';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  CYBER_MASTERY_CTA_DATA,
  CYBER_MASTERY_FAQ_DATA,
  CYBER_MASTERY_HERO_DATA,
  CYBER_MASTERY_LEARNERS_DATA,
  CYBER_MASTERY_OUTCOMES_DATA,
  CYBER_MASTERY_OVERVIEW_DATA,
  CYBER_MASTERY_PRACTICE_DATA,
  CYBER_MASTERY_TOPICS_DATA,
} from '../data/cybersecurityData';

/**
 * Programme page for Cybersecurity & AI Mastery (route: /programs/cybersecurity-ai).
 */
export default function CybersecurityPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiTechHero
          data={CYBER_MASTERY_HERO_DATA}
          overviewId="cyber-overview"
          imageSrc={cyberHeroImg}
          imageAlt="Cybersecurity and AI digital protection overview"
        />
        <AiTechOverview
          data={CYBER_MASTERY_OVERVIEW_DATA}
          sectionId="cyber-overview"
        />
        <AiTechTopics data={CYBER_MASTERY_TOPICS_DATA} />
        <AiTechOutcomes data={CYBER_MASTERY_OUTCOMES_DATA} />
        <AiTechLearners data={CYBER_MASTERY_LEARNERS_DATA} />
        <AiTechPractice data={CYBER_MASTERY_PRACTICE_DATA} />
        <Faq
          eyebrow={CYBER_MASTERY_FAQ_DATA.eyebrow}
          title={CYBER_MASTERY_FAQ_DATA.title}
          subtitle={CYBER_MASTERY_FAQ_DATA.subtitle}
          items={CYBER_MASTERY_FAQ_DATA.items}
          surface={true}
        />
        <NextStepCta
          eyebrow={CYBER_MASTERY_CTA_DATA.eyebrow}
          title={CYBER_MASTERY_CTA_DATA.title}
          subtitle={CYBER_MASTERY_CTA_DATA.subtitle}
          primaryLabel={CYBER_MASTERY_CTA_DATA.primaryLabel}
          primaryTarget={CYBER_MASTERY_CTA_DATA.primaryTarget}
          secondaryLabel={CYBER_MASTERY_CTA_DATA.secondaryLabel}
          secondaryTarget={CYBER_MASTERY_CTA_DATA.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
