import assert from 'node:assert/strict'
import { PROJECTS, FILTERS, filterProjects } from '../src/data/projects.js'
import { korlixDocs } from '../src/data/korlixDocs.js'
import { components, colors, utilityRows, tags, voidTags, breakpoints } from '../src/data/korlixReference.js'
import { parseGuideMarkdown, filterReference, tokenizeCode } from '../src/data/korlixGuideUtils.js'
import { experience } from '../src/data/profile.js'
import { nextOpenProject } from '../src/data/projectDisclosure.js'
assert.deepEqual(PROJECTS.map(p => p.id), ['alcor', 'arc', 'loadflow', 'korlix'])
assert.equal(new Set(PROJECTS.map(p => p.id)).size, 4)
assert.equal(FILTERS.length, 5)
assert.equal(filterProjects(PROJECTS, 'Featured', 'All', '').length, 4)
assert.deepEqual(filterProjects(PROJECTS, 'All', 'Machine Learning', '').map(p => p.id), ['alcor'])
assert.deepEqual(filterProjects(PROJECTS, 'All', 'All', '  rust ').map(p => p.id), ['korlix'])
assert.equal(filterProjects(PROJECTS, 'All', 'All', 'nonsense').length, 0)
assert.equal(filterProjects(PROJECTS, 'All', 'Developer Tools', 'python').length, 0)
assert.equal(new Set(korlixDocs.map(s => s.id)).size, korlixDocs.length)
assert.ok(korlixDocs.some(s => s.code?.includes('korlix dev')))
assert.ok(korlixDocs.some(s => s.description.includes('planned developer tool')))
assert.deepEqual(experience.map(e => e.company), ['Dromolys', 'Luminar Technolab'])
// Desktop hover, mouse exit, repeated click, mobile tap and cross-card transitions.
for (const [current, id, action, expected] of [
  [
    null,
    "arc",
    "preview",
    "arc"
  ],
  [
    "arc",
    "arc",
    "leave",
    null
  ],
  [
    "arc",
    "arc",
    "toggle",
    null
  ],
  [
    null,
    "arc",
    "toggle",
    "arc"
  ],
  [
    "arc",
    "arc",
    "leave",
    null
  ],
  [
    "arc",
    "alcor",
    "preview",
    "alcor"
  ],
  [
    "alcor",
    "arc",
    "leave",
    "alcor"
  ],
  [
    "alcor",
    "arc",
    "toggle",
    "arc"
  ],
  [
    "arc",
    "arc",
    "toggle",
    null
  ]
]) {
  assert.equal(nextOpenProject(current, id, action), expected)
}
assert.ok(korlixDocs.length >= 20)
assert.equal(new Set(korlixDocs.map(s=>s.group)).size, 9)
for (const id of ['overview','syntax','components','styling','utilities','data','compiler','error-codes','hot-drop','testing','status']) assert.ok(korlixDocs.some(s=>s.id===id))
for (const section of korlixDocs) {
  assert.ok(section.source && section.body)
  assert.ok(parseGuideMarkdown(section.body).length > 0)
}
assert.equal(components.length,115)
assert.equal(components.filter(c=>c.kind==='Dedicated').length,35)
assert.equal(components.filter(c=>c.kind==='Generic').length,80)
assert.equal(new Set(components.map(c=>c.name)).size,115)
assert.ok(components.find(c=>c.name==='link').props.some(p=>p.name==='href'&&p.required))
assert.equal(Object.keys(colors).length,26)
assert.ok(Object.values(colors).every(p=>p.length===13&&p[0].hex==='#ffffff'&&p[12].hex==='#000000'))
assert.equal(colors.blue[7].hex,'#2563eb')
assert.ok(utilityRows.length>4000)
assert.equal(utilityRows.find(u=>u.name==='p-4').css,'padding: 16px')
assert.equal(filterReference(utilityRows,' .p-4 ','Spacing').some(u=>u.name==='p-4'),true)
assert.equal(filterReference(components,'','Navigation','Dedicated').every(c=>c.category==='Navigation'&&c.kind==='Dedicated'),true)
assert.equal(filterReference(components,'no-match-zzzz').length,0)
assert.equal(tags.length,137)
assert.ok(voidTags.includes('img')&&!voidTags.includes('div'))
assert.deepEqual(breakpoints.map(b=>b.px),[576,768,992,1200,1400])
const markdown = '## Heading\n\n| A | B |\n| --- | --- |\n| `a|b` | c |\n\n```klx\npage Home at "/"\n```'
const blocks=parseGuideMarkdown(markdown)
assert.deepEqual(blocks.map(b=>b.kind),['heading','table','code'])
assert.deepEqual(blocks[1].rows[0],['`a|b`','c'])
assert.equal(tokenizeCode(blocks[2].code,'klx').map(p=>p.text).join(''),blocks[2].code)
console.log('Portfolio, disclosure and Korlix reference checks passed')
