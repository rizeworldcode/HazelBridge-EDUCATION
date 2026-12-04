import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import DoctoralCreditStructure from '../sections/DoctoralCreditStructure/DoctoralCreditStructure';
import AiJourney from '../sections/AiJourney/AiJourney';
import DoctoralAlumni from '../sections/DoctoralAlumni/DoctoralAlumni';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import DoctoralAdmissionsFees from '../sections/DoctoralAdmissionsFees/DoctoralAdmissionsFees';
import AiToolsStack from '../sections/AiToolsStack/AiToolsStack';
import Faq from '../sections/Faq/Faq';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  FCU_ADMISSIONS_AND_FEES,
  FCU_BASE_HERO,
  FCU_DISSERTATION_PHASES,
  FCU_FACULTY,
  FCU_FAQS,
  FCU_KEY_HIGHLIGHTS,
  FCU_LEARNING_OUTCOMES,
  FCU_SPECIALISATIONS,
  FCU_TOOLS_LIST,
  FCU_UNIVERSITY_BENEFITS,
} from '../data/floridaCoastalDbaData';

/**
 * Florida Coastal University (United States) DBA programme page with
 * interactive specialisation switcher across Finance, IT, Management, and Marketing.
 */
export default function FloridaCoastalDbaPage() {
  const [activeSpecId, setActiveSpecId] = useState('finance');
  const spec =
    FCU_SPECIALISATIONS.find((item) => item.id === activeSpecId) ||
    FCU_SPECIALISATIONS[0];

  const heroData = {
    ...FCU_BASE_HERO,
    title: spec.heroTitle,
    subtitle: spec.heroSubtitle,
  };

  const aboutSplitData = {
    eyebrow: spec.aboutEyebrow,
    title: spec.aboutTitle,
    paragraphs: spec.aboutParagraphs,
    listCard: {
      title: spec.whyChooseTitle,
      items: spec.whyChooseItems,
    },
  };

  const creditBlocks = [
    { value: '30', unit: 'Credits', label: 'Core Courses' },
    { value: '18', unit: 'Credits', label: spec.specialisationCreditsLabel },
    { value: '12', unit: 'Credits', label: 'Dissertation Research' },
  ];

  const careerData = {
    eyebrow: spec.careerEyebrow,
    title: spec.careerTitle,
    subtitle: spec.careerSubtitle,
    cards: spec.careerCards,
  };

  const skillsToolsTabs = [
    {
      id: 'capabilities-stack',
      label: 'Capabilities',
      columns: [
        {
          id: 'core-skills',
          heading: spec.skillsTitle.toUpperCase(),
          accent: 'blue',
          items: spec.skillsItems,
        },
        {
          id: 'research-tools',
          heading: 'RESEARCH & ANALYTICS PLATFORMS',
          accent: 'purple',
          items: FCU_TOOLS_LIST,
        },
      ],
    },
  ];

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero
          data={heroData}
          specialisations={FCU_SPECIALISATIONS}
          activeSpecId={spec.id}
          onSelectSpec={setActiveSpecId}
        />
        <DoctoralAdvantages
          data={FCU_KEY_HIGHLIGHTS}
          columns={4}
          surface={true}
        />
        <DoctoralOverviewSplit data={aboutSplitData} surface={false} />
        <DoctoralSpecialisations
          data={FCU_LEARNING_OUTCOMES}
          columns={4}
          surface={true}
        />
        <DoctoralCreditStructure
          eyebrow={spec.curriculumEyebrow}
          title={spec.curriculumTitle}
          subtitle={spec.curriculumSubtitle}
          blocks={creditBlocks}
          surface={false}
        />
        <AiJourney
          sectionId="fcu-research"
          eyebrow="Research & dissertation"
          title="Dissertation Milestones & Publication"
          subtitle="Structured 4-stage research pathway culminating in committee defence and scholarly publication."
          months={FCU_DISSERTATION_PHASES}
        />
        <DoctoralAlumni data={FCU_FACULTY} columns={2} surface={false} />
        <DoctoralOutcomes data={careerData} columns={4} surface={true} />
        <DoctoralAdmissionsFees
          data={FCU_ADMISSIONS_AND_FEES}
          feesTitle={`${spec.label} DBA Tuition`}
          surface={false}
        />
        <AiToolsStack
          eyebrow="Capabilities"
          title="Skills & Tools"
          subtitle="What you build and work with during the programme."
          tabs={skillsToolsTabs}
        />
        <DoctoralOutcomes
          data={FCU_UNIVERSITY_BENEFITS}
          columns={5}
          surface={false}
        />
        <Faq
          eyebrow="FAQ"
          title="Frequently Asked Questions"
          subtitle="About the Florida Coastal University DBA."
          items={FCU_FAQS}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle={spec.ctaSubtitle}
          primaryLabel="Book a Free Consultation"
          middleLabel={spec.brochureLabel}
          secondaryLabel="Explore All DBA Programmes"
          secondaryTarget={{ page: 'all-dba' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
