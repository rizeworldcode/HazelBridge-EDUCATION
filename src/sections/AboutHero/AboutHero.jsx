import PageHero from '../../components/PageHero/PageHero';
import { useRouter } from '../../context/useRouter';
import { ABOUT_HERO_DATA } from '../../data/aboutData';

/**
 * Hero banner for the About page highlighting HazelBridge's core positioning.
 */
export default function AboutHero() {
  const { navigate } = useRouter();

  return (
    <PageHero
      eyebrow={ABOUT_HERO_DATA.eyebrow}
      title={ABOUT_HERO_DATA.title}
      subtitle={ABOUT_HERO_DATA.subtitle}
      showActions={true}
      primaryLabel={ABOUT_HERO_DATA.primaryLabel}
      onPrimaryClick={() => navigate('contact', '#consultation-form')}
      secondaryLabel={ABOUT_HERO_DATA.secondaryLabel}
      onSecondaryClick={() => navigate('home', '#programs')}
    />
  );
}
