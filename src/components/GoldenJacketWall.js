import React from 'react';

const CSS = `
.gj { --gold: #e8b84a; margin-bottom: 3.5rem; padding: 2rem; border-radius: 16px; text-align: left;
  background: #12110f; border: 1px solid rgba(232,184,74,.35); }
.gj-head { display: flex; justify-content: space-between; align-items: flex-end; gap: 1rem 2rem; flex-wrap: wrap; margin-bottom: 2rem; }
.gj-head h3 { font: 700 1.6rem/1.2 var(--font-display); letter-spacing: -.015em; color: #fff; margin: 0 0 .4rem; }
.gj-head p { margin: 0; max-width: 34rem; line-height: 1.5; font-size: .95rem; color: var(--fg-muted); }
.gj-count { font: 700 2.4rem/1 var(--font-display); color: var(--gold); white-space: nowrap; }
.gj-count small { font-size: 1.1rem; font-weight: 500; color: var(--fg-muted); }
.gj-tiers { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 2rem 1rem; }
.gj-tier { grid-column: span var(--n); min-width: 0; }
.gj-tier h4 { font: 600 .95rem/1.3 var(--font-display); color: var(--gold); margin: 0 0 1rem;
  padding-bottom: .5rem; border-bottom: 1px solid rgba(232,184,74,.25); }
.gj-slots { list-style: none; margin: 0; padding: 0; display: grid; gap: 1.25rem 1rem;
  grid-template-columns: repeat(var(--n), minmax(0, 1fr)); }
.gj-slot { display: flex; flex-direction: column; align-items: center; gap: .6rem; padding: .25rem; border-radius: 12px;
  text-align: center; text-decoration: none; color: #fff; }
.gj-slot img, .gj-slot svg { width: 100%; max-width: 124px; height: auto; aspect-ratio: 1; object-fit: contain; display: block; }
.gj-slot b { font-size: .85rem; font-weight: 600; line-height: 1.3; }
.gj-slot span { font-size: .78rem; color: var(--fg-muted); }
.gj-slot .gj-exp { font-size: .7rem; opacity: .75; margin-top: -.25rem; }
.gj-slot.is-open b { color: var(--fg-muted); }
a.gj-slot:hover b { text-decoration: underline; }
a.gj-slot:focus-visible { outline: 3px solid var(--gold); outline-offset: 3px; }
@media (max-width: 760px) {
  .gj { padding: 1.4rem 1rem; }
  .gj-tiers { grid-template-columns: minmax(0, 1fr); }
  .gj-tier { grid-column: auto; }
  .gj-slots { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem .5rem; }
}
`;

function Slot({ slot, fmtDate }) {
  const { badge, name, short } = slot;
  if (!badge) {
    return (
      <div className="gj-slot is-open">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <polygon points="50,3 91,26.5 91,73.5 50,97 9,73.5 9,26.5" fill="rgba(232,184,74,.04)" stroke="#e8b84a"
            strokeOpacity=".6" strokeWidth="1.5" strokeDasharray="5 4" strokeLinejoin="round" />
        </svg>
        <b>{short}</b>
        <span>Not earned yet</span>
      </div>
    );
  }
  return (
    <a
      className="gj-slot"
      // The issued badge page names the holder; badge.url is only the generic template.
      href={`https://www.credly.com/badges/${badge.id}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${name}, earned ${fmtDate(badge.issuedAt)}, ${badge.expiresAt ? `expires ${fmtDate(badge.expiresAt)}` : 'no expiry'}. Verify on Credly (opens in a new tab)`}
    >
      <img src={badge.image} alt="" width="124" height="124" loading="lazy" decoding="async" />
      <b>{short}</b>
      <span>{fmtDate(badge.issuedAt)}</span>
      <span className="gj-exp">{badge.expiresAt ? `Expires ${fmtDate(badge.expiresAt)}` : 'No expiry'}</span>
    </a>
  );
}

export default function GoldenJacketWall({ jacket, fmtDate }) {
  const { tiers, earned, total } = jacket;
  return (
    <div className="gj" role="group" aria-labelledby="gj-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="gj-head">
        <div>
          <h3 id="gj-title">{earned === total ? 'Every AWS certification' : 'Road to the Golden Jacket'}</h3>
          <p>AWS gives its Golden Jacket to people who hold every active AWS certification at the same time.</p>
        </div>
        <div className="gj-count">
          {earned} <small>of {total} earned</small>
        </div>
      </div>
      <div className="gj-tiers">
        {tiers.map((t) => (
          <div key={t.title} className="gj-tier" style={{ '--n': t.slots.length }}>
            <h4>{t.title}</h4>
            <ul className="gj-slots">
              {t.slots.map((s) => (
                <li key={s.name}>
                  <Slot slot={s} fmtDate={fmtDate} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
