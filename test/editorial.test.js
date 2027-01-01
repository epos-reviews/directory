import {test} from 'node:test'
import assert from 'node:assert/strict'
import {topics} from '../scripts/questions.js'
import {faqPage,homeFAQ} from '../scripts/faq.js'
import {feedback} from '../public/feedback.js'
import {byId} from '../public/directory.js'
import {feedbackBody} from '../scripts/community.js'

test('The FAQ has 50 unique, linkable answers and working provider references', () => {
  const questions = topics.flatMap(t => t.items)
  assert.equal(questions.length,50)
  assert.equal(new Set(questions.map(q => q.title)).size,50)
  const ids = [...questions, ...topics].map(row=>row.id)
  assert.equal(new Set(ids).size,ids.length)
  for (const id of ids) assert.match(id,/^[a-z0-9-]+$/)
  const html = faqPage()
  assert.equal(html.match(/<details /g).length,50)
  for (const [,slugs] of html.matchAll(/href="\/\?compare=([^"]+)"/g)) {
    const systems = slugs.split(',')
    assert.ok(systems.length >= 2 && systems.length <= 3)
    for (const slug of systems) assert.ok(byId.has(slug))
  }
  assert.doesNotMatch(html, /undefined|@[a-z]|\[object Object\]/)
  assert.match(html,/yessensei,blinq,toast/)
})

test('Homepage questions include the published answers and links in static HTML', () => {
  const html = homeFAQ()
  const ids = [...html.matchAll(/<details class="question" id="([^"]+)"/g)].map(m=>m[1])
  assert.equal(ids.length,12)
  assert.equal(new Set(ids).size,12)
  assert.match(html, /id="what-is-epos" open>/)
  assert.match(html, /href="\/faq\/">All 50 questions/)
  const full = faqPage()
  for (const id of ids) {
    const answer = source => source.split(`id="${id}"`)[1].split('</details>')[0].match(/<p>.*?<\/p>/g)
    assert.ok(answer(html)?.length,id)
    assert.deepEqual(answer(html),answer(full),id)
  }
})

test('Every provider has separate editorial pros, cons and attributed feedback', () => {
  assert.deepEqual(Object.keys(feedback).sort(),[...byId.keys()].sort())
  for (const [id, row] of Object.entries(feedback)) {
    assert.ok(row.pro && row.con && row.report && row.sources.length, id)
    for (const [label,url] of row.sources) {
      assert.ok(label.length)
      assert.equal(new URL(url).protocol,'https:')
    }
    const html = feedbackBody(byId.get(id))
    assert.ok(html.includes(row.report))
    if (row.supplier) assert.match(html,/published by the supplier/)
  }
})
