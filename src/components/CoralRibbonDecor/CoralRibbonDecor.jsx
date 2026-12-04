import './CoralRibbonDecor.css';

/**
 * Continuous animated Coral W-to-swoosh SVG stroke modeled verbatim on the Framer
 * ribbon animation (`00:00–00:06`): draws smoothly from capsule to full curve
 * and retracts seamlessly on an infinite loop.
 */
export default function CoralRibbonDecor({
  variant = 'top-right',
  className = '',
}) {
  return (
    <div
      className={`coral-ribbon coral-ribbon--${variant} ${className}`.trim()}
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 260" fill="none">
        <path
          className="coral-ribbon__path"
          pathLength="100"
          d="M 42 78 L 118 192 Q 134 214 148 188 L 194 94 Q 208 66 226 92 L 268 152 Q 284 174 300 144 C 318 110, 330 62, 344 18"
          stroke="currentColor"
          strokeWidth="38"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}
