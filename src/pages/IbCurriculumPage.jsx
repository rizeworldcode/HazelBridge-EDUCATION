import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import { IB_CURRICULUM_DATA } from '../data/nextGenIbData';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import {
  IbCaseStudiesSection,
  IbPageHero,
  IbProjectsGrid,
  IbRoadmapSection,
  IbSubnav,
  IbToolkitSection,
} from '../sections/NextGenIb/NextGenIb';

/**
 * NextGen Investment Banking Curriculum page (/investment-banking/curriculum).
 */
export default function IbCurriculumPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <IbPageHero data={IB_CURRICULUM_DATA.hero} />
        <IbSubnav />
        <IbRoadmapSection data={IB_CURRICULUM_DATA.roadmap} />
        <IbProjectsGrid
          data={IB_CURRICULUM_DATA.projects}
          surface={true}
          showCta={false}
        />
        <IbCaseStudiesSection data={IB_CURRICULUM_DATA.caseStudies} />
        <IbToolkitSection data={IB_CURRICULUM_DATA.toolkit} />
        <NextStepCta
          eyebrow={IB_CURRICULUM_DATA.closingCta.eyebrow}
          title={IB_CURRICULUM_DATA.closingCta.title}
          subtitle={IB_CURRICULUM_DATA.closingCta.subtitle}
          primaryLabel={IB_CURRICULUM_DATA.closingCta.primaryLabel}
          primaryTarget={IB_CURRICULUM_DATA.closingCta.primaryTarget}
          secondaryLabel={IB_CURRICULUM_DATA.closingCta.secondaryLabel}
          secondaryTarget={IB_CURRICULUM_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
