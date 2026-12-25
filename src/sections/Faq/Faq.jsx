import { useState } from 'react';
import { ChevronDownIcon } from '../../components/Icons/Icons';
import CoralRibbonDecor from '../../components/CoralRibbonDecor/CoralRibbonDecor';
import { FAQ_ITEMS } from '../../data/faqData';
import './Faq.css';

/**
 * Reusable FAQ section supporting both interactive accordion mode
 * and always-open Q&A cards.
 */
export default function Faq({
  eyebrow = 'FAQ',
  title = 'Questions professionals ask before choosing HazelBridge Education',
  subtitle = '',
  items = FAQ_ITEMS,
  alwaysOpen = false,
  surface = false,
  footerNote = '',
}) {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className={`faq ${surface ? 'faq--surface' : ''}`}>
      <CoralRibbonDecor variant="top-right" />
      <div className="container">
        <div className="faq__header">
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="section-heading faq__title">{title}</h2>
          {subtitle && <p className="faq__subtitle">{subtitle}</p>}
        </div>

        <div className="faq__list">
          {items.map((item) => {
            if (alwaysOpen) {
              return (
                <article key={item.id} className="faq__static-card">
                  <h3 className="faq__static-question">{item.question}</h3>
                  <p className="faq__static-answer">{item.answer}</p>
                </article>
              );
            }

            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}
              >
                <button
                  type="button"
                  className="faq__trigger"
                  aria-expanded={isOpen}
                  onClick={() => toggleItem(item.id)}
                >
                  <span>{item.question}</span>
                  <span className="faq__chevron">
                    <ChevronDownIcon />
                  </span>
                </button>
                {isOpen && <p className="faq__answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>

        {footerNote && <p className="faq__footer-note">{footerNote}</p>}
      </div>
    </section>
  );
}
