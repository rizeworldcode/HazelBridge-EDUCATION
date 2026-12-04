import EditorialSplit from '../../components/EditorialSplit/EditorialSplit';
import { useRouter } from '../../context/useRouter';
import { ACADEMIC_ADVANCEMENT_DATA } from '../../data/aboutData';

/**
 * Two-column narrative detailing HazelBridge Education's academic advancement philosophy.
 */
export default function AcademicAdvancement() {
  const { navigate } = useRouter();

  return (
    <EditorialSplit
      surface
      eyebrow={ACADEMIC_ADVANCEMENT_DATA.eyebrow}
      title={ACADEMIC_ADVANCEMENT_DATA.title}
      paragraphs={ACADEMIC_ADVANCEMENT_DATA.paragraphs}
      ctaLabel={ACADEMIC_ADVANCEMENT_DATA.ctaLabel}
      onCtaClick={() => navigate('home', '#universities')}
    />
  );
}
