import aiHeroImg from '../assets/dcs-hero-ai.jpg';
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
  AI_LEADERS_PAGE_CTA,
  AI_LEADERS_PAGE_FAQ,
  AI_LEADERS_PAGE_HERO,
  AI_LEADERS_PAGE_LEARNERS,
  AI_LEADERS_PAGE_OUTCOMES,
  AI_LEADERS_PAGE_OVERVIEW,
  AI_LEADERS_PAGE_PRACTICE,
  AI_LEADERS_PAGE_TOPICS,
} from '../data/aiLeadersData';

/**
 * Programme overview page for AI & Tech Courses (/programs/ai-business-leaders).
 */
export default function AiBusinessLeadersPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiTechHero
          data={AI_LEADERS_PAGE_HERO}
          overviewId="ai-leaders-overview"
          imageSrc={aiHeroImg}
          imageAlt="Artificial Intelligence and modern technology learning"
        />
        <AiTechOverview
          data={AI_LEADERS_PAGE_OVERVIEW}
          sectionId="ai-leaders-overview"
        />
        <AiTechTopics data={AI_LEADERS_PAGE_TOPICS} />
        <AiTechOutcomes data={AI_LEADERS_PAGE_OUTCOMES} />
        <AiTechLearners data={AI_LEADERS_PAGE_LEARNERS} />
        <AiTechPractice data={AI_LEADERS_PAGE_PRACTICE} />
        <Faq
          eyebrow={AI_LEADERS_PAGE_FAQ.eyebrow}
          title={AI_LEADERS_PAGE_FAQ.title}
          subtitle={AI_LEADERS_PAGE_FAQ.subtitle}
          items={AI_LEADERS_PAGE_FAQ.items}
          surface={true}
        />
        <NextStepCta
          eyebrow={AI_LEADERS_PAGE_CTA.eyebrow}
          title={AI_LEADERS_PAGE_CTA.title}
          subtitle={AI_LEADERS_PAGE_CTA.subtitle}
          primaryLabel={AI_LEADERS_PAGE_CTA.primaryLabel}
          primaryTarget={AI_LEADERS_PAGE_CTA.primaryTarget}
          secondaryLabel={AI_LEADERS_PAGE_CTA.secondaryLabel}
          secondaryTarget={AI_LEADERS_PAGE_CTA.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
