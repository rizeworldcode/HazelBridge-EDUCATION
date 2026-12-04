import FloatingActions from '../components/FloatingActions/FloatingActions';
import Footer from '../components/Footer/Footer';
import Navbar from '../components/Navbar/Navbar';
import PageHero from '../components/PageHero/PageHero';
import { TERMS_CONDITIONS_DATA } from '../data/legalData';
import LegalDocument from '../sections/LegalDocument/LegalDocument';

/**
 * Dedicated Terms & Conditions page styled with Eduvera Deep Espresso hero and Warm Cream grid document layout.
 */
export default function TermsConditionsPage() {
  return (
    <div id="top">
      <Navbar />
      <main>
        <PageHero
          eyebrow={TERMS_CONDITIONS_DATA.eyebrow}
          title={TERMS_CONDITIONS_DATA.title}
          subtitle={TERMS_CONDITIONS_DATA.subtitle}
          badge={TERMS_CONDITIONS_DATA.lastUpdated}
        />
        <LegalDocument data={TERMS_CONDITIONS_DATA} />
      </main>
      <Footer />
      <FloatingActions />
    </div>
  );
}
