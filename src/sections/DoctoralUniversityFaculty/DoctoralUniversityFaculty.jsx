import { useState } from 'react';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralUniversityFaculty.css';

function LeaderPortrait({ photo, name, initials }) {
  const [failed, setFailed] = useState(false);

  if (!photo || failed) {
    return (
      <div className="doc-uni-fac__leader-fallback">
        <span>{initials}</span>
      </div>
    );
  }

  return (
    <img
      src={photo}
      alt={name}
      className="doc-uni-fac__leader-img"
      onError={() => setFailed(true)}
    />
  );
}

/**
 * University Leadership portrait cards + transparent roster directory of academic faculty.
 */
export default function DoctoralUniversityFaculty({ data, surface = false }) {
  return (
    <section
      className={`doc-uni-fac ${surface ? 'doc-uni-fac--surface' : ''}`}
    >
      <CoralRibbonDecor variant="bottom-left" />
      <div className="container">
        <div className="doc-uni-fac__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-uni-fac__title">{data.title}</h2>
          <p className="doc-uni-fac__subtitle">{data.subtitle}</p>
        </div>

        <div
          className={`doc-uni-fac__leaders ${
            data.leaders.length === 3 ? 'doc-uni-fac__leaders--three' : ''
          }`}
        >
          {data.leaders.map((leader) => (
            <article key={leader.name} className="doc-uni-fac__leader-card">
              <div className="doc-uni-fac__leader-media">
                <LeaderPortrait
                  photo={leader.photo}
                  name={leader.name}
                  initials={leader.initials}
                />
              </div>
              <div className="doc-uni-fac__leader-body">
                <h3 className="doc-uni-fac__leader-name">{leader.name}</h3>
                <p className="doc-uni-fac__leader-role">{leader.role}</p>
                {leader.bio && (
                  <p className="doc-uni-fac__leader-bio">{leader.bio}</p>
                )}
              </div>
            </article>
          ))}
        </div>

        {data.faculty?.length > 0 && (
          <div className="doc-uni-fac__roster-box">
            <h3 className="doc-uni-fac__roster-title">{data.rosterTitle}</h3>

            <div className="doc-uni-fac__roster-grid">
              {data.faculty.map((member) => (
                <div key={member} className="doc-uni-fac__member-item">
                  {member}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
