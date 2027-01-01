import { cp, mkdir, writeFile } from 'node:fs/promises'
import { categories, countries, options, providers, checked, quickFeatures, tagLabel } from '../public/directory.js'
import { icon, logo, locationLabel, systemPath, visit, offlineInfo } from '../public/ui.js'
import { rushPage } from './rush.js'
import { quadrantPage } from './quadrant.js'
import { guide, methodology } from './editorial.js'
import { buildDiscovery, discoveryHead } from './discovery.js'
import { faqPage, homeFAQ } from './faq.js'
import { feedbackBody, contributeBand, contributePage, repo } from './community.js'

const origin = new URL(process.env.SITE_URL || 'https://epos.reviews').origin
const analyticsId = process.env.GA_MEASUREMENT_ID?.trim()
if (analyticsId && !/^G-[A-Z0-9]{6,20}$/.test(analyticsId)) throw Error('Invalid GA_MEASUREMENT_ID')
const date = new Date(checked).toLocaleDateString('en-GB', {dateStyle: 'long', timeZone: 'UTC'})
const paths = []
const nav = {'/':'Directory','/quadrant/':'Quadrant','/buying-guide/':'Buying guide','/faq/':'FAQs','/methodology/':'How we compare'}
const wordmark = `<a href="/" class="wordmark" aria-label="epos.reviews home"><img src="/receipt.svg" width="34" height="36" alt=""><span>epos<span>.reviews</span></span></a>`
const github = `<a href="${repo}" class="github" target="_blank" rel="noopener">${icon('github',20)} GitHub ${icon('external',15)}</a>`
const promoted = p => p.promoted ? `<a href="/methodology/#promotion" class="promoted">${icon('star',13)}Promoted</a>` : ''
const compare = p => `<label class="select-system"><input type="checkbox" data-id="${p.id}" aria-label="Compare ${p.name}">Compare</label>`
const back = `<a class="back" href="/">${icon('left')} All systems</a>`

function shell(path, title, description, main) {
  const links = Object.entries(nav).map(([url, label]) =>
    `<a href="${url}"${path === url ? ' aria-current="page"' : ''}>${label}</a>`).join('')
  return `<!doctype html>
<html lang="en-GB">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | epos.reviews</title>
  <meta name="description" content="${description}">
  <meta property="og:title" content="${title} | epos.reviews">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${origin}/${path === '/rush/' ? 'rush.png' : 'high-street.webp'}">
  ${path === '/rush/' ? '<meta property="og:image:alt" content="Would your till sell a seventh wing? A demo receipt shows six in stock, two sold separately and four in a meal deal."><meta name="twitter:card" content="summary_large_image">' : ''}
  <meta property="og:type" content="website">
  <meta property="og:url" content="${origin}${path}">
  ${path === '/404.html' ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${origin}${path}">`}
  ${discoveryHead(origin,path,title,description)}
  <link rel="icon" type="image/svg+xml" href="/receipt.svg">
  <link rel="preload" as="font" href="/fonts/dm-sans.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="/community.css">
  ${path === '/quadrant/' ? '<link rel="stylesheet" href="/quadrant.css"><script type="module" src="/quadrant.js"></script>' : ''}
  ${path === '/rush/' ? '<link rel="stylesheet" href="/rush.css"><script type="module" src="/rush.js"></script>' : ''}
  <script type="module" src="/app.js"></script>
  ${analyticsId ? `<link rel="stylesheet" href="/analytics.css">
  <script type="module" id="analytics-loader" src="/analytics.js" data-id="${analyticsId}"></script>` : ''}
  ${path === '/faq/' ? '<script type="module" src="/faq.js"></script>' : ''}
</head>
<body>
<a href="#main" class="skip">Skip to content</a>
<header class="mast">
 <div class="wrap mast-inner">
  ${wordmark}
  <nav aria-label="Main" id="navigation">${links}${github}</nav>
  <div class="actions">
   ${github}
   <button type="button" class="primary js" data-open-compare aria-haspopup="dialog">${icon('compare')} Compare <span class="count">0</span></button>
   <button type="button" class="menu js" aria-label="Menu" aria-controls="navigation" aria-expanded="false">${icon('menu',23)}</button>
  </div>
 </div>
</header>
<main id="main">${main}</main>
<footer><div class="wrap">
  <div class="footer-main">${wordmark}<nav aria-label="Footer">${links}<a href="/contribute/">Contribute</a>${github}</nav></div>
  <div class="fine"><span>Provider information checked ${date}. <a href="/data/systems.json">Systems JSON</a> · <a href="/data/faq.json">FAQs JSON</a></span>
  ${analyticsId ? '<button type="button" id="analytics-settings" aria-controls="analytics-banner" hidden>Analytics settings</button>' : ''}
  <a href="${repo}/issues">Suggest a change ${icon('external',15)}</a></div>
