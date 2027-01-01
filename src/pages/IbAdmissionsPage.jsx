import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import { IB_ADMISSIONS_DATA } from '../data/nextGenIbData';
import Faq from '../sections/Faq/Faq';
import NextStepCta from '../sections/NextStepCta/NextStepCta';
import {
  IbAdmissionsSection,
  IbPageHero,
  IbSubnav,
} from '../sections/NextGenIb/NextGenIb';

/**
 * NextGen Investment Banking Admissions, Fees & FAQs page (/investment-banking/admissions).
 */
export default function IbAdmissionsPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <IbPageHero data={IB_ADMISSIONS_DATA.hero} />
        <IbSubnav />
        <IbAdmissionsSection
          routeSteps={IB_ADMISSIONS_DATA.routeSteps}
          investment={IB_ADMISSIONS_DATA.investment}
        />
        <Faq
          eyebrow={IB_ADMISSIONS_DATA.faqsMeta.eyebrow}
          title={IB_ADMISSIONS_DATA.faqsMeta.title}
          subtitle={IB_ADMISSIONS_DATA.faqsMeta.subtitle}
          items={IB_ADMISSIONS_DATA.faqs}
          surface={true}
        />
        <NextStepCta
          eyebrow={IB_ADMISSIONS_DATA.closingCta.eyebrow}
          title={IB_ADMISSIONS_DATA.closingCta.title}
          subtitle={IB_ADMISSIONS_DATA.closingCta.subtitle}
          primaryLabel={IB_ADMISSIONS_DATA.closingCta.primaryLabel}
          primaryTarget={IB_ADMISSIONS_DATA.closingCta.primaryTarget}
          secondaryLabel={IB_ADMISSIONS_DATA.closingCta.secondaryLabel}
          secondaryTarget={IB_ADMISSIONS_DATA.closingCta.secondaryTarget}
        />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
