import Navbar from '../components/Navbar/Navbar';
import ContactHero from '../sections/ContactHero/ContactHero';
import ContactSection from '../sections/ContactSection/ContactSection';
import Footer from '../components/Footer/Footer';
import FloatingActions from '../components/FloatingActions/FloatingActions';
import {
  CONTACT_PAGE_HERO_DATA,
  CONTACT_PAGE_SECTION_DATA,
} from '../data/contactData';

/**
 * Contact page featuring consultation request form and regional office details.
 */
export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <ContactHero
          eyebrow={CONTACT_PAGE_HERO_DATA.eyebrow}
          title={CONTACT_PAGE_HERO_DATA.title}
          subtitle={CONTACT_PAGE_HERO_DATA.subtitle}
          showActions={true}
          primaryLabel={CONTACT_PAGE_HERO_DATA.primaryLabel}
          secondaryLabel={CONTACT_PAGE_HERO_DATA.secondaryLabel}
        />
        <ContactSection
          detailsTitle={CONTACT_PAGE_SECTION_DATA.detailsTitle}
          phones={CONTACT_PAGE_SECTION_DATA.phones}
          emailLabel={CONTACT_PAGE_SECTION_DATA.emailLabel}
          email={CONTACT_PAGE_SECTION_DATA.email}
          officesLabel={CONTACT_PAGE_SECTION_DATA.officesLabel}
          offices={CONTACT_PAGE_SECTION_DATA.offices}
          socialLabel={CONTACT_PAGE_SECTION_DATA.socialLabel}
          socialSubtext={CONTACT_PAGE_SECTION_DATA.socialSubtext}
          formTitle={CONTACT_PAGE_SECTION_DATA.formTitle}
          formSubtitle={CONTACT_PAGE_SECTION_DATA.formSubtitle}
          interestAreas={CONTACT_PAGE_SECTION_DATA.interestAreas}
          labels={CONTACT_PAGE_SECTION_DATA.labels}
        />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
