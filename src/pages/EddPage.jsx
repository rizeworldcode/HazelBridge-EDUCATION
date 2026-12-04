import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralAboutDualCards from '../sections/DoctoralAboutDualCards/DoctoralAboutDualCards';
import DoctoralCreditStructure from '../sections/DoctoralCreditStructure/DoctoralCreditStructure';
import AiJourney from '../sections/AiJourney/AiJourney';
import DoctoralUniversityFaculty from '../sections/DoctoralUniversityFaculty/DoctoralUniversityFaculty';
import DoctoralCareerSplit from '../sections/DoctoralCareerSplit/DoctoralCareerSplit';
import DoctoralAdmissionsFees from '../sections/DoctoralAdmissionsFees/DoctoralAdmissionsFees';
import DoctoralTuitionCards from '../sections/DoctoralTuitionCards/DoctoralTuitionCards';
import DoctoralSkillsTools from '../sections/DoctoralSkillsTools/DoctoralSkillsTools';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { DCS_UNIVERSITY_DARK } from '../data/dcsData';
import {
  EDD_ABOUT_DUAL,
  EDD_ADMISSIONS_AND_FEES,
  EDD_CAPABILITIES,
  EDD_CAREER_SPLIT,
  EDD_CREDIT_BLOCKS,
  EDD_DISSERTATION_PHASES,
  EDD_FACULTY,
  EDD_FAQS,
  EDD_HERO_DATA,
  EDD_KEY_HIGHLIGHTS,
} from '../data/eddData';

/**
 * Florida Coastal University Doctor of Education Leadership (Ed.D.) page
 * sharing the exact DCS modular layout structure.
 */
export default function EddPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero layout="split" data={EDD_HERO_DATA} />
        <DoctoralAdvantages
          data={EDD_KEY_HIGHLIGHTS}
          columns={3}
          surface={false}
        />
        <DoctoralAboutDualCards data={EDD_ABOUT_DUAL} surface={true} />
        <DoctoralCreditStructure
          eyebrow="60 credit hours"
          title="Ed.D. Curriculum"
          subtitle="Core study, elective courses aligned to your goals and dissertation research. The programme also features a 3-credit capstone project on a real-world problem."
          blocks={EDD_CREDIT_BLOCKS}
          surface={false}
        />
        <AiJourney
          sectionId="edd-research"
          eyebrow="Research & dissertation"
          title="Dissertation Milestones & Publication"
          subtitle="From pressing issue identification through peer feedback, committee defence, and academic publication."
          months={EDD_DISSERTATION_PHASES}
        />
        <DoctoralUniversityFaculty data={EDD_FACULTY} surface={true} />
        <DoctoralCareerSplit data={EDD_CAREER_SPLIT} surface={false} />
        <DoctoralAdmissionsFees
          data={EDD_ADMISSIONS_AND_FEES}
          hideFeesCard={true}
          surface={true}
        />
        <DoctoralTuitionCards
          data={EDD_ADMISSIONS_AND_FEES.fees}
          title="Ed.D. Tuition"
          surface={false}
        />
        <DoctoralSkillsTools data={EDD_CAPABILITIES} surface={true} />
        <DoctoralAdvantages
          data={DCS_UNIVERSITY_DARK}
          columns={3}
          dark={true}
        />
        <Faq
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="About the Florida Coastal University Ed.D."
          items={EDD_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Check your eligibility and fees for the Ed.D., at no obligation."
          primaryLabel="Book a Free Consultation"
          middleLabel="Download Ed.D. Brochure"
          secondaryLabel="Explore Doctoral Programmes"
          secondaryTarget={{ page: 'home', hash: '#programs' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
