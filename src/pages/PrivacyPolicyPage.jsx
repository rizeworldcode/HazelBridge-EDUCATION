import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import { PRIVACY_POLICY_DATA } from '../data/legalData';
import LegalDocument from '../sections/LegalDocument/LegalDocument';

/**
 * Dedicated Privacy Policy page styled with Eduvera Deep Espresso hero and Warm Cream grid document layout.
 */
export default function PrivacyPolicyPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <PageHero
          eyebrow={PRIVACY_POLICY_DATA.eyebrow}
          title={PRIVACY_POLICY_DATA.title}
          subtitle={PRIVACY_POLICY_DATA.subtitle}
          badge={PRIVACY_POLICY_DATA.lastUpdated}
        />
        <LegalDocument data={PRIVACY_POLICY_DATA} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
