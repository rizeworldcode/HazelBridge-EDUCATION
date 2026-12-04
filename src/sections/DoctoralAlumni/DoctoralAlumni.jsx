import { useState } from 'react';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import './DoctoralAlumni.css';

function AlumniAvatar({ photo, name, initials }) {
  const [failed, setFailed] = useState(false);

  if (failed || !photo) {
    return <div className="doc-alumni__avatar-fallback">{initials}</div>;
  }

  return (
    <img
      src={photo}
      alt={name}
      className="doc-alumni__avatar"
      onError={() => setFailed(true)}
    />
  );
}

/**
 * Six-card Alumni Voices testimonial grid for doctoral university pages.
 */
export default function DoctoralAlumni({
  data,
  columns = 3,
  surface = false,
}) {
  const gridClass =
    columns === 2
      ? 'doc-alumni__grid--two'
      : columns === 4
        ? 'doc-alumni__grid--four'
        : '';

  return (
    <section className={`doc-alumni ${surface ? 'doc-alumni--surface' : ''}`}>
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="doc-alumni__header">
          <span className="eyebrow">{data.eyebrow}</span>
          <h2 className="section-heading doc-alumni__title">{data.title}</h2>
          <p className="doc-alumni__subtitle">{data.subtitle}</p>
        </div>

        <div className={`doc-alumni__grid ${gridClass}`}>
          {data.cards.map((item) => (
            <article key={item.id} className="doc-alumni__card">
              <div className="doc-alumni__author">
                <AlumniAvatar
                  photo={item.photo}
                  name={item.name}
                  initials={item.initials}
                />
                <div>
                  <h3 className="doc-alumni__name">{item.name}</h3>
                  <p className="doc-alumni__role">{item.role}</p>
                </div>
              </div>
              <p className="doc-alumni__quote">{item.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
