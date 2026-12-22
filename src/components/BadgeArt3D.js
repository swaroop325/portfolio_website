import React from 'react';

// 3D hover for badge artwork, in CSS only. The real image is what tilts and
// lifts, so there is no second copy to clip, wash out or lose. Mouse only; does
// nothing under reduced motion. Spread `tiltHandlers` on the hover surface, add
// the class `b3-surface` to it, and wrap the artwork in <BadgeArt3D>.
const setVars = (el, x, y) => {
  el.style.setProperty('--tx', x.toFixed(3));
  el.style.setProperty('--ty', y.toFixed(3));
};

export const tiltHandlers = {
  onPointerMove: (e) => {
    if (e.pointerType !== 'mouse') return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const half = (v) => Math.max(-0.5, Math.min(0.5, v));
    setVars(el, half((e.clientX - r.left) / r.width - 0.5), half((e.clientY - r.top) / r.height - 0.5));
  },
  onPointerLeave: (e) => setVars(e.currentTarget, 0, 0),
};

export const BADGE_3D_CSS = `
.b3 { position: relative; display: block; }
.b3::after { content: ''; position: absolute; inset: 0; opacity: 0; pointer-events: none;
  background: radial-gradient(circle at calc(50% + var(--tx, 0) * 100%) calc(50% + var(--ty, 0) * 100%), rgba(255,255,255,.5), rgba(255,255,255,0) 55%);
  -webkit-mask: var(--art) center / contain no-repeat; mask: var(--art) center / contain no-repeat; }
@media (prefers-reduced-motion: no-preference) and (hover: hover) {
  .b3, .b3::after, .b3 > img { transition: transform .18s ease-out, opacity .25s, filter .25s; }
  .b3-surface:hover .b3, .b3-surface:focus-visible .b3 {
    transform: translateZ(44px) rotateX(calc(var(--ty, 0) * var(--b3-tilt, 40) * -1deg)) rotateY(calc(var(--tx, 0) * var(--b3-tilt, 40) * 1deg)); }
  .b3-surface:hover .b3::after { opacity: 1; }
  .b3-surface:hover .b3 > img { filter: drop-shadow(0 12px 12px rgba(0,0,0,.55)); }
}
`;

export default function BadgeArt3D({ image, className = '', style, children }) {
  return (
    <span className={`b3 ${className}`.trim()} style={{ ...style, ...(image && { '--art': `url("${image}")` }) }}>
      {children}
    </span>
  );
}
