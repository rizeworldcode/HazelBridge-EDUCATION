import Navbar from '../components/Navbar/Navbar';
import ContactHero from '../sections/ContactHero/ContactHero';
import ContactSection from '../sections/ContactSection/ContactSection';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';

/**
 * Corporate Training consultation page matching the Contact & Consultation Request layout.
 */
export default function CorporateTrainingPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero />
        <ContactSection
          key="Corporate Training"
          defaultInterest="Corporate Training"
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
