import assert from 'node:assert/strict'
import { PROJECTS, FILTERS, filterProjects } from '../src/data/projects.js'
import { korlixDocs } from '../src/data/korlixDocs.js'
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
console.log('Portfolio content and disclosure checks passed')
