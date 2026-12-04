import Navbar from '../components/Navbar/Navbar';
import DoctoralHero from '../sections/DoctoralHero/DoctoralHero';
import DoctoralAboutDualCards from '../sections/DoctoralAboutDualCards/DoctoralAboutDualCards';
import DoctoralCreditStructure from '../sections/DoctoralCreditStructure/DoctoralCreditStructure';
import DoctoralUniversityFaculty from '../sections/DoctoralUniversityFaculty/DoctoralUniversityFaculty';
import DoctoralAdmissionsFees from '../sections/DoctoralAdmissionsFees/DoctoralAdmissionsFees';
import DoctoralTuitionCards from '../sections/DoctoralTuitionCards/DoctoralTuitionCards';
import DoctoralAdvantages from '../sections/DoctoralAdvantages/DoctoralAdvantages';
import AiAdviserCta from '../sections/AiAdviserCta/AiAdviserCta';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import { SABAL_UNIVERSITY_FACULTY } from '../data/sabalDbaData';
import {
  SABAL_EDD_ABOUT_DUAL,
  SABAL_EDD_ADMISSIONS,
  SABAL_EDD_CURRICULUM_BLOCKS,
  SABAL_EDD_HERO,
  SABAL_UNIVERSITY_DARK,
} from '../data/sabalEddData';

/**
 * Sabal University (Doral, Florida) Doctor of Educational Leadership (Ed.D.) page
 * following the modern Florida Coastal University Ed.D./DCS design system:
 * split hero with floating 8-cell card, dual about/outcomes checklist cards,
 * detailed 60-credit syllabus, standalone admissions + 4-step apply, 2-card tuition,
 * and dark university benefits section.
 */
export default function SabalEddPage() {
  return (
    <>
      <Navbar />
      <main>
        <DoctoralHero layout="split" data={SABAL_EDD_HERO} />
        <DoctoralAboutDualCards data={SABAL_EDD_ABOUT_DUAL} surface={true} />
        <DoctoralCreditStructure
          eyebrow="60 credit hours"
          title="Ed.D. Curriculum"
          subtitle="Theory, research methodology, one concentration and a four-stage dissertation."
          blocks={SABAL_EDD_CURRICULUM_BLOCKS}
          surface={false}
        />
        <DoctoralUniversityFaculty
          data={SABAL_UNIVERSITY_FACULTY}
          surface={true}
        />
        <DoctoralAdmissionsFees
          data={SABAL_EDD_ADMISSIONS}
          hideFeesCard={true}
          surface={false}
        />
        <DoctoralTuitionCards
          data={SABAL_EDD_ADMISSIONS.fees}
          title="Ed.D. Tuition"
          surface={true}
        />
        <DoctoralAdvantages
          data={SABAL_UNIVERSITY_DARK}
          columns={2}
          dark={true}
        />
        <AiAdviserCta
          eyebrow="Expert guidance"
          title="Speak with an Academic Adviser"
          subtitle="Check your eligibility and fees for the Sabal Ed.D., at no obligation."
          primaryLabel="Book a Free Consultation"
          middleLabel="Download Academic Catalog"
          secondaryLabel="Explore Doctoral Programmes"
          secondaryTarget={{ page: 'home', hash: '#programs' }}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
