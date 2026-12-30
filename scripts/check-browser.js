import { chromium } from 'playwright'
import { once } from 'node:events'
import { mkdir } from 'node:fs/promises'
import assert from 'node:assert/strict'
import { serve } from './serve.js'
import { providers } from '../public/directory.js'
import './build.js'

const server = serve()
await once(server, 'listening')
const baseURL = `http://127.0.0.1:${server.address().port}`
const out = '.impeccable/review'
await mkdir(out, {recursive:true})
let browser
const issues = []
try {
  browser = await chromium.launch()
  for (const [device,width,height] of [['desktop',1440,970],['mobile',390,844]]) {
    const page = await browser.newPage({baseURL,viewport:{width,height},reducedMotion:'reduce'})
    page.setDefaultTimeout(4000)
    page.on('pageerror',e => issues.push(String(e)))
    page.on('response',r => {if (r.status() >= 400) issues.push([r.url(),r.status()])})
    const audit = async name => {
      const violations = await page.evaluate(async () => (await window.axe.run()).violations.map(v =>
        [v.id,v.nodes.slice(0,3).map(n => [n.target,n.failureSummary])]))
      if (violations.length) issues.push([device,name,violations])
    }
    const snap = async (name, fullPage = false) => {
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({path:`${out}/${device}${name}.png`,fullPage})
    }
    const button = name => page.getByRole('button',{name,exact:true})
    const count = () => page.locator('[data-system]:visible').count()
    const checkWidth = async () => assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), page.viewportSize().width)
    await page.goto('/')
    await page.waitForSelector('html.ready')
    await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'})
    await snap('',true)
    await snap('-top')
    await audit('directory')
    assert.equal(await count(),providers.length)
    assert.equal(await page.locator('.featured a.visit').getAttribute('href'),'https://yessensei.io/')
    await checkWidth()
    await page.locator('#country').selectOption('US')
    assert.equal(await count(),providers.filter(p=>p.country==='US').length)
    assert.equal(await page.locator('[data-system=toast] .location').textContent(),'Boston, US')
    await page.locator('#country').selectOption('')
    await button('Retail').click()
    assert.equal(await count(),providers.filter(p=>p.sectors.includes('retail')).length)
    await button('Filters').click()
    await page.getByLabel('Offline trading',{exact:true}).check()
    await button('Show results').click()
    assert.ok(await count() > 0)
    assert.equal(await page.locator('.featured').isVisible(),false)
    await page.locator('#search').fill('no match anywhere')
    assert.equal(await count(),0)
    await button('Reset search and filters').click()
    await page.locator('#search').fill('sandown')
    assert.equal(await count(),1)
    await button('Clear search').click()
    await button('List view').click()
    await checkWidth()
    await page.locator('#sort').selectOption('name')
    assert.equal(await page.locator('[data-system]').first().getAttribute('data-system'),'eposdirect')
    await page.locator('#sort').selectOption('featured')
    await button('Grid view').click()
    for (const id of ['yessensei','eposnow','icrtouch','kobas']) await page.locator(`input[data-id="${id}"]`).click()
    assert.equal(await page.locator('input[data-id]:checked').count(),3)
    await page.locator('.tray .primary').click()
    assert.equal(await page.locator('thead th').count(),4)
    await snap('-compare')
    await audit('comparison')
    await page.locator('dialog [data-drop="icrtouch"]').click()
    await page.getByLabel('Add a system').selectOption('kobas')
    await button('Close comparison').click()
    await page.goto('/?compare=yessensei,toast,invalid')
    await page.waitForSelector('dialog[open]')
    assert.equal(await page.locator('thead th').count(),3)
    assert.match(await page.locator('tbody tr').first().textContent(),/London, UK.*Boston, US/)
    await snap('-pair')
    await button('Clear all').click()
    await page.keyboard.press('Escape')
    await page.locator('.featured .details').click()
    await page.waitForURL('**/systems/yessensei/')
    await snap('-profile')
    await checkWidth()
    await page.locator('input[data-id]').check()
    await page.locator('.back').first().click()
    await page.waitForSelector('html.ready')
    assert.ok(await page.locator('[data-id=yessensei]').isChecked())
    if (device === 'mobile') await button('Menu').click()
    await page.locator('#navigation a[href="/methodology/"]').click()
    await page.waitForURL('**/methodology/')
    await checkWidth()
    await page.goto('/')
    for (const width of [320,375,701,800,961,1024,1150,1280]) {
      await page.setViewportSize({width,height})
      await checkWidth()
    }
    await page.close()
    console.log(device,'interactions passed')
  }
  const page = await browser.newPage({baseURL,javaScriptEnabled:false})
  await page.goto('/')
  assert.equal(await page.locator('article:visible').count(),providers.length)
  for (const p of providers) {
    const response = await page.goto(`/systems/${p.id}/`)
    assert.equal(response.status(),200)
    assert.equal(await page.locator('h1').textContent(),p.name)
  }
  console.log('All static profiles rendered without JavaScript')
  if (issues.length) throw Error(JSON.stringify(issues,null,2))
  console.log('No browser errors or axe violations on tested views.')
} finally {
  await browser?.close()
  server.close()
}
