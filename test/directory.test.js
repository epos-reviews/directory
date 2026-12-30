import test from 'node:test'
import assert from 'node:assert/strict'
import {access} from 'node:fs/promises'
import {axes,coverage,quadrantData} from '../scripts/quadrant.js'
import {countries, providers, byId, categories, options, findSystems, parseSelection} from '../public/directory.js'

test('Every system has a unique slug, local icon, sources and consistent filter metadata', async () => {
  assert.equal(providers.length, byId.size)
  for (const p of providers) {
    assert.match(p.id,/^[a-z0-9-]+$/)
    assert.ok(Object.hasOwn(countries, p.country))
    await access(`public/brands/${p.id}.webp`)
    assert.ok(p.sectors.length && p.sectors.every(s => categories[s]))
    assert.ok(p.features.every(f => options[f]))
    assert.equal(new Set(p.features).size, p.features.length)
    assert.ok(p.tags.length && p.tags.every(tag => p.features.includes(tag)),p.id)
    assert.equal(p.features.includes('offline'), Boolean(p.offline))
    assert.equal(p.features.includes('publicPrice'), p.price.includes('£'))
    assert.ok(Object.keys(p.sources).length >= 2)
    for (const url of Object.values(p.sources)) assert.equal(new URL(url).protocol, 'https:')
  }
})

test('Quadrant covers every system and counts each documented feature group once', () => {
  const data = quadrantData('https://epos.reviews')
  assert.equal(data.axes.x.label,'Innovation')
  assert.deepEqual(data.systems.map(s=>s.id).sort(),[...byId.keys()].sort())
  for (const axis of ['x','y']) {
    const groups = axes[axis].groups
    assert.equal(data.axes[axis].maximum,groups.length)
    assert.ok(groups.every(([, ...ids])=>ids.length && ids.every(id=>options[id])))
    for (const row of data.systems) {
      const p = byId.get(row.id)
      assert.equal(row[axis],coverage({...p,promoted:!p.promoted},axis).length)
      assert.ok(row[axis] >= 0 && row[axis] <= groups.length)
    }
  }
  assert.equal(axes.x.groups.length,8)
  assert.equal(axes.y.groups.length,7)
  assert.deepEqual(coverage({features:['ordering','ecommerce','payments']},'x'),['Online orders'])
  assert.equal(coverage({features:[],promoted:true},'y').length,0)
})

test('Promotion is disclosed and does not bypass filters or explicit sorting', () => {
  const [first] = findSystems()
  assert.equal(first.id, 'yessensei')
  assert.equal(first.promoted, true)
  assert.equal(Object.values(first.sources)[0], 'https://yessensei.io/')
  assert.ok(findSystems({filters:['publicPrice']}).includes(first))
  assert.match(first.terms,/£5,000.*0\.2%/)
  assert.ok(findSystems({filters:['offline','loyalty','voice','mcp','reservations','stock','shifts','recipes','devices']}).includes(first))
  assert.ok(!findSystems({category:'retail',filters:['wholesale']}).includes(first))
  assert.notEqual(findSystems({sort:'name'})[0].id,first.id)
  assert.equal(findSystems()[0],first)
})

test('Search ignores accents and combines category and feature requirements', () => {
  assert.deepEqual(findSystems({query:'cafe'}),findSystems({query:'Café'}))
  assert.deepEqual(findSystems({query:'Deliveroo'}).map(p => p.id),['yessensei'])
  const matches = findSystems({category:'retail',filters:['publicPrice','offline','loyalty']})
  assert.ok(matches.some(p => p.id === 'posable'))
  assert.ok(matches.every(p => p.features.includes('offline') && p.sectors.includes('retail')))
  assert.equal(findSystems({query:'UnknownSystemName'}).length,0)
})
test('Country means home market, independent of UK availability', () => {
  assert.equal(byId.get('yessensei').country,'UK')
  assert.equal(byId.get('toast').country,'US')
  assert.ok(findSystems({country:'UK'}).every(p => p.country === 'UK'))
  assert.ok(findSystems({country:'US',category:'restaurant'}).some(p => p.name === 'Toast'))
})

test('Demo questions do not turn unverified capabilities into search results', () => {
  for (const key of ['offline','ai','qr']) assert.deepEqual(findSystems({query:key}),findSystems({filters:[key]}))
  assert.deepEqual(findSystems({query:'US'}),findSystems({country:'US'}))
})

test('Search terms for new capabilities find the same products as their filters',()=>{
  for (const [query,key] of Object.entries({
    'voice AI':'voice', 'MCP':'mcp', 'model context protocol':'mcp', 'any device':'devices',
    'reservations':'reservations', 'inventory':'stock', 'recipe costing':'recipes', 'staff rotas':'shifts'
  })) {
    assert.deepEqual(findSystems({query}).map(p=>p.id),findSystems({filters:[key]}).map(p=>p.id),query)
  }
})

test('Quick filters use the same feature IDs as cards and search', () => {
  const restaurants = findSystems({category:'restaurant', country:'UK', filters:['qr','tables','kitchen']})
  assert.ok(restaurants.includes(byId.get('blinq')))
  assert.ok(!findSystems({filters:['offline']}).includes(byId.get('blinq')))
  assert.ok(findSystems({query:'staff rotas',filters:['loyalty','shifts']}).includes(byId.get('yessensei')))
  for (const [id,label] of Object.entries(options)) {
    const results = findSystems({filters:[id]})
    assert.ok(results.length,label)
    const matches = findSystems({query:label})
    assert.ok(results.every(p => p.features.includes(id) && matches.includes(p)),label)
  }
})

test('Shared URLs accept no more than three distinct, known identifiers', () => {
  assert.deepEqual(parseSelection('bad,kobas,kobas,eposnow,tevalis,posso'), ['kobas','eposnow','tevalis'])
  assert.deepEqual(parseSelection(null),[])
})
