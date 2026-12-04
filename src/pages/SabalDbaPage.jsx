import { useState } from 'react';
import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralOverviewSplit from '../sections/DoctoralOverviewSplit/DoctoralOverviewSplit';
import DoctoralSpecialisations from '../sections/DoctoralSpecialisations/DoctoralSpecialisations';
import DoctoralCreditStructure from '../sections/DoctoralCreditStructure/DoctoralCreditStructure';
import DoctoralUniversityFaculty from '../sections/DoctoralUniversityFaculty/DoctoralUniversityFaculty';
import DoctoralAdmissionsFees from '../sections/DoctoralAdmissionsFees/DoctoralAdmissionsFees';
import DoctoralOutcomes from '../sections/DoctoralOutcomes/DoctoralOutcomes';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  SABAL_ADMISSIONS_AND_FEES,
  SABAL_BASE_HERO,
  SABAL_CONCENTRATIONS,
  SABAL_LANGUAGE_NOTICE,
  SABAL_LEARNING_OUTCOMES,
  SABAL_UNIVERSITY_BENEFITS,
  SABAL_UNIVERSITY_FACULTY,
} from '../data/sabalDbaData';

/**
 * Sabal University (Doral, Florida) DBA programme page with
 * concentration switcher and full 60-credit course syllabus breakdown.
 */
export default function SabalDbaPage() {
  const [activeConcId, setActiveConcId] = useState('strategic-leadership');
  const conc =
    SABAL_CONCENTRATIONS.find((item) => item.id === activeConcId) ||
    SABAL_CONCENTRATIONS[0];

  const heroData = {
    ...SABAL_BASE_HERO,
    title: conc.heroTitle,
    subtitle: conc.heroSubtitle,
  };

  const aboutSplitData = {
    eyebrow: conc.aboutEyebrow,
    title: conc.aboutTitle,
    paragraphs: conc.aboutParagraphs,
    notice: SABAL_LANGUAGE_NOTICE,
    listCard: {
      title: conc.pillarsTitle,
      items: conc.pillars,
    },
  };

  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero
          data={heroData}
          specialisations={SABAL_CONCENTRATIONS}
          activeSpecId={conc.id}
          onSelectSpec={setActiveConcId}
        />
        <DoctoralOverviewSplit data={aboutSplitData} surface={false} />
        <DoctoralSpecialisations
          data={SABAL_LEARNING_OUTCOMES}
          columns={3}
          surface={true}
        />
        <DoctoralCreditStructure
          eyebrow="60 credit hours"
          title={conc.curriculumTitle}
          subtitle="Theory, research methodology, your chosen concentration and a four-stage dissertation."
          blocks={conc.curriculumBlocks}
          surface={false}
        />
        <DoctoralUniversityFaculty
          data={SABAL_UNIVERSITY_FACULTY}
          surface={true}
        />
        <DoctoralAdmissionsFees
          data={SABAL_ADMISSIONS_AND_FEES}
          surface={false}
        />
        <DoctoralOutcomes
          data={SABAL_UNIVERSITY_BENEFITS}
          columns={4}
          surface={true}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Check your eligibility and fees for the Sabal DBA, at no obligation."
          primaryLabel="Book a Free Consultation"
          middleLabel="Download Academic Catalog"
          secondaryLabel="Explore All DBA Programmes"
          secondaryTarget={{ page: 'all-dba' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
