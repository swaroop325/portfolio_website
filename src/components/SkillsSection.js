import React, { useEffect, useMemo, useState } from 'react'
import BadgeArt3D, { tiltHandlers, BADGE_3D_CSS } from './BadgeArt3D'
import { resolveAreas } from '../lib/skillProof'
import { SKILL_AREAS } from '../data/skillProof'
import { accredibleBadges } from '../data/curation'
import { experiences, projects } from '../data/portfolioData'
import badgesData from '../data/generated/badges.json'
import reposData from '../data/generated/repos.json'
import '../assets/css/sections.css'

const BADGES = [...badgesData, ...accredibleBadges]
// Latest issue date in the data: the same clock on the server and on the first
// client render; the real clock takes over after mount.
const DATA_DATE = new Date(BADGES.reduce((max, b) => (b.issuedAt && b.issuedAt > max ? b.issuedAt : max), '1970-01-01'))
const resolve = (now) => resolveAreas(SKILL_AREAS, { badges: BADGES, projects, repos: reposData, experiences, now })

// A unit chart: one badge is one mark, so a row's length is its count. The
// artwork carries identity, so the chart itself uses no series colours.
const CSS = `${BADGE_3D_CSS}
.sp-wrap { text-align: left; }
.sp-head { margin-bottom: 2.5rem; max-width: 44rem; }
.sp-head h2 { font: 700 clamp(2rem, 5vw, 3.25rem)/1.1 var(--font-display); letter-spacing: -.02em; color: var(--fg); margin: 0 0 .9rem; }
.sp-head p { margin: 0; line-height: 1.6; color: var(--fg-muted); }
.sp-row { display: grid; grid-template-columns: 15rem minmax(0, 1fr) 17rem; gap: 1rem 2.25rem; padding: 1.4rem 0;
  border-top: 1px solid var(--border); align-items: start; }
.sp-row:last-child { border-bottom: 1px solid var(--border); }
.sp-row h3 { font: 700 1.15rem/1.25 var(--font-display); color: var(--fg); margin: 0 0 .3rem; }
.sp-tools { font-size: .85rem; line-height: 1.5; color: var(--fg-subtle); margin: 0; }
.sp-plot { display: grid; grid-template-columns: 2.6rem minmax(0, 1fr); gap: .75rem; align-items: start; }
.sp-n { font: 700 1.9rem/56px var(--font-display); color: var(--fg); text-align: right; font-variant-numeric: tabular-nums; }
.sp-marks { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 6px; }
.sp-mark { position: relative; display: block; width: 56px; height: 56px; perspective: 400px; border-radius: 10px; }
.sp-mark img { width: 56px; height: 56px; object-fit: contain; display: block; }
.sp-mark:hover, .sp-mark:focus-visible { z-index: 3; }
.sp-mark:focus-visible { outline: 3px solid var(--accent-a); outline-offset: 2px; }
.sp-tip { position: absolute; left: 50%; bottom: calc(100% + 10px); transform: translateX(-50%); width: max-content; max-width: 15rem;
  padding: .45rem .65rem; border-radius: 8px; background: #f4f7fb; color: #10131c; font-size: .78rem; font-weight: 600; line-height: 1.35;
  text-align: center; display: none; pointer-events: none; }
.sp-mark:hover .sp-tip, .sp-mark:focus-visible .sp-tip { display: block; }
.sp-none { font-size: .9rem; line-height: 1.5; color: var(--fg-muted); margin: 0; padding-top: .3rem; }
.sp-use { margin: 0; font-size: .85rem; line-height: 1.55; color: var(--fg-muted); }
.sp-use div + div { margin-top: .55rem; }
.sp-use dt { color: var(--fg-subtle); }
.sp-use dd { margin: 0; color: var(--fg); }
.sp-use a { color: var(--fg); text-decoration: underline; text-decoration-color: rgba(0,212,255,.6); text-underline-offset: 3px; }
.sp-use a:hover { color: var(--accent-a); }
@media (max-width: 1023px) {
  .sp-row { grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr); }
  .sp-row > .sp-use { grid-column: 2; }
}
@media (max-width: 699px) {
  .sp-row { grid-template-columns: minmax(0, 1fr); gap: .9rem; }
  .sp-row > .sp-use { grid-column: 1; }
  .sp-plot { grid-template-columns: 2.2rem minmax(0, 1fr); }
  .sp-n { font-size: 1.6rem; line-height: 48px; text-align: left; }
  .sp-mark, .sp-mark img { width: 48px; height: 48px; }
  .sp-mark:hover .sp-tip, .sp-mark:focus-visible .sp-tip { display: none; }
}
`

function Mark({ badge }) {
  return (
    <a {...tiltHandlers} className="sp-mark b3-surface" href={badge.url} target="_blank" rel="noopener noreferrer"
      aria-label={`${badge.name} (opens in a new tab)`}>
      <BadgeArt3D image={badge.image}>
        <img src={badge.image} alt="" width="56" height="56" loading="lazy" decoding="async" />
      </BadgeArt3D>
      <span className="sp-tip" aria-hidden="true">{badge.name}</span>
    </a>
  )
}

function Built({ area }) {
  const items = [
    ...area.projects.map((p) => <a key={p} href="#work">{p}</a>),
    ...area.repos.map((r) => <a key={r.name} href={r.url} target="_blank" rel="noopener noreferrer">{r.name}</a>),
  ]
  if (!items.length && !area.employers.length) return null
  return (
    <dl className="sp-use">
      {items.length > 0 && (
        <div>
          <dt>Built</dt>
          <dd>{items.map((el, i) => <React.Fragment key={el.key}>{i > 0 && ', '}{el}</React.Fragment>)}</dd>
        </div>
      )}
      {area.employers.length > 0 && (
        <div>
          <dt>Used at</dt>
          <dd>{area.employers.join(', ')}</dd>
        </div>
      )}
    </dl>
  )
}

const SkillsSection = () => {
  const [now, setNow] = useState(DATA_DATE)
  useEffect(() => setNow(new Date()), [])
  const areas = useMemo(() => resolve(now), [now])

  return (
    <section id="skills" className="sx" aria-labelledby="skills-title">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="sx-wrap sp-wrap">
        <div className="sp-head">
          <h2 id="skills-title">Skills, with proof</h2>
          <p>Each badge is one credential I hold, so longer rows mean more proof. Select a badge to verify it.</p>
        </div>
        <div>
          {areas.map((a) => (
            <div key={a.title} className="sp-row">
              <div>
                <h3>{a.title}</h3>
                <p className="sp-tools">{a.tools}</p>
              </div>
              {a.badges.length > 0 ? (
                <div className="sp-plot">
                  <div className="sp-n" aria-label={`${a.badges.length} credentials`}>{a.badges.length}</div>
                  <ul className="sp-marks">
                    {a.badges.map((b) => <li key={b.id}><Mark badge={b} /></li>)}
                  </ul>
                </div>
              ) : (
                <p className="sp-none">No exams here. The proof is client work: {a.projects.length} projects shown, and roles at {a.employers.length} employers.</p>
              )}
              <Built area={a} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
