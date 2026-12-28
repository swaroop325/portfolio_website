const test = require('node:test');
const assert = require('node:assert');
const { buildJacket, cardRows, honeycombLayout } = require('../goldenJacket');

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

const card = (names) => cardRows(buildJacket(names.map((n) => b(n)), NOW)).map((r) => r.map((x) => x.name));
const ALL = buildJacket([], NOW).tiers.flatMap((t) => t.slots.map((s) => s.name));

test('share card rows follow the levels, early adopters last', () => {
  const early = 'AWS Certified AI Practitioner Early Adopter';
  const rows = card([...ALL, early].reverse());
  assert.deepStrictEqual(rows.map((r) => r.length), [5, 5, 4]);
  assert.ok(rows[0].every((n) => /Professional|Specialty/.test(n)));
  assert.ok(rows[1].every((n) => /Associate/.test(n)));
  assert.strictEqual(rows[2][3], early);
});

test('a missing certification never pulls the next level up a row', () => {
  const rows = card(ALL.filter((n) => !/DevOps/.test(n)));
  assert.deepStrictEqual(rows.map((r) => r.length), [4, 5, 3]);
});

test('honeycomb rows of any length interlock and never go off the left edge', () => {
  [[5, 5, 5], [4, 5, 3], [5, 5, 4], [2, 5, 1], [3]].forEach((lengths) => {
    const { cells } = honeycombLayout(lengths, 0);
    const starts = lengths.map((_, r) => cells.find((c) => c.row === r).x / 0.844);
    starts.slice(1).forEach((x, i) => assert.ok(Math.abs((Math.abs(x - starts[i]) % 1) - 0.5) < 1e-9, `${lengths}`));
    assert.ok(cells.every((c) => c.x >= -1e-9));
  });
});
