import React from 'react';

/**
 * Modular Animated Decorative Sticker component.
 * Uses extracted individual transparent PNG stickers (10 separate assets).
 *
 * Available IDs:
 *  - female_yum_yum | female_mmm | female_woww | female_ooh | female_aah
 *  - male_yum_yum   | male_mmm   | male_woww   | male_ooh   | male_aah
 *
 * @param {string} [id='female_woww'] - Sticker asset ID
 * @param {'float'|'rotate'|'pulse'|'bounce'|'slide'|'wiggle'} [animation='float'] - Animation style
 * @param {number|string} [size=140] - Width in px
 * @param {string} [className] - CSS positioning class
 * @param {object} [style] - Inline style object
 * @param {string} [alt] - Accessible description
 * @param {boolean} [scrollReveal=true] - Add scroll reveal observer effect
 */
export default function Sticker({
  id = 'female_woww',
  animation = 'float',
  size = 140,
  className = '',
  style = {},
  alt = 'Decorative animated sticker',
  scrollReveal = true,
  ...props
}) {
  const imgSrc = `/stickers/${id}.png`;

  const animClass = {
    float: 'sticker-anim-float',
    rotate: 'sticker-anim-rotate',
    pulse: 'sticker-anim-pulse',
    bounce: 'sticker-anim-bounce',
    slide: 'sticker-anim-slide',
    wiggle: 'sticker-anim-wiggle'
  }[animation] || 'sticker-anim-float';

  const revealClass = scrollReveal ? 'reveal-sticker' : '';
  const combinedClasses = `sticker-wrap ${animClass} ${revealClass} ${className}`.trim();

  return (
    <div
      className={combinedClasses}
      style={{
        width: typeof size === 'number' ? `${size}px` : size,
        display: 'inline-block',
        position: 'relative',
        ...style
      }}
      {...props}
    >
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        className="sticker-img-single"
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          userSelect: 'none',
          pointerEvents: 'none'
        }}
      />
    </div>
  );
}
