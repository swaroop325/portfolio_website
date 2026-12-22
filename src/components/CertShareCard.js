import React, { forwardRef } from 'react';
import { CARD_SIZES } from './BadgeShareCard';
import { honeycombRows, honeycombLayout } from '../lib/goldenJacket';

// Export-ready card with earned AWS certifications only, as a honeycomb
// with the highest tiers first. Same rules as
// BadgeShareCard: fixed inline pixels, system fonts, eager images, no motion.
const FONT = "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";
const GOLD = '#e8b84a';
// w, h: the box the honeycomb is fitted into.
const LAYOUT = {
  wide: { pad: 48, w: 760, h: 547 },
  square: { pad: 60, w: 960, h: 740 },
};

function Honeycomb({ badges, l }) {
  const rows = honeycombRows(badges);
  const { width, height, cells } = honeycombLayout(rows.map((r) => r.length), 0.02);
  const size = Math.floor(Math.min(l.w / width, l.h / height));
  return (
    <div style={{ position: 'relative', width: width * size, height: height * size, flex: '0 0 auto' }}>
      {cells.map((c) => {
        const b = rows[c.row][c.col];
        return (
          <img key={b.id} src={b.image} alt={b.name} width={size} height={size} loading="eager" decoding="sync" crossOrigin="anonymous"
            style={{ position: 'absolute', left: c.x * size, top: c.y * size, width: size, height: size, display: 'block' }} />
        );
      })}
    </div>
  );
}

const CertShareCard = forwardRef(function CertShareCard({ size = 'wide', jacket }, ref) {
  const { width, height } = CARD_SIZES[size];
  const l = LAYOUT[size];
  const square = size === 'square';
  const badges = jacket.tiers.flatMap((t) => t.slots).filter((s) => s.badge).map((s) => s.badge);
  const count = (
    <div style={square ? { textAlign: 'right' } : { marginTop: 44 }}>
      <div style={{ fontSize: square ? 96 : 112, fontWeight: 800, lineHeight: 0.95, color: GOLD }}>{jacket.earned}</div>
      <div style={{ fontSize: square ? 26 : 28, fontWeight: 600, lineHeight: 1.25, marginTop: 6 }}>AWS certifications</div>
    </div>
  );
  const who = (
    <div>
      <div style={{ fontSize: square ? 60 : 48, fontWeight: 800, lineHeight: 1.05, letterSpacing: -1 }}>Swaroop A.S</div>
      <div style={{ fontSize: square ? 30 : 24, color: '#b9c4d4', marginTop: 10 }}>AI/ML Architect</div>
    </div>
  );
  const site = <div style={{ fontSize: square ? 24 : 20, color: '#b9c4d4' }}>swaroop325.web.app</div>;
  return (
    <div
      ref={ref}
      style={{
        width, height, boxSizing: 'border-box', overflow: 'hidden', padding: l.pad, background: '#0a0b12', color: '#fff',
        fontFamily: FONT, textAlign: 'left', display: 'flex', flexDirection: square ? 'column' : 'row', justifyContent: 'space-between',
        alignItems: square ? 'stretch' : 'center',
      }}
    >
      {square ? (
        <>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>{who}{count}</div>
          <div style={{ alignSelf: 'center' }}>
            <Honeycomb badges={badges} l={l} />
          </div>
          {site}
        </>
      ) : (
        <>
          <div style={{ alignSelf: 'stretch', display: 'flex', flexDirection: 'column' }}>
            {who}
            {count}
            <div style={{ marginTop: 'auto' }}>{site}</div>
          </div>
          <Honeycomb badges={badges} l={l} />
        </>
      )}
    </div>
  );
});

export default CertShareCard;
