import { ArrowRightIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import UniversityLogoImg from '../../components/UniversityLogoImg/UniversityLogoImg';
import { useRouter } from '../../context/useRouter';
import { isUniversityPaused } from '../../data/pausedPages';
import { getUniversityLogo } from '../../data/universityLogos';
import { COUNTRY_PARTNERS } from '../../data/universityNetworkData';
import './UniversityNetwork.css';

/**
 * Country-by-country partner university overview with credential badges.
 */
export default function UniversityNetwork() {
  const { navigate } = useRouter();
  const visibleCountries = COUNTRY_PARTNERS.map((item) => ({
    ...item,
    universities: item.universities.filter((uni) => !isUniversityPaused(uni)),
  })).filter((item) => item.universities.length > 0);

  return (
    <section id="universities" className="uni-network">
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="uni-network__header">
          <span className="eyebrow">UNIVERSITY NETWORK</span>
          <h2 className="section-heading uni-network__title">
            Access A Global Academic Network
          </h2>
          <p className="uni-network__subtitle">
            Partner institutions across multiple countries provide doctoral pathways tailored to
            different professional and academic goals.
          </p>
        </div>

        <div className="uni-network__grid">
          {visibleCountries.map((item) => (
            <article key={item.id} className="uni-network__card">
              <div className="uni-network__card-top">
                <span className="uni-network__code">{item.code}</span>
                <div>
                  <h3 className="uni-network__country">{item.country}</h3>
                  <div className="uni-network__category">{item.category}</div>
                </div>
              </div>

              <ul className="uni-network__list">
                {item.universities.map((uni) => (
                  <li key={uni} className="uni-network__list-item">
                    {getUniversityLogo(uni) ? (
                      <UniversityLogoImg candidates={[uni]} size="xs" />
                    ) : (
                      <span className="uni-network__dot" aria-hidden="true" />
                    )}
                    <span>{uni}</span>
                  </li>
                ))}
              </ul>

              <div className="uni-network__pills">
                {item.credentials.map((cred) => (
                  <span key={cred} className="uni-network__pill">
                    {cred}
                  </span>
                ))}
              </div>

              <p className="uni-network__desc">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="uni-network__cta-wrap">
          <a
            href="/universities"
            className="uni-network__cta"
            onClick={(event) => {
              event.preventDefault();
              navigate('partner-universities');
            }}
          >
            <span>Explore All University Partners</span>
            <span className="uni-network__cta-arrow" aria-hidden="true">
              <ArrowRightIcon />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
