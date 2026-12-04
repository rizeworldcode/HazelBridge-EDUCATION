import Navbar from '../components/Navbar/Navbar';
import ContactHero from '../sections/ContactHero/ContactHero';
import ContactSection from '../sections/ContactSection/ContactSection';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';

/**
 * Contact page featuring consultation request form and regional office details.
 */
export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero />
        <ContactSection />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
