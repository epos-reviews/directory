import assert from 'node:assert/strict'
import { execFileSync } from 'node:child_process'
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { chromium } from 'playwright'

const id = 'G-TEST123456'
const origin = 'https://epos.reviews'
const fork = 'https://fork.example'
const tag = 'https://www.googletagmanager.com/gtag/js?id=' + id
const temp = await mkdtemp(join(tmpdir(), 'epos-analytics-'))
let browser
try {
  // Build independently of the normal output and any production environment.
  await cp('public', join(temp,'public'), {recursive:true})
  execFileSync(process.execPath, [resolve('scripts/build.js')], {cwd:temp, env:{GA_MEASUREMENT_ID:id}})
  const headers = JSON.parse(await readFile('vercel.json','utf8')).headers[0].headers
  const policy = headers.find(h=>h.key === 'Content-Security-Policy').value
  browser = await chromium.launch()
  const page = await browser.newPage({viewport:{width:390,height:844}})
  page.setDefaultTimeout(5000)
  const remote = [], errors = []
  page.on('pageerror', err=>errors.push(err.message))
  await page.route('**/*', route => {
    const req = route.request()
    const url = new URL(req.url())
    if ([origin,fork].includes(url.origin)) {
      const path = join(temp,'dist',url.pathname,url.pathname.endsWith('/') ? 'index.html' : '')
      return route.fulfill({path, headers:{'Content-Security-Policy':policy}})
    }
    remote.push([req.url(),req.headers().referer])
    if (req.url() !== tag) return route.abort()
    return route.fulfill({contentType:'text/javascript', body:`
      document.cookie = '_ga=test; Path=/; Secure'
      document.cookie = '_ga_TEST123456=test; Path=/; Secure'
      window.mockTagLoaded = true
    `})
  })

  const banner = page.locator('#analytics-banner')
  const settings = page.locator('#analytics-settings')
  const decline = page.locator('#analytics-decline')
  await page.goto(origin+'/?q=private#secret', {referer:'https://referrer.example/private'})
  assert.ok(await banner.isVisible())
  assert.deepEqual(remote,[])
  await decline.click()
  await page.reload()
  assert.ok(await banner.isHidden())
  assert.deepEqual(remote,[])

  await settings.click()
  await page.locator('#analytics-accept').click()
  await page.waitForFunction(()=>window.mockTagLoaded)
  await page.locator('#search').fill('another private query')
  const queue = await page.evaluate(()=>window.dataLayer.map(entry=>Array.from(entry)))
  const defaults = queue.findIndex(entry=>entry[0] === 'set')
  const initialisation = queue.findIndex(entry=>entry[0] === 'js')
  assert.ok(defaults >= 0 && defaults < initialisation, 'Apply privacy and page view defaults before the tag initialises')
  assert.equal(queue[defaults][1].page_location,origin+'/')
  assert.equal(queue[defaults][1].page_referrer,'')
  assert.equal(queue[defaults][1].send_page_view,false)
  const config = queue.find(entry=>entry[0] === 'config')
  assert.equal(config[1],id)
  assert.equal(config[2].send_page_view,false)
  const views = queue.filter(entry=>entry[0] === 'event' && entry[1] === 'page_view')
  assert.equal(views.length,1)
  assert.equal(views[0][2].page_location,origin+'/')
  assert.equal(views[0][2].page_referrer,'')
  assert.doesNotMatch(JSON.stringify(queue),/private|secret|referrer\.example/)
  assert.deepEqual(remote,[[tag,undefined]])

  await page.reload()
  await page.waitForFunction(()=>window.mockTagLoaded)
  assert.ok(await banner.isHidden())
  assert.equal((await page.context().cookies()).length,2)
  await settings.click()
  await decline.click()
  assert.equal(await page.evaluate(id=>window['ga-disable-'+id],id),true)
  assert.deepEqual(await page.context().cookies(),[])
  await page.reload()
  assert.ok(await banner.isHidden())

  // Even an existing opt-in cannot start the production tag on a different host.
  await page.addInitScript(()=>localStorage.setItem('epos-analytics',JSON.stringify({
    choice:'accepted',expires:Date.now()+60000
  })))
  await page.goto(fork+'/')
  assert.ok(await settings.isHidden())
  assert.ok(await banner.isHidden())
  assert.deepEqual(remote,[[tag,undefined],[tag,undefined]])
  assert.deepEqual(errors,[])
  console.log('Analytics consent, privacy, withdrawal and production origin checks passed.')
} finally {
  await browser?.close()
  await rm(temp,{recursive:true,force:true})
}
