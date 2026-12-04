import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import { COOKIE_POLICY_DATA } from '../data/legalData';
import LegalDocument from '../sections/LegalDocument/LegalDocument';

/**
 * Dedicated Cookie Policy page styled with Eduvera Deep Espresso hero and Warm Cream grid document layout.
 */
export default function CookiePolicyPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <PageHero
          eyebrow={COOKIE_POLICY_DATA.eyebrow}
          title={COOKIE_POLICY_DATA.title}
          subtitle={COOKIE_POLICY_DATA.subtitle}
          badge={COOKIE_POLICY_DATA.lastUpdated}
        />
        <LegalDocument data={COOKIE_POLICY_DATA} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
