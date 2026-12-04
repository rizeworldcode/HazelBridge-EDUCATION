import { useState } from 'react';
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
import {
  DCS_ADMISSIONS_AND_FEES,
  DCS_BASE_HERO,
  DCS_CAPABILITIES,
  DCS_FACULTY_COACHES,
  DCS_FAQS,
  DCS_KEY_HIGHLIGHTS,
  DCS_SPECIALISATIONS,
  DCS_UNIVERSITY_DARK,
} from '../data/dcsData';
import { FCU_DISSERTATION_PHASES } from '../data/floridaCoastalDbaData';

/**
 * Florida Coastal University Doctor of Computer Science (DCS) programme page
 * matching all screenshot layouts: split hero with floating 8-cell metadata card,
 * key highlights, dual about/outcomes checklist cards, photo + career roles split,
 * standalone admissions + 6-step how-to-apply, and 2-card tuition summary.
 */
export default function DcsPage() {
  const [activeSpecId, setActiveSpecId] = useState('artificial-intelligence');
  const spec =
    DCS_SPECIALISATIONS.find((item) => item.id === activeSpecId) ||
    DCS_SPECIALISATIONS[0];

  const heroData = {
    ...DCS_BASE_HERO,
    title: spec.heroTitle,
    subtitle: spec.heroSubtitle,
  };

  const aboutData = {
    eyebrow: spec.aboutEyebrow,
    title: spec.aboutTitle,
    paragraphs: spec.aboutParagraphs,
    image: spec.aboutImage,
    imageAlt: spec.aboutImageAlt,
    leftCard: {
      title: spec.whyChooseTitle,
      items: spec.whyChooseItems,
    },
    rightCard: {
      title: spec.outcomesTitle,
      items: spec.outcomesItems,
    },
  };

  const creditBlocks = [
    { value: '30', unit: 'Credits', label: 'Core Computer Science Courses' },
    { value: '18', unit: 'Credits', label: spec.specialisationCreditsLabel },
    { value: '12', unit: 'Credits', label: 'Dissertation Research' },
  ];

  const careerSplitData = {
    eyebrow: spec.careerEyebrow,
    title: spec.careerTitle,
    subtitle: spec.careerSubtitle,
    image: spec.careerImage,
    imageAlt: spec.careerImageAlt,
    listTitle: 'Roles you can pursue',
    roles: spec.careerRoles,
  };

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero
          layout="split"
          data={heroData}
          specialisations={DCS_SPECIALISATIONS}
          activeSpecId={spec.id}
          onSelectSpec={setActiveSpecId}
        />
        <DoctoralAdvantages
          data={DCS_KEY_HIGHLIGHTS}
          columns={4}
          surface={false}
        />
        <DoctoralAboutDualCards data={aboutData} surface={true} />
        <DoctoralCreditStructure
          eyebrow="60 credit hours"
          title={spec.curriculumTitle}
          subtitle="Core computer science foundations, domain specialisation coursework and a mentored applied dissertation."
          blocks={creditBlocks}
          surface={false}
        />
        <AiJourney
          sectionId="dcs-research"
          eyebrow="Research & dissertation"
          title="Dissertation Milestones & Publication"
          subtitle="Structured 4-stage research pathway culminating in committee defence and peer-reviewed publication."
          months={FCU_DISSERTATION_PHASES}
        />
        <DoctoralUniversityFaculty
          data={DCS_FACULTY_COACHES}
          surface={true}
        />
        <DoctoralCareerSplit data={careerSplitData} surface={false} />
        <DoctoralAdmissionsFees
          data={DCS_ADMISSIONS_AND_FEES}
          hideFeesCard={true}
          surface={true}
        />
        <DoctoralTuitionCards
          data={DCS_ADMISSIONS_AND_FEES.fees}
          title={`${spec.label} DCS Tuition`}
          surface={false}
        />
        <DoctoralSkillsTools data={DCS_CAPABILITIES} surface={true} />
        <DoctoralAdvantages
          data={DCS_UNIVERSITY_DARK}
          columns={3}
          dark={true}
        />
        <Faq
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="About the Florida Coastal University DCS."
          items={DCS_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle={`Check your eligibility and fees for the DCS in ${spec.label}, at no obligation.`}
          primaryLabel="Book a Free Consultation"
          middleLabel={`Download ${spec.label} Brochure`}
          secondaryLabel="Explore Doctoral Programmes"
          secondaryTarget={{ page: 'home', hash: '#programs' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
