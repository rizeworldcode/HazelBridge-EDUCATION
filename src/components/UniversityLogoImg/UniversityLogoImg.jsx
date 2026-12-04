import { getUniversityLogo } from '../../data/universityLogos';
import './UniversityLogoImg.css';

/**
 * Renders a university partner's real logo inside a contrast-safe frame
 * (white frame for standard logos, midnight navy frame for light/white-text marks).
 */
export default function UniversityLogoImg({
  candidates,
  size = 'md',
  className = '',
  transparentLight = false,
}) {
  const logo = getUniversityLogo(...(Array.isArray(candidates) ? candidates : [candidates]));
  if (!logo) return null;

  const surfaceClass = logo.darkBg
    ? 'uni-logo-frame--dark'
    : transparentLight
      ? 'uni-logo-frame--clear'
      : 'uni-logo-frame--light';

  return (
    <span className={`uni-logo-frame uni-logo-frame--${size} ${surfaceClass} ${className}`.trim()}>
      <img
        src={logo.src}
        alt={logo.alt}
        className="uni-logo-frame__img"
        loading="lazy"
      />
    </span>
  );
}
