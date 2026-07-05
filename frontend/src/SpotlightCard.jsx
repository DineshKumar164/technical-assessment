import { useRef, useCallback } from 'react';

// Splits accentRgb ("129,140,248") into individual CSS custom properties
// because CSS doesn't have a clean way to destructure a comma-separated rgb string inline.
export const SpotlightCard = ({ children, accentColor, accentRgb, style = {}, className = '' }) => {
  const cardRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    card.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
    card.style.setProperty('--spotlight-opacity', '1');
  }, []);

  const handleMouseLeave = useCallback(() => {
    cardRef.current?.style.setProperty('--spotlight-opacity', '0');
  }, []);

  const [r, g, b] = (accentRgb || '129,140,248').split(',').map((v) => v.trim());

  return (
    <div
      ref={cardRef}
      className={`spotlight-card ${className}`}
      style={{
        '--spotlight-color-r': r,
        '--spotlight-color-g': g,
        '--spotlight-color-b': b,
        '--spotlight-x': '50%',
        '--spotlight-y': '50%',
        '--spotlight-opacity': '0',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="spotlight-layer" aria-hidden="true" />
      <div className="spotlight-border" aria-hidden="true" />
      {children}
    </div>
  );
};
