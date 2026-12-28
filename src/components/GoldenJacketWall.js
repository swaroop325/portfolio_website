import React from 'react';
import BadgeArt3D, { tiltHandlers } from './BadgeArt3D';
import { honeycombLayout } from '../lib/goldenJacket';

const HEX = 'polygon(50% 1.3%, 92.2% 25.6%, 92.2% 74.4%, 50% 98.7%, 7.8% 74.4%, 7.8% 25.6%)';

const CSS = `
.gj { --gold: #e8b84a; margin-bottom: 3.5rem; padding: 2rem; border-radius: 16px; text-align: left;
  background: #12110f; border: 1px solid rgba(232,184,74,.35);
  display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); gap: 2rem 3rem; align-items: center; }
.gj-comb { position: relative; width: 100%; max-width: 640px; margin: 0 auto; list-style: none; padding: 0; }
.gj-comb li { position: absolute; pointer-events: none; }
.gj-comb li:hover, .gj-comb li:focus-within { z-index: 2; }
.gj-hex { position: relative; display: block; perspective: 700px; color: #fff; text-decoration: none; }
/* Only the hexagon itself takes the pointer: the square images overlap at the corners. */
.gj-hit { position: absolute; inset: 0; z-index: 1; clip-path: ${HEX}; pointer-events: auto; }
.gj-hex img, .gj-hex svg { width: 100%; height: auto; aspect-ratio: 1; display: block; }
.gj-hex:focus-visible { outline: none; }
.gj-hex:focus-visible .b3 > img { filter: drop-shadow(0 0 3px #fff) drop-shadow(0 0 3px #fff); }
.gj-open { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 0 16%; text-align: center; color: var(--gold); font: 600 clamp(.56rem, 1.1vw, .82rem)/1.2 var(--font-display); }
.gj-head h3 { font: 700 1.6rem/1.2 var(--font-display); letter-spacing: -.015em; color: #fff; margin: 0 0 .5rem; }
.gj-head p { margin: 0; line-height: 1.5; font-size: .95rem; color: var(--fg-muted); }
.gj-count { font: 700 2.8rem/1 var(--font-display); color: var(--gold); margin: 1.25rem 0 1.25rem; }
.gj-count small { font-size: 1.1rem; font-weight: 500; color: var(--fg-muted); }
.gj-list h4 { font: 600 .9rem/1.3 var(--font-display); color: var(--gold); margin: .9rem 0 .25rem; }
.gj-list ul { list-style: none; margin: 0; padding: 0; }
.gj-list li { display: flex; justify-content: space-between; gap: 1rem; padding: .16rem 0; font-size: .85rem; line-height: 1.4; color: #fff; }
.gj-list li span:last-child { color: var(--fg-muted); white-space: nowrap; }
.gj-list li.is-open span { color: var(--fg-muted); }
@media (max-width: 899px) {
  .gj { grid-template-columns: minmax(0, 1fr); padding: 1.4rem 1rem; }
  .gj-open { font-size: clamp(.5rem, 2vw, .82rem); }
}
`;

function Hex({ slot, fmtDate }) {
  const { badge, name, short, tier } = slot;
  if (!badge) {
    return (
      <div className="gj-hex">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <polygon points="50,2.3 91.2,26 91.2,74 50,97.7 8.8,74 8.8,26" fill="rgba(232,184,74,.05)" stroke="#e8b84a"
            strokeOpacity=".6" strokeWidth="1.2" strokeDasharray="4 3.2" strokeLinejoin="round" />
        </svg>
        <span className="gj-open">{short}</span>
      </div>
    );
  }
  return (
    <a
      {...tiltHandlers}
      className="gj-hex b3-surface"
      // The issued badge page names the holder.
      href={`https://www.credly.com/badges/${badge.id}`}
      target="_blank"
      rel="noopener noreferrer"
      title={`${short}, ${tier}`}
      aria-label={`${name}, earned ${fmtDate(badge.issuedAt)}, ${badge.expiresAt ? `expires ${fmtDate(badge.expiresAt)}` : 'no expiry'}. Verify on Credly (opens in a new tab)`}
    >
      {/* Eager: these are the badges people come to see, so never pop them in on scroll. */}
      <BadgeArt3D image={badge.image}>
        <img src={badge.image} alt="" width="160" height="160" loading="eager" decoding="async" />
      </BadgeArt3D>
      <span className="gj-hit" />
    </a>
  );
}

export default function GoldenJacketWall({ jacket, fmtDate }) {
  const { tiers, rows, earned, total } = jacket;
  const { width, height, cells } = honeycombLayout(rows.map((r) => r.length), 0.02);
  const left = total - earned;
  const pct = (v, of) => `${((v / of) * 100).toFixed(3)}%`;
  return (
    <div className="gj" role="group" aria-labelledby="gj-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <ul className="gj-comb" style={{ aspectRatio: `${width} / ${height}` }}>
        {cells.map((c) => (
          <li key={rows[c.row][c.col].name} style={{ left: pct(c.x, width), top: pct(c.y, height), width: pct(1, width) }}>
            <Hex slot={rows[c.row][c.col]} fmtDate={fmtDate} />
          </li>
        ))}
      </ul>
      <div>
        <div className="gj-head">
          {/* Lead with what is held, not with what is still missing. */}
          <h3 id="gj-title">{left === 0 ? 'Every AWS certification' : `${earned} AWS certifications`}</h3>
          <p>
            {left > 0 && `${left === 1 ? 'Just one' : left} to go for the Golden Jacket. `}
            AWS gives it to people who hold every active AWS certification at the same time.
          </p>
        </div>
        <div className="gj-count">
          {earned} <small>of {total} earned</small>
        </div>
        <div className="gj-list">
          {tiers.map((t) => (
            <div key={t.title}>
              <h4>{t.title}</h4>
              <ul>
                {t.slots.map(({ name, short, badge }) => (
                  <li key={name} className={badge ? undefined : 'is-open'}>
                    <span>{short}</span>
                    <span>{badge ? (badge.expiresAt ? `Valid to ${fmtDate(badge.expiresAt)}` : 'No expiry') : left === 1 ? 'Final one' : 'Not earned yet'}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
