const test = require('node:test');
const assert = require('node:assert');
const { buildJacket, honeycombRows, honeycombLayout } = require('../goldenJacket');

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

test('the honeycomb holds every certification exactly once', () => {
  const j = buildJacket([], NOW);
  const all = j.tiers.flatMap((t) => t.slots).map((s) => s.name).sort();
  assert.deepStrictEqual(j.rows.flat().map((s) => s.name).sort(), all);
});

test('honeycomb rows always interlock and never overlap', () => {
  for (let n = 1; n <= 20; n += 1) {
    const rows = honeycombRows(Array.from({ length: n }, (_, i) => i));
    assert.strictEqual(rows.flat().length, n);
    const { cells } = honeycombLayout(rows.map((r) => r.length), 0);
    const starts = rows.map((_, r) => cells.find((c) => c.row === r).x / 0.844);
    starts.slice(1).forEach((x, i) => assert.ok(Math.abs((Math.abs(x - starts[i]) % 1) - 0.5) < 1e-9, `n=${n}`));
    assert.ok(cells.every((c) => c.x >= -1e-9));
  }
});
