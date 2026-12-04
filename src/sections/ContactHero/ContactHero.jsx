import PageHero from '../../components/PageHero/PageHero';
import { useRouter } from '../../context/useRouter';
import { CONTACT_HERO_DATA } from '../../data/contactData';

/**
 * Hero banner for the Contact page leading into the consultation request form.
 */
export default function ContactHero() {
  const { navigate } = useRouter();

  const scrollToForm = () => {
    const formEl = document.getElementById('consultation-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <PageHero
      eyebrow={CONTACT_HERO_DATA.eyebrow}
      title={CONTACT_HERO_DATA.title}
      subtitle={CONTACT_HERO_DATA.subtitle}
      onPrimaryClick={scrollToForm}
      onSecondaryClick={() => navigate('home', '#programs')}
    />
  );
}
