import { ArrowUpIcon, WhatsAppIcon } from '../Icons/Icons';
import './FloatingActions.css';

/**
 * Fixed corner action buttons: scroll-to-top (bottom-left) and WhatsApp quick chat (bottom-right).
 */
export default function FloatingActions() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <button
        type="button"
        className="floating-actions__scroll-top"
        onClick={scrollToTop}
        aria-label="Scroll back to top"
      >
        <ArrowUpIcon />
      </button>

      <a
        href="https://wa.me/919205278866"
        target="_blank"
        rel="noopener noreferrer"
        className="floating-actions__whatsapp"
        aria-label="Chat on WhatsApp (+91 9205278866)"
      >
        <WhatsAppIcon />
      </a>
    </>
  );
}
