import corporateHeroImg from '../assets/dcs-career-team.jpg';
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
  CORPORATE_CTA_DATA,
  CORPORATE_FAQ_DATA,
  CORPORATE_HERO_DATA,
  CORPORATE_LEARNERS_DATA,
  CORPORATE_OUTCOMES_DATA,
  CORPORATE_OVERVIEW_DATA,
  CORPORATE_PRACTICE_DATA,
  CORPORATE_TOPICS_DATA,
} from '../data/corporateTrainingData';

/**
 * Programme page for Corporate Training (route: /programs/corporate-training).
 */
export default function CorporateTrainingPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiTechHero
          data={CORPORATE_HERO_DATA}
          overviewId="corporate-overview"
          imageSrc={corporateHeroImg}
          imageAlt="Corporate team workforce training and development"
        />
        <AiTechOverview
          data={CORPORATE_OVERVIEW_DATA}
          sectionId="corporate-overview"
        />
        <AiTechTopics data={CORPORATE_TOPICS_DATA} />
        <AiTechOutcomes data={CORPORATE_OUTCOMES_DATA} />
        <AiTechLearners data={CORPORATE_LEARNERS_DATA} />
        <AiTechPractice data={CORPORATE_PRACTICE_DATA} />
        <Faq
          eyebrow={CORPORATE_FAQ_DATA.eyebrow}
          title={CORPORATE_FAQ_DATA.title}
          subtitle={CORPORATE_FAQ_DATA.subtitle}
          items={CORPORATE_FAQ_DATA.items}
          surface={true}
        />
        <NextStepCta
          eyebrow={CORPORATE_CTA_DATA.eyebrow}
          title={CORPORATE_CTA_DATA.title}
          subtitle={CORPORATE_CTA_DATA.subtitle}
          primaryLabel={CORPORATE_CTA_DATA.primaryLabel}
          primaryTarget={CORPORATE_CTA_DATA.primaryTarget}
          secondaryLabel={CORPORATE_CTA_DATA.secondaryLabel}
          secondaryTarget={CORPORATE_CTA_DATA.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
