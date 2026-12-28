const test = require('node:test');
const assert = require('node:assert');
const { SKILL_AREAS } = require('../../data/skillProof');
const { resolveAreas } = require('../skillProof');
const { accredibleBadges } = require('../../data/curation');
const badges = [...require('../../data/generated/badges.json'), ...accredibleBadges];
const repos = require('../../data/generated/repos.json');

const key = (s) => s.replace(/[\u2010-\u2015]/g, '-').toLowerCase();

test('every mapped badge and repo exists, and no badge is counted twice', () => {
  const names = SKILL_AREAS.flatMap((a) => a.badges).map(key);
  assert.strictEqual(new Set(names).size, names.length);
  const known = new Set(badges.map((b) => key(b.name)));
  names.forEach((n) => assert.ok(known.has(n), n));
  SKILL_AREAS.flatMap((a) => a.repos).forEach((n) => assert.ok(repos.some((r) => r.name === n), n));
});

test('sorts by badge count and drops expired badges', () => {
  const areas = [
    { title: 'A', tools: '', badges: ['x'], projects: [], repos: [], tech: ['React'] },
    { title: 'B', tools: '', badges: ['y – 1', 'z'], projects: ['P', 'gone'], repos: [], tech: [] },
  ];
  const out = resolveAreas(areas, {
    badges: [{ name: 'x', expiresAt: '2020-01-01' }, { name: 'y - 1' }, { name: 'z' }],
    projects: [{ title: 'P' }],
    experiences: [{ company: 'Co', technologies: ['React'] }],
    now: new Date('2026-01-01'),
  });
  assert.deepStrictEqual(out.map((a) => [a.title, a.badges.length]), [['B', 2], ['A', 0]]);
  assert.deepStrictEqual(out[0].projects, ['P']);
  assert.deepStrictEqual(out[1].employers, ['Co']);
});
