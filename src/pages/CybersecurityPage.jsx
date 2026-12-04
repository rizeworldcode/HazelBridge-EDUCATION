import Navbar from '../components/Navbar/Navbar';
import AiHero from '../sections/AiHero/AiHero';
import AiOpportunity from '../sections/AiOpportunity/AiOpportunity';
import AiAudience from '../sections/AiAudience/AiAudience';
import AiJourney from '../sections/AiJourney/AiJourney';
import CareerLaunch from '../sections/CareerLaunch/CareerLaunch';
import AiToolsStack from '../sections/AiToolsStack/AiToolsStack';
import AiCareerOutcomes from '../sections/AiCareerOutcomes/AiCareerOutcomes';
import AiSalary from '../sections/AiSalary/AiSalary';
import AiCredentials from '../sections/AiCredentials/AiCredentials';
import AiCertificate from '../sections/AiCertificate/AiCertificate';
import AiUpgradePaths from '../sections/AiUpgradePaths/AiUpgradePaths';
import GraduateOutcomes from '../sections/GraduateOutcomes/GraduateOutcomes';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import AcademicGuidanceBanner from '../sections/AcademicGuidanceBanner/AcademicGuidanceBanner';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  CYBER_AUDIENCE_SUBTITLE,
  CYBER_AUDIENCE_TABS,
  CYBER_CAREER_OUTCOMES,
  CYBER_CAREER_OUTCOMES_SUBTITLE,
  CYBER_CREDENTIALS,
  CYBER_CREDENTIALS_SUBTITLE,
  CYBER_FAQ_ITEMS,
  CYBER_HERO_DATA,
  CYBER_JOURNEY,
  CYBER_OPPORTUNITY,
  CYBER_SALARY,
  CYBER_TOOLS_SUBTITLE,
  CYBER_TOOLS_TABS,
  CYBER_UPGRADE_PATHS,
} from '../data/cybersecurityData';

/**
 * Dedicated program page for Cybersecurity & AI Mastery.
 */
export default function CybersecurityPage() {
  return (
    <>
      <Navbar />
      <main>
        <AiHero data={CYBER_HERO_DATA} curriculumId="cyber-curriculum" />
        <AiOpportunity
          eyebrow={CYBER_OPPORTUNITY.eyebrow}
          title={CYBER_OPPORTUNITY.title}
          subtitle={CYBER_OPPORTUNITY.subtitle}
          cards={CYBER_OPPORTUNITY.cards}
        />
        <AiAudience
          subtitle={CYBER_AUDIENCE_SUBTITLE}
          tabs={CYBER_AUDIENCE_TABS}
        />
        <AiJourney
          sectionId="cyber-curriculum"
          eyebrow={CYBER_JOURNEY.eyebrow}
          title={CYBER_JOURNEY.title}
          subtitle={CYBER_JOURNEY.subtitle}
          months={CYBER_JOURNEY.months}
        />
        <CareerLaunch />
        <AiToolsStack
          subtitle={CYBER_TOOLS_SUBTITLE}
          tabs={CYBER_TOOLS_TABS}
        />
        <AiCareerOutcomes
          subtitle={CYBER_CAREER_OUTCOMES_SUBTITLE}
          roles={CYBER_CAREER_OUTCOMES}
        />
        <AiSalary
          title={CYBER_SALARY.title}
          subtitle={CYBER_SALARY.subtitle}
          levels={CYBER_SALARY.levels}
        />
        <AiCredentials
          subtitle={CYBER_CREDENTIALS_SUBTITLE}
          credentials={CYBER_CREDENTIALS}
        />
        <AiCertificate
          programmeName="Cybersecurity & AI Mastery"
          certificateCourse="6 Months Professional Cybersecurity & AI Mastery"
        />
        <AiUpgradePaths paths={CYBER_UPGRADE_PATHS} />
        <GraduateOutcomes />
        <Faq
          eyebrow="Common Questions"
          title="Frequently Asked Questions"
          items={CYBER_FAQ_ITEMS}
        />
        <AiAdviserCta />
        <AcademicGuidanceBanner />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
