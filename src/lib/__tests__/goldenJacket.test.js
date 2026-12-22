const test = require('node:test');
const assert = require('node:assert');
const { buildJacket } = require('../goldenJacket');

const NOW = new Date('2026-12-22T00:00:00Z');
const b = (name, expiresAt = null) => ({ id: name, name, expiresAt });
const slot = (j, name) => j.tiers.flatMap((t) => t.slots).find((s) => s.name === name);

test('every slot exists and is empty without badges', () => {
  const j = buildJacket([], NOW);
  assert.strictEqual(j.earned, 0);
  assert.strictEqual(j.total, 13);
  assert.deepStrictEqual(j.tiers.map((t) => t.title), ['Professional', 'Specialty', 'Associate', 'Business', 'Foundational']);
});

test('matches names written with an en dash or a hyphen', () => {
  const j = buildJacket([b('AWS Certified DevOps Engineer – Professional'), b('AWS Certified Data Engineer - Associate')], NOW);
  assert.strictEqual(j.earned, 2);
});

test('expired badges and Early Adopter variants do not fill a slot', () => {
  const j = buildJacket([
    b('AWS Certified Developer – Associate', '2026-01-01'),
    b('AWS Certified AI Practitioner Early Adopter'),
  ], NOW);
  assert.strictEqual(j.earned, 0);
  assert.strictEqual(slot(j, 'AWS Certified AI Practitioner').badge, null);
});
