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
import { AI_TECH_CTA_DATA, AI_TECH_FAQ_DATA } from '../data/agenticAiData';

/**
 * Programme page for Agentic AI & Automation Mastery (route: /programs/agentic-ai).
 */
export default function AgenticAiPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiTechHero />
        <AiTechOverview />
        <AiTechTopics />
        <AiTechOutcomes />
        <AiTechLearners />
        <AiTechPractice />
        <Faq
          eyebrow={AI_TECH_FAQ_DATA.eyebrow}
          title={AI_TECH_FAQ_DATA.title}
          subtitle={AI_TECH_FAQ_DATA.subtitle}
          items={AI_TECH_FAQ_DATA.items}
          surface={true}
        />
        <NextStepCta
          eyebrow={AI_TECH_CTA_DATA.eyebrow}
          title={AI_TECH_CTA_DATA.title}
          subtitle={AI_TECH_CTA_DATA.subtitle}
          primaryLabel={AI_TECH_CTA_DATA.primaryLabel}
          primaryTarget={AI_TECH_CTA_DATA.primaryTarget}
          secondaryLabel={AI_TECH_CTA_DATA.secondaryLabel}
          secondaryTarget={AI_TECH_CTA_DATA.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
