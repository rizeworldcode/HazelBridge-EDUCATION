import PageHero from '../components/PageHero/PageHero';
import Navbar from '../components/Navbar/Navbar';
import FeaturedProgram from '../sections/FeaturedProgram/FeaturedProgram';
import ProgramOverview from '../sections/ProgramOverview/ProgramOverview';
import Faq from '../sections/Faq/Faq';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { useRouter } from '../context/useRouter';
import { AI_LEADERS_HERO, AI_LEADERS_OVERVIEW } from '../data/aiLeadersData';

/**
 * Programme overview page for AI for Business Leaders (AI & Tech Courses).
 */
export default function AiBusinessLeadersPage() {
  const { navigate } = useRouter();

  return (
    <>
      <Navbar />
      <main>
        <PageHero
          eyebrow={AI_LEADERS_HERO.eyebrow}
          title={AI_LEADERS_HERO.title}
          subtitle={AI_LEADERS_HERO.subtitle}
          onPrimaryClick={() => navigate('contact', '#consultation-form')}
          onSecondaryClick={() => navigate('home', '#programs')}
        />
        <FeaturedProgram />
        <ProgramOverview data={AI_LEADERS_OVERVIEW} />
        <Faq />
        <NextStepCta />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
