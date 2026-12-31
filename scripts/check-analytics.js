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
  const accept = page.locator('#analytics-accept')
  const oldChoice = choice => page.evaluate(choice=>localStorage.setItem('epos-analytics',
    JSON.stringify({choice,expires:Date.now()+60000})),choice)
  const verifyPageView = async (referrer, campaign = {}, path = '/') => {
    await page.waitForFunction(()=>window.mockTagLoaded)
    const queue = await page.evaluate(()=>window.dataLayer.map(entry=>Array.from(entry)))
    const defaults = queue.findIndex(entry=>entry[0] === 'set')
    const initialisation = queue.findIndex(entry=>entry[0] === 'js')
    assert.ok(defaults >= 0 && defaults < initialisation, 'Set privacy and page view defaults before initialisation')
    const config = queue.find(entry=>entry[0] === 'config')
    assert.equal(config[1],id)
    const expected = {page_location:origin+path, page_referrer:referrer, ...campaign}
    for (const options of [queue[defaults][1], config[2]]) {
      assert.equal(options.send_page_view,false)
      for (const [key,value] of Object.entries(expected)) assert.equal(options[key],value)
    }
    const views = queue.filter(entry=>entry[0] === 'event' && entry[1] === 'page_view')
    assert.deepEqual(views,[['event','page_view',expected]])
    assert.doesNotMatch(JSON.stringify(queue),/private|secret|ignore_referrer/)
    assert.deepEqual(remote.splice(0),[[tag,undefined]])
  }

  await page.goto(origin+'/?utm_source=reddit', {referer:'https://www.reddit.com/r/private'})
  assert.ok(await banner.isVisible())
  assert.deepEqual(remote,[])
  await decline.click()
  await page.reload()
  assert.ok(await banner.isHidden())
  assert.deepEqual(remote,[])

  // Reconfirm old opt-ins before collecting referral data. Preserve old declines.
  await oldChoice('declined')
  await page.reload()
  assert.ok(await banner.isHidden())
  assert.deepEqual(remote,[])
  await oldChoice('accepted')
  await page.goto(origin+'/?q=private#secret', {referer:'https://www.google.co.uk/search?q=private'})
  assert.ok(await banner.isVisible())
  assert.deepEqual(remote,[])
  await accept.click()
  await page.locator('#search').fill('another private query')
  await verifyPageView('https://www.google.co.uk/')

  await page.goto(origin+'/?utm_source=chatgpt.com&q=private')
  await verifyPageView('',{campaign_source:'chatgpt.com'})
  assert.ok(await banner.isHidden())
  assert.equal((await page.context().cookies()).length,2)
  await page.goto(origin+'/quadrant/?feature=private&utm_source=reddit&utm_medium=social&utm_campaign=uk_launch&utm_term=private&utm_content=secret#private',
    {referer:'https://www.reddit.com/r/private/?id=secret'})
  await verifyPageView('https://www.reddit.com/',{
    campaign_source:'reddit',campaign_medium:'social',campaign_name:'uk_launch'
  },'/quadrant/')
  for (const referer of [undefined, origin+'/?q=private', 'https://www.epos.reviews/', 'https://127.0.0.1/']) {
    await page.goto(origin+'/?utm_source=private%40example.org&utm_medium=private&gclid=secret',{referer})
    await verifyPageView('')
  }
  await page.goto(origin+'/?utm_source=reddit&utm_medium=private%2Flink&utm_campaign=12345678')
  await verifyPageView('',{campaign_source:'reddit'})
  await page.goto(origin+'/?utm_source=private&utm_source=secret')
  await verifyPageView('')

  const accepted = await page.evaluate(()=>localStorage.getItem('epos-analytics'))
  await settings.click()
  await decline.click()
  assert.equal(await page.evaluate(id=>window['ga-disable-'+id],id),true)
  assert.deepEqual(await page.context().cookies(),[])
  await page.reload()
  assert.ok(await banner.isHidden())
  assert.deepEqual(remote,[])

  // The FAQ can drop the query string while the visitor is still deciding.
  await page.goto(origin+'/faq/?utm_source=reddit&utm_medium=social#private')
  await page.locator('#faq-search').fill('private')
  assert.equal(new URL(page.url()).search,'')
  assert.deepEqual(remote,[])
  await settings.click()
  await accept.click()
  await verifyPageView('',{campaign_source:'reddit',campaign_medium:'social'},'/faq/')

  // Even an existing opt-in cannot start the production tag on a different host.
  await page.addInitScript(value=>localStorage.setItem('epos-analytics',value),accepted)
  await page.goto(fork+'/')
  assert.ok(await settings.isHidden())
  assert.ok(await banner.isHidden())
  assert.deepEqual(remote,[])
  assert.deepEqual(errors,[])
  console.log('Analytics attribution, consent, privacy, withdrawal and production origin checks passed.')
} finally {
  await browser?.close()
  await rm(temp,{recursive:true,force:true})
}
