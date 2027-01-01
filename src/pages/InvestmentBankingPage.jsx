import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import { IB_HOME_DATA } from '../data/nextGenIbData';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import {
  IbHomeHero,
  IbIconCardGrid,
  IbProjectsGrid,
  IbSubnav,
  IbTracksBand,
} from '../sections/NextGenIb/NextGenIb';

/**
 * NextGen Investment Banking overview page (route: /programs/investment-banking).
 */
export default function InvestmentBankingPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <IbHomeHero
          hero={IB_HOME_DATA.hero}
          enquiryForm={IB_HOME_DATA.enquiryForm}
        />
        <IbSubnav />
        <IbTracksBand data={IB_HOME_DATA.tracksBanner} />
        <IbIconCardGrid
          data={IB_HOME_DATA.advantages}
          dark={true}
        />
        <IbIconCardGrid
          data={IB_HOME_DATA.skills}
          surface={false}
          cardTone="cream"
        />
        <IbProjectsGrid data={IB_HOME_DATA.projects} surface={true} showCta={true} />
        <NextStepCta
          eyebrow={IB_HOME_DATA.closingCta.eyebrow}
          title={IB_HOME_DATA.closingCta.title}
          subtitle={IB_HOME_DATA.closingCta.subtitle}
          primaryLabel={IB_HOME_DATA.closingCta.primaryLabel}
          primaryTarget={IB_HOME_DATA.closingCta.primaryTarget}
          secondaryLabel={IB_HOME_DATA.closingCta.secondaryLabel}
          secondaryTarget={IB_HOME_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
