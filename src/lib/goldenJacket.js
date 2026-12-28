// The AWS certifications that count towards the Golden Jacket, by tier, highest
// first. CommonJS so node:test can load it. Checked against
// aws.amazon.com/certification on 2026-12-22; edit this list when AWS adds or
// retires an exam. Slots fill themselves once the badge is in badges.json.
const TIERS = [
  {
    title: 'Professional',
    certs: [
      { name: 'AWS Certified Solutions Architect - Professional', short: 'Solutions Architect' },
      { name: 'AWS Certified Generative AI Developer - Professional', short: 'Generative AI Developer' },
      { name: 'AWS Certified DevOps Engineer - Professional', short: 'DevOps Engineer' },
    ],
  },
  {
    title: 'Specialty',
    certs: [
      { name: 'AWS Certified Security - Specialty', short: 'Security' },
      { name: 'AWS Certified Advanced Networking - Specialty', short: 'Advanced Networking' },
    ],
  },
  {
    title: 'Associate',
    certs: [
      { name: 'AWS Certified Solutions Architect - Associate', short: 'Solutions Architect' },
      { name: 'AWS Certified Developer - Associate', short: 'Developer' },
      { name: 'AWS Certified CloudOps Engineer - Associate', short: 'CloudOps Engineer' },
      { name: 'AWS Certified Machine Learning Engineer - Associate', short: 'Machine Learning Engineer' },
      { name: 'AWS Certified Data Engineer - Associate', short: 'Data Engineer' },
    ],
  },
  {
    title: 'Business',
    certs: [{ name: 'AWS Certified AI Business Strategist', short: 'AI Business Strategist' }],
  },
  {
    title: 'Foundational',
    certs: [
      { name: 'AWS Certified AI Practitioner', short: 'AI Practitioner' },
      { name: 'AWS Certified Cloud Practitioner', short: 'Cloud Practitioner' },
    ],
  },
];

// Where each certification sits in the wall's honeycomb. Neighbouring rows must
// differ by an odd number so the hexagons interlock.
const HONEYCOMB = [
  ['AWS Certified Solutions Architect - Professional', 'AWS Certified Generative AI Developer - Professional', 'AWS Certified DevOps Engineer - Professional'],
  ['AWS Certified Security - Specialty', 'AWS Certified Solutions Architect - Associate', 'AWS Certified Developer - Associate', 'AWS Certified Advanced Networking - Specialty'],
  ['AWS Certified CloudOps Engineer - Associate', 'AWS Certified Machine Learning Engineer - Associate', 'AWS Certified Data Engineer - Associate'],
  ['AWS Certified AI Practitioner', 'AWS Certified Cloud Practitioner'],
  ['AWS Certified AI Business Strategist'],
];

// Artwork geometry, as a share of the square badge image.
const HEX_W = 0.844;
const HEX_H = 0.974;

// The share card reads by level, one row each, so a level never wraps into the next.
const CARD_ROWS = [['Professional', 'Specialty'], ['Associate'], ['Business', 'Foundational']];

/** Earned badges in rows by level; early adopters close the bottom row. */
function cardRows(jacket) {
  const rows = CARD_ROWS.map((titles) =>
    titles.flatMap((t) => jacket.tiers.find((tier) => tier.title === t).slots.filter((s) => s.badge).map((s) => s.badge)));
  // Their ribbons hang below the hexagon, so they belong on the last row.
  rows[rows.length - 1].push(...jacket.earlyAdopters);
  return rows.filter((r) => r.length > 0);
}

/**
 * honeycombLayout(rowLengths, gap) -> {width, height, cells: [{row, col, x, y}]}
 * in units of one badge image; x and y are the image's top-left corner. `gap` is
 * the space between hexagons. Rows are centred, then nudged onto the lattice.
 */
function honeycombLayout(rowLengths, gap = 0.03) {
  const dx = HEX_W + gap;
  const dy = HEX_H * 0.75 + gap * 0.87;
  const max = Math.max(...rowLengths);
  const cells = [];
  rowLengths.forEach((n, row) => {
    let start = (max - n) / 2;
    const half = Math.abs(start % 1) === 0.5;
    const wantHalf = Boolean((row + (Math.abs(((max - rowLengths[0]) / 2) % 1) === 0.5 ? 1 : 0)) % 2);
    if (half !== wantHalf) start -= 0.5;
    if (start < 0) start += 1;
    for (let col = 0; col < n; col += 1) cells.push({ row, col, x: (start + col) * dx, y: row * dy });
  });
  return { width: Math.max(...cells.map((c) => c.x)) + 1, height: (rowLengths.length - 1) * dy + 1, cells };
}

// Credly mixes hyphens and en dashes in names. Whole-name match, so
// "... Early Adopter" never fills the certification's slot.
const key = (s) => String(s || '').replace(/[\u2010-\u2015]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();

function buildJacket(badges, now = new Date()) {
  const t = now.getTime();
  const live = new Map();
  badges.forEach((b) => {
    if (!b.expiresAt || new Date(b.expiresAt).getTime() > t) live.set(key(b.name), b);
  });
  // Not certifications (no slot, not counted), but shown on the share card.
  const newest = (re) => [...live.values()]
    .filter((b) => re.test(b.name.trim()))
    .sort((a, b) => new Date(b.issuedAt) - new Date(a.issuedAt));
  const earlyAdopters = newest(/^AWS Certified .+ Early Adopter$/i);
  // Advanced outranks Validated, whatever the dates.
  const fde = newest(/Forward Deployed Engineer/i).sort((a, b) => /Advanced/i.test(b.name) - /Advanced/i.test(a.name));
  const microcredentials = newest(/^AWS .+ Demonstrated$/i);
  const tiers = TIERS.map((tier) => ({
    title: tier.title,
    slots: tier.certs.map((c) => ({ ...c, badge: live.get(key(c.name)) || null })),
  }));
  const slots = tiers.flatMap((tier) => tier.slots.map((s) => ({ ...s, tier: tier.title })));
  const rows = HONEYCOMB.map((names) => names.map((n) => slots.find((s) => s.name === n)));
  return { tiers, rows, earlyAdopters, fde, microcredentials, total: slots.length, earned: slots.filter((s) => s.badge).length };
}

module.exports = { buildJacket, cardRows, honeycombLayout };
