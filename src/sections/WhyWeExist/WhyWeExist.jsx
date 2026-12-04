import EditorialSplit from '../../components/EditorialSplit/EditorialSplit';
import { useRouter } from '../../context/useRouter';
import { WHY_WE_EXIST_DATA } from '../../data/aboutData';

/**
 * Two-column narrative explaining why HazelBridge Education exists for experienced professionals.
 */
export default function WhyWeExist() {
  const { navigate } = useRouter();

  return (
    <EditorialSplit
      eyebrow={WHY_WE_EXIST_DATA.eyebrow}
      title={WHY_WE_EXIST_DATA.title}
      paragraphs={WHY_WE_EXIST_DATA.paragraphs}
      ctaLabel={WHY_WE_EXIST_DATA.ctaLabel}
      onCtaClick={() => navigate('home', '#programs')}
    />
  );
}
