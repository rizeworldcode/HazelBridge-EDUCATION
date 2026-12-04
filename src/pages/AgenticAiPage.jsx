import Navbar from '../components/Navbar/Navbar';
import AiHero from '../sections/AiHero/AiHero';
import AiOpportunity from '../sections/AiOpportunity/AiOpportunity';
import AiAudience from '../sections/AiAudience/AiAudience';
import AiJourney from '../sections/AiJourney/AiJourney';
import AiToolsStack from '../sections/AiToolsStack/AiToolsStack';
import AiMentorship from '../sections/AiMentorship/AiMentorship';
import AiCareerOutcomes from '../sections/AiCareerOutcomes/AiCareerOutcomes';
import AiSalary from '../sections/AiSalary/AiSalary';
import AiCredentials from '../sections/AiCredentials/AiCredentials';
import AiCertificate from '../sections/AiCertificate/AiCertificate';
import AiUpgradePaths from '../sections/AiUpgradePaths/AiUpgradePaths';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { AI_FAQ_ITEMS } from '../data/agenticAiData';

/**
 * Complete program page for Agentic AI & Automation Mastery.
 */
export default function AgenticAiPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiHero />
        <AiOpportunity />
        <AiAudience />
        <AiJourney />
        <AiToolsStack />
        <AiMentorship />
        <AiCareerOutcomes />
        <AiSalary />
        <AiCredentials />
        <AiCertificate />
        <AiUpgradePaths />
        <Faq
          eyebrow="COMMON QUESTIONS"
          title="Frequently Asked Questions"
          items={AI_FAQ_ITEMS}
        />
        <AiAdviserCta />
        <AcademicGuidanceBanner />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