</div></footer>
${analyticsId ? `<section id="analytics-banner" aria-label="Analytics cookies" tabindex="-1" hidden>
  <p><strong id="analytics-status"></strong>May we use Google Analytics cookies to see which sites and campaigns bring visitors here and which pages they read? <a href="/methodology/#privacy">Privacy details</a></p>
  <div><button type="button" id="analytics-decline">Decline</button><button type="button" id="analytics-accept">Accept</button></div>
</section>` : ''}
<div class="tray" hidden><div id="selected"></div><button type="button" class="primary" data-open-compare>Compare <span class="count"></span> ${icon('right')}</button></div>
<dialog id="comparison" aria-labelledby="compare-title">
  <div class="dialog-head"><h2 id="compare-title">Compare systems</h2><button class="x" aria-label="Close comparison" data-close>${icon('close',24)}</button></div>
  <div id="compare-body"></div>
</dialog>
<div role="status" class="notice"></div>
</body></html>`
}

function card(p) {
  return `<article class="provider${p.promoted ? ' featured' : ''}" data-system="${p.id}">
   <div class="identity">
    ${logo(p)}
    <div><h3><a href="${systemPath(p)}">${p.name}</a></h3>${locationLabel(p)}</div>
    ${promoted(p)}
   </div>
   <p>${p.summary}</p>
   <ul class="tags">${p.tags.map(key => `<li data-tag="${key}">${tagLabel(key)}</li>`).join('')}</ul>
   <div class="cost"><strong>${p.price}</strong>${p.promoted ? visit(p) : ''}</div>
   <details class="quick-feedback">
     <summary>Pros, cons and feedback ${icon('down',16)}</summary>
     ${feedbackBody(p)}
   </details>
   <div class="card-actions">${compare(p)}
    <a class="details" href="${systemPath(p)}" aria-label="Read review of ${p.name}">Read review ${icon('right',17)}</a>
   </div>
  </article>`
}

function directory() {
  const cats = Object.entries(categories).map(([key, label]) =>
    `<button data-category="${key}" aria-pressed="${key === 'all'}">${icon(key === 'all' ? 'grid' : key)}${label}</button>`).join('')
  return `<section class="intro"><div class="wrap">
    <div class="lead">
      <h1>UK <span>EPOS reviews</span><br>and comparisons</h1>
      <p>Compare ${providers.length} till systems for shops, cafés, pubs and restaurants. Check prices, features and customer feedback.</p>
      <form class="search js" role="search">
        ${icon('search',23)}
        <input aria-label="Search systems" type="search" id="search" placeholder="Search systems or features…" autocomplete="off" maxlength="120">
        <kbd>/</kbd>
        <button type="button" class="x" hidden aria-label="Clear search" id="clear-search">${icon('close',21)}</button>
      </form>
    </div>
    <img class="street" width="1881" height="836" alt="" src="/high-street.webp" fetchpriority="high">
  </div></section>
  <div class="wrap">
    <div class="toolbar js">
      <div class="categories" role="group" aria-label="Business type">${cats}</div>
      <div class="filter-group">
      <label class="country"><select aria-label="Company country" id="country">
        <option value="">All countries</option>
        ${Object.entries(countries).map(([code, label]) => `<option value="${code}">${label}</option>`).join('')}
      </select>${icon('down',16)}</label>
      <button id="filter" aria-haspopup="dialog">${icon('filters',19)}Filters<span hidden id="filter-count"></span></button></div>
    </div>
    <dialog id="filters" aria-labelledby="filter-title">
      <form method="dialog">
        <div class="dialog-head"><h2 id="filter-title">Filter systems</h2><button type="button" class="x" aria-label="Close filters" data-close>${icon('close',24)}</button></div>
        <p>Show systems with every selected feature. Some need a separate plan, integration or compatible hardware.</p>
        <div class="filter-options">${Object.entries(options).map(([key,name]) => `<label><input type="checkbox" name="feature" value="${key}">${name}</label>`).join('')}</div>
        <div class="filter-actions"><button type="reset">Clear filters</button><button class="primary" type="submit">Show results</button></div>
      </form>
    </dialog>
    <section id="results" aria-label="Systems directory">
      <div class="result-head">
        <h2 id="result-count" aria-live="polite">${providers.length} systems</h2>
        <div class="display js">
          <a class="quadrant-link" href="/quadrant/" aria-label="View EPOS quadrant">${icon('quadrant',18)} <span>Quadrant</span></a>
          <label class="sort"><span>Sort by</span>
            <select aria-label="Sort systems" id="sort"><option value="featured">Featured</option><option value="name">Name (A–Z)</option><option value="priced">Prices first</option></select>${icon('down',16)}
          </label>
          <div class="switch" role="group" aria-label="Display">
            <button aria-label="Grid view" aria-pressed="true" data-view="grid">${icon('grid',18)}</button>
            <button aria-label="List view" aria-pressed="false" data-view="list">${icon('list',20)}</button>
          </div>
        </div>
      </div>
      <div class="quick js" role="group" aria-label="Quick feature filters">
        <span>Features</span>
        <div class="feature-strip">
          ${[...quickFeatures, ...Object.keys(options).filter(key=>!quickFeatures.includes(key))].map(key =>
            `<button type="button" data-feature="${key}" aria-pressed="false"${quickFeatures.includes(key) ? '' : ' hidden'}>${icon('tick',14)}${tagLabel(key)}</button>`).join('')}
        </div>
        <button type="button" id="clear-features" hidden>Clear features</button>
      </div>
      <div id="systems">${providers.map(card).join('')}</div>
      <div id="empty" hidden><h3>No matching systems</h3><p>Try a shorter search or remove a filter.</p><button data-reset class="primary">Reset search and filters</button></div>
    </section>
    <aside class="footnote">Prices cover different plans and equipment. Check each profile for VAT, fees and contract terms. <a href="/methodology/">How we compare ${icon('right',16)}</a></aside>
    ${homeFAQ()}
    ${contributeBand}
  </div>`
}

function profile(p) {
  return `<div class="reading profile">
    ${back}
    <div class="identity">${logo(p)}<div><h1>${p.name}</h1>${locationLabel(p)}</div>${promoted(p)}</div>
    <p class="intro-copy">${p.fit}</p>
    <div class="profile-actions">${visit(p)}${compare(p)}</div>
    <section id="feedback">
      <h2>Pros and cons</h2>
      ${feedbackBody(p)}
      <p class="small">We base pros and cons on published product information. Customer accounts describe individual experiences. <a href="/methodology/#feedback">How we use feedback</a></p>
    </section>
    <h2>Pricing</h2>
    <p>${p.terms}</p>
    <h2>Hardware</h2><p>${p.hardware}</p>
    <h2>Offline trading</h2><p>${p.offline ? offlineInfo(p) + ' Confirm card acceptance with your payment provider.' : 'Ask which till functions work without internet and whether you can still accept card payments.'}</p>
    <h2>Features</h2><ul class="profile-features">${p.features.filter(key => key !== 'publicPrice').map(key=>`<li><a href="/?feature=${key}#results">${options[key]}</a></li>`).join('')}</ul>
    <p class="small">Availability varies by plan. Some features need extra equipment or integrations.</p>
    <h2>What to ask in a demo</h2><p>${p.check}</p>
    <h2>Sources</h2><p class="small">Checked ${date}. ${p.promoted ? 'YesSensei has a promoted listing. ' : ''}<a href="/methodology/">How we compare</a></p>
    <ul class="sources">${Object.entries(p.sources).map(([label,url]) => `<li><a href="${url}" target="_blank" rel="noopener">${label} ${icon('external',16)}</a></li>`).join('')}</ul>
  </div>`
}

async function page(path, title, description, content) {
  const file = path.endsWith('/') ? path + 'index.html' : path
  const output = 'dist' + file
  await mkdir(output.slice(0, output.lastIndexOf('/')), {recursive: true})
  await writeFile(output, shell(path,title,description,content))
  if (path.endsWith('/')) paths.push(path)
}
await cp('public', 'dist', {recursive:true})
await page('/', 'UK EPOS reviews for retail and hospitality', `Compare ${providers.length} EPOS systems for UK shops, cafés, pubs and restaurants. Read customer feedback, weigh up pros and cons, and check till prices and offline support.`, directory())
for (const p of providers) {
  const product = /\b(?:epos|pos)\b/i.test(p.name) ? p.name : p.name + ' EPOS'
  await page(systemPath(p), product + ' review, UK pricing and features', p.summary, profile(p))
}
await page('/quadrant/', 'UK EPOS quadrant by innovation and operating tools', 'Explore UK EPOS systems on an interactive quadrant. See the documented technology and operating features behind each position.', quadrantPage(compare, promoted))
await page('/buying-guide/', 'EPOS buying guide', 'How to cost an EPOS system and test it in a shop, café or restaurant.', `<article class="reading">${back}<h1>EPOS buying guide</h1>${guide}<p><a href="/faq/">Read the 50 EPOS questions and recommendations</a></p>${back}</article>`)
await page('/rush/', 'The Saturday Rush Test – free EPOS demo scorecard', 'Try five real-world tasks in a shop or hospitality till demo. Compare three EPOS suppliers on your phone or download the free A4 scorecard.', rushPage())
await page('/faq/', '50 EPOS questions and recommendations', 'Practical UK EPOS guides for shops, restaurants, cafés and pubs. Compare costs, payment fees, hardware, offline trading and switching.', faqPage())
await page('/contribute/', 'How to contribute', 'Suggest an EPOS provider, correct a price or help improve the directory on GitHub.', contributePage)
await page('/methodology/', 'How we compare', 'How epos.reviews checks UK EPOS providers, prices and promoted placements.', `<article class="reading">${back}<h1>How we compare</h1>${methodology}${back}</article>`)
await page('/404.html', 'Page not found', 'Return to the UK EPOS directory.', `<div class="reading"><h1>Page not found</h1>${back}</div>`)
await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/css" href="/sitemap.css"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${origin}${path}</loc></url>`).join('\n')}
</urlset>
`)
await buildDiscovery(origin)
await writeFile('dist/robots.txt', `User-agent: OAI-SearchBot\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`)
console.log(`Built ${paths.length} static pages + 404 for ${origin}`)
