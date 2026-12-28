// Resolves SKILL_AREAS against the real data. CommonJS so node:test can load it.
const { matchRolesByTech } = require('./skills');

const key = (s) => String(s || '').replace(/[\u2010-\u2015]/g, '-').replace(/\s+/g, ' ').trim().toLowerCase();

/** -> areas with live badges, projects, repos and employers, most badges first (ties keep file order). */
function resolveAreas(areas, { badges = [], projects = [], repos = [], experiences = [], now = new Date() }) {
  const t = now.getTime();
  const live = new Map(badges.filter((b) => !b.expiresAt || new Date(b.expiresAt).getTime() > t).map((b) => [key(b.name), b]));
  return areas
    .map((a) => ({
      title: a.title,
      tools: a.tools,
      badges: a.badges.map((n) => live.get(key(n))).filter(Boolean),
      projects: a.projects.filter((p) => projects.some((x) => x.title === p)),
      repos: a.repos.map((n) => repos.find((r) => r.name === n)).filter(Boolean),
      employers: experiences.map((e) => e.company).filter((c) => a.tech.some((x) => matchRolesByTech(experiences, x).includes(c))),
    }))
    .sort((x, y) => y.badges.length - x.badges.length);
}

module.exports = { resolveAreas };
