import ibHeroImg from '../assets/edd-career.jpg';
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
  IB_PAGE_CTA_DATA,
  IB_PAGE_FAQ_DATA,
  IB_PAGE_HERO_DATA,
  IB_PAGE_LEARNERS_DATA,
  IB_PAGE_OUTCOMES_DATA,
  IB_PAGE_OVERVIEW_DATA,
  IB_PAGE_PRACTICE_DATA,
  IB_PAGE_TOPICS_DATA,
} from '../data/investmentBankingData';

/**
 * Programme page for Investment Banking (route: /programs/investment-banking).
 */
export default function InvestmentBankingPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <AiTechHero
          data={IB_PAGE_HERO_DATA}
          overviewId="ib-overview"
          imageSrc={ibHeroImg}
          imageAlt="Investment banking, corporate finance and global markets discussion"
        />
        <AiTechOverview
          data={IB_PAGE_OVERVIEW_DATA}
          sectionId="ib-overview"
        />
        <AiTechTopics data={IB_PAGE_TOPICS_DATA} />
        <AiTechOutcomes data={IB_PAGE_OUTCOMES_DATA} />
        <AiTechLearners data={IB_PAGE_LEARNERS_DATA} />
        <AiTechPractice data={IB_PAGE_PRACTICE_DATA} />
        <Faq
          eyebrow={IB_PAGE_FAQ_DATA.eyebrow}
          title={IB_PAGE_FAQ_DATA.title}
          subtitle={IB_PAGE_FAQ_DATA.subtitle}
          items={IB_PAGE_FAQ_DATA.items}
          surface={true}
        />
        <NextStepCta
          eyebrow={IB_PAGE_CTA_DATA.eyebrow}
          title={IB_PAGE_CTA_DATA.title}
          subtitle={IB_PAGE_CTA_DATA.subtitle}
          primaryLabel={IB_PAGE_CTA_DATA.primaryLabel}
          primaryTarget={IB_PAGE_CTA_DATA.primaryTarget}
          secondaryLabel={IB_PAGE_CTA_DATA.secondaryLabel}
          secondaryTarget={IB_PAGE_CTA_DATA.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
