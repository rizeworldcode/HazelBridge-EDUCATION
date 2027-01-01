import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import { IB_CAREERS_DATA } from '../data/nextGenIbData';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import {
  IbCareerRoles,
  IbEmployersAndSupport,
  IbPageHero,
  IbSubnav,
  IbUbsInternship,
} from '../sections/NextGenIb/NextGenIb';

/**
 * NextGen Investment Banking Internship & Careers page (/investment-banking/careers).
 */
export default function IbCareersPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <IbPageHero data={IB_CAREERS_DATA.hero} />
        <IbSubnav />
        <IbUbsInternship data={IB_CAREERS_DATA.ubsInternship} />
        <IbCareerRoles data={IB_CAREERS_DATA.careerPaths} />
        <IbEmployersAndSupport
          employers={IB_CAREERS_DATA.employers}
          support={IB_CAREERS_DATA.careerSupport}
        />
        <NextStepCta
          eyebrow={IB_CAREERS_DATA.closingCta.eyebrow}
          title={IB_CAREERS_DATA.closingCta.title}
          subtitle={IB_CAREERS_DATA.closingCta.subtitle}
          primaryLabel={IB_CAREERS_DATA.closingCta.primaryLabel}
          primaryTarget={IB_CAREERS_DATA.closingCta.primaryTarget}
          secondaryLabel={IB_CAREERS_DATA.closingCta.secondaryLabel}
          secondaryTarget={IB_CAREERS_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
