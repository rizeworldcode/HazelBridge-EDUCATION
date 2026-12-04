import {
  CalendarIcon,
  SparklesIcon,
} from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './UpgradHero.css';

/**
 * Light radial hero banner for HazelBridge Education x upGrad executive and doctoral programmes
 * displaying optional boxed metadata cards (duration, fee, reserve seat, deadline).
 */
export default function UpgradHero({ data }) {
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
        </div>
      </div>
    </section>
  );
}
