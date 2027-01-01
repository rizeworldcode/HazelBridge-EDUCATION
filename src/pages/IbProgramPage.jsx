import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import { IB_PROGRAM_DATA } from '../data/nextGenIbData';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import {
  IbBriefSection,
  IbComparisonTable,
  IbPageHero,
  IbSubnav,
} from '../sections/NextGenIb/NextGenIb';

/**
 * NextGen Investment Banking Program overview & comparison page (/investment-banking/program).
 */
export default function IbProgramPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <IbPageHero data={IB_PROGRAM_DATA.hero} />
        <IbSubnav />
        <IbBriefSection data={IB_PROGRAM_DATA.brief} />
        <IbComparisonTable data={IB_PROGRAM_DATA.comparison} />
        <NextStepCta
          eyebrow={IB_PROGRAM_DATA.closingCta.eyebrow}
          title={IB_PROGRAM_DATA.closingCta.title}
          subtitle={IB_PROGRAM_DATA.closingCta.subtitle}
          primaryLabel={IB_PROGRAM_DATA.closingCta.primaryLabel}
          primaryTarget={IB_PROGRAM_DATA.closingCta.primaryTarget}
          secondaryLabel={IB_PROGRAM_DATA.closingCta.secondaryLabel}
          secondaryTarget={IB_PROGRAM_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
