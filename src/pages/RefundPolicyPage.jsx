import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import { REFUND_POLICY_DATA } from '../data/legalData';
import LegalDocument from '../sections/LegalDocument/LegalDocument';

/**
 * Dedicated Refund Policy page styled with Eduvera Deep Espresso hero and Warm Cream grid document layout.
 */
export default function RefundPolicyPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <PageHero
          eyebrow={REFUND_POLICY_DATA.eyebrow}
          title={REFUND_POLICY_DATA.title}
          subtitle={REFUND_POLICY_DATA.subtitle}
          badge={REFUND_POLICY_DATA.lastUpdated}
        />
        <LegalDocument data={REFUND_POLICY_DATA} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
