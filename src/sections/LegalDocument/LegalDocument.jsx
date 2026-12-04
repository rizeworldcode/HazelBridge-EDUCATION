import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { MailIcon } from '../../components/Icons/Icons';
import './LegalDocument.css';

function renderParagraphBlock(block, key) {
  return (
    <p key={key} className="legal-doc__paragraph">
      {block.text}
      {block.email && (
        <a href={`mailto:${block.email}`} className="legal-doc__inline-link">
          {block.email}
        </a>
      )}
      {block.url && (
        <a
          href={block.url}
          target="_blank"
          rel="noopener noreferrer"
          className="legal-doc__inline-link"
        >
          {block.url}
        </a>
      )}
      {block.suffix || ''}
    </p>
  );
}

/**
 * Reusable Eduvera architectural Legal Document showcase with sticky chapter index sidebar,
 * structured numbered clause cards on Warm Cream architectural grid, and closing enquiries callout.
 */
export default function LegalDocument({ data }) {
  return (
    <section className="legal-doc">
      <CoralRibbonDecor variant="top-right" />
      <CoralRibbonDecor variant="bottom-left" />

      <div className="container legal-doc__layout">
        <aside className="legal-doc__sidebar" aria-label="Document index">
          <div className="legal-doc__index-card">
            <span className="legal-doc__index-eyebrow">{data.sidebarEyebrow}</span>
            <h2 className="legal-doc__index-title">{data.sidebarTitle}</h2>
            {data.sidebarNote && (
              <p className="legal-doc__index-note">{data.sidebarNote}</p>
            )}

            <nav className="legal-doc__nav">
              {data.sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="legal-doc__nav-link"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(section.id)?.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start',
                    });
                  }}
                >
                  <span className="legal-doc__nav-num">
                    {section.num.padStart(2, '0')}
                  </span>
                  <span className="legal-doc__nav-text">{section.title}</span>
                </a>
              ))}
            </nav>

            {data.sidebarContactEmail && (
              <div className="legal-doc__sidebar-contact">
                <span className="legal-doc__sidebar-contact-label">
                  {data.sidebarContactLabel}
                </span>
                <a
                  href={`mailto:${data.sidebarContactEmail}`}
                  className="legal-doc__sidebar-email"
                >
                  <MailIcon />
                  <span>{data.sidebarContactEmail}</span>
                </a>
              </div>
            )}
          </div>
        </aside>

        <div className="legal-doc__content">
          <div className="legal-doc__clauses">
            {data.sections.map((section) => (
              <article
                key={section.id}
                id={section.id}
                className={`legal-doc__clause ${
                  section.tag ? 'legal-doc__clause--highlight' : ''
                }`}
              >
                <div className="legal-doc__clause-head">
                  <span className="legal-doc__clause-num">
                    {section.num.padStart(2, '0')}
                  </span>
                  <div>
                    {section.tag && (
                      <span className="legal-doc__clause-tag">{section.tag}</span>
                    )}
                    <h2 className="legal-doc__clause-title">
                      {section.num}. {section.title}
                    </h2>
                  </div>
                </div>

                <div className="legal-doc__clause-body">
                  {section.blocks.map((block, bIdx) => {
                    if (block.type === 'paragraph') {
                      return renderParagraphBlock(block, `${section.id}-p-${bIdx}`);
                    }

                    if (block.type === 'labeled-list') {
                      return (
                        <div
                          key={`${section.id}-ll-${bIdx}`}
                          className="legal-doc__labeled-list"
                        >
                          {block.items.map((item) => (
                            <div key={item.label} className="legal-doc__labeled-item">
                              <div className="legal-doc__item-label">{item.label}:</div>
                              <div className="legal-doc__item-text">{item.text}</div>
                            </div>
                          ))}
                        </div>
                      );
                    }

                    if (block.type === 'bullets') {
                      return (
                        <ul key={`${section.id}-ul-${bIdx}`} className="legal-doc__bullets">
                          {block.items.map((item) => (
                            <li key={item} className="legal-doc__bullet-item">
                              <span className="legal-doc__bullet-dot" aria-hidden="true" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    if (block.type === 'contact-meta') {
                      return (
                        <div
                          key={`${section.id}-cm-${bIdx}`}
                          className="legal-doc__meta-grid"
                        >
                          {block.items.map((item) => (
                            <div key={item.label} className="legal-doc__meta-box">
                              <span className="legal-doc__meta-label">{item.label}</span>
                              <a
                                href={item.href}
                                target={item.href.startsWith('http') ? '_blank' : undefined}
                                rel={
                                  item.href.startsWith('http')
                                    ? 'noopener noreferrer'
                                    : undefined
                                }
                                className="legal-doc__meta-val"
                              >
                                {item.value}
                              </a>
                            </div>
                          ))}
                        </div>
                      );
                    }

                    if (block.type === 'entities') {
                      return (
                        <div
                          key={`${section.id}-ent-${bIdx}`}
                          className="legal-doc__entities"
                        >
                          {block.items.map((entity) => (
                            <span key={entity} className="legal-doc__entity-pill">
                              {entity}
                            </span>
                          ))}
                        </div>
                      );
                    }

                    return null;
                  })}
                </div>
              </article>
            ))}
          </div>

          {data.footerCallout && (
            <div className="legal-doc__callout">
              <div className="legal-doc__callout-title">
                {data.footerCallout.title}
              </div>
              <p className="legal-doc__callout-text">
                {data.footerCallout.prefix}
                <a
                  href={`mailto:${data.footerCallout.email}`}
                  className="legal-doc__callout-link"
                >
                  {data.footerCallout.email}
                </a>
                {data.footerCallout.suffix}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
