import {
  ArrowRightIcon,
  CalendarIcon,
  SparklesIcon,
} from '../../components/Icons/Icons';
import { useRouter } from '../../context/useRouter';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradHero.css';

/**
 * Light radial hero banner for HazelBridge Education x upGrad executive and doctoral programmes
 * displaying optional boxed metadata cards (duration, fee, reserve seat, deadline) and CTA actions.
 */
export default function UpgradHero({
  data,
  showActions = false,
  onPrimaryClick = null,
  onSecondaryClick = null,
}) {
  const { navigate } = useRouter();

  return (
    <section className="upgrad-hero">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="upgrad-hero__inner">
          {data.badge && (
            <div className="upgrad-hero__pill">
              <SparklesIcon />
              <span>{data.badge}</span>
            </div>
          )}

          <span className="eyebrow upgrad-hero__eyebrow">{data.eyebrow}</span>
          <h1 className="section-heading upgrad-hero__title">{data.title}</h1>
          <p className="upgrad-hero__subtitle">{data.subtitle}</p>

          {data.meta?.length > 0 && (
            <div className="upgrad-hero__meta-row">
              {data.meta.map((item) => (
                <div key={item.label} className="upgrad-hero__meta-box">
                  <div className="upgrad-hero__meta-label">
                    {item.icon === 'calendar' && <CalendarIcon />}
                    <span>{item.label}</span>
                  </div>
                  <div className="upgrad-hero__meta-value">{item.value}</div>
                </div>
              ))}
            </div>
          )}

          {showActions && (data.primaryLabel || data.secondaryLabel) && (
            <div className="upgrad-hero__actions">
              {data.primaryLabel && (
                <button
                  type="button"
                  className="btn-primary upgrad-hero__btn-primary"
                  onClick={() =>
                    onPrimaryClick
                      ? onPrimaryClick()
                      : navigate('contact', '#consultation-form')
                  }
                >
                  <span>{data.primaryLabel}</span>
                  {data.primaryArrow && <ArrowRightIcon />}
                </button>
              )}
              {data.secondaryLabel && (
                <button
                  type="button"
                  className="upgrad-hero__btn-secondary"
                  onClick={() =>
                    onSecondaryClick
                      ? onSecondaryClick()
                      : navigate(data.secondaryPage || 'home', data.secondaryHash || '#programs')
                  }
                >
                  <span>{data.secondaryLabel}</span>
                  {data.secondaryArrow && <ArrowRightIcon />}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
