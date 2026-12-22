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

// Credly mixes hyphens and en dashes in names. Whole-name match, so
// "... Early Adopter" never fills the certification's slot.
const key = (s) => String(s || '').replace(/[\u2010-\u2015]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();

function buildJacket(badges, now = new Date()) {
  const t = now.getTime();
  const live = new Map();
  badges.forEach((b) => {
    if (!b.expiresAt || new Date(b.expiresAt).getTime() > t) live.set(key(b.name), b);
  });
  const tiers = TIERS.map((tier) => ({
    title: tier.title,
    slots: tier.certs.map((c) => ({ ...c, badge: live.get(key(c.name)) || null })),
  }));
  const slots = tiers.flatMap((tier) => tier.slots);
  return { tiers, total: slots.length, earned: slots.filter((s) => s.badge).length };
}

module.exports = { buildJacket };
