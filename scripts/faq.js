import { byId } from '../public/directory.js'
import { icon, systemPath } from '../public/ui.js'
import { topics } from './questions.js'

const providerSource = (id, name) => {
  const provider = byId.get(id)
  const url = provider.sources[name]
  if (!url) throw Error(`Unknown source for ${id}: ${name}`)
  return [name.includes(provider.name) ? name : provider.name + ' · ' + name, url]
}

export const references = {
  sensei: providerSource('yessensei','YesSensei'),
  restaurant: providerSource('yessensei','Restaurant features and handheld ordering'),
  senseiPrice: providerSource('yessensei','UK software pricing'),
  senseiPay: providerSource('yessensei','Payments'),
  senseiCompany: providerSource('yessensei','Companies House'),
  eposCompany: providerSource('eposnow','About Epos Now'),
  eposnow: providerSource('eposnow','Systems and pricing'),
  square: providerSource('square','Square UK pricing'),
  squareOffline: providerSource('square','Offline payments'),
  blinq: providerSource('blinq','UK pricing'),
  blinqApp: providerSource('blinq','UK App Store'),
  toast: providerSource('toast','UK plans'),
  toastOffline: providerSource('toast','Offline card payments'),
  shoptill: providerSource('shoptill','Plans and pricing'),
  kobas: providerSource('kobas','Hospitality EPOS'),
  kobasPrice: providerSource('kobas','Subscription pricing'),
  windows: providerSource('eposdirect','Software and prices'),
  icr: providerSource('icrtouch','TouchPoint'),
  icrDealer: providerSource('icrtouch','About ICRTouch'),
  posso: providerSource('posso','UK pricing'),
  posable: providerSource('posable','Pricing'),
  posableOffline: providerSource('posable','Offline use'),
  zonal: providerSource('zonal','Aztec EPOS'),
  zonalCompany: providerSource('zonal','Companies House'),
  tevalis: providerSource('tevalis','Tevalis EPOS'),
  lightspeed: providerSource('lightspeed','UK retail features'),
  eurostop: providerSource('eurostop','Multi-store retail'),
  shopmate: providerSource('shopmate','ShopMate 360'),
  basic: ['Small Business UK · Point of sale guide', 'https://smallbusiness.co.uk/which-point-sale-pos-systems-cost-2543877/'],
  demo: ['Toast · Choosing a restaurant till', 'https://pos.toasttab.com/uk/blog/on-the-line/how-to-choose-a-restaurant-pos-system'],
  switching: ['Epos Now · Switching providers', 'https://www.eposnow.com/uk/resources/switching-pos-provider/'],
  squareFees: ['Square · UK fees','https://squareup.com/gb/en/legal/general/fees'],
  psr: ['Payment Systems Regulator · Card acquiring', 'https://www.psr.org.uk/our-work/market-reviews/market-review-into-the-supply-of-card-acquiring-services/'],
  toastTerms: ['Toast · UK merchant agreement', 'https://pos.toasttab.com/uk/merchant-agreement'],
  posableTerms: ['POSable · Terms', 'https://posable.co.uk/terms/'],
  returns: ['GOV.UK · Returns and refunds', 'https://www.gov.uk/accepting-returns-and-giving-refunds'],
  xero: ['Lightspeed · Xero integration', 'https://www.lightspeedhq.com/uk/integrations/xero/'],
  foodVAT: ['HMRC · Catering and takeaway VAT', 'https://www.gov.uk/guidance/catering-takeaway-food-and-vat-notice-7091'],
  vat: ['HMRC · VAT records', 'https://www.gov.uk/charge-reclaim-record-vat/keeping-vat-records'],
  mtd: ['HMRC · Making Tax Digital for VAT', 'https://www.gov.uk/government/publications/vat-notice-70022-making-tax-digital-for-vat/vat-notice-70022-making-tax-digital-for-vat'],
  marketing: ['GOV.UK · Direct marketing', 'https://www.gov.uk/marketing-advertising-law/direct-marketing'],
  pci: ['PCI Security Standards Council · Outsourcing payments', 'https://www.pcisecuritystandards.org/faqs/does-pci-dss-apply-to-merchants-who-outsource-all-payment-processing-operations-and-never-store-process-or-transmit-cardholder-data/'],
  contracts: ['ICO · Contracts with data processors','https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/what-needs-to-be-included-in-the-contract/']
}
const allQuestions = topics.flatMap(topic => topic.items)
const preview = [
  'what-is-epos', 'pos-vs-epos', 'best-epos', 'cost', 'free-software', 'hidden-costs', 'card-reader',
  'cafe', 'restaurant', 'retail-shop', 'pub', 'takeaway', 'till-count', 'offline'
]
const escape = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>', '&gt;')

function renderAnswer(item, home = false) {
  const ids = new Set()
  const text = escape(item.answer).replace(/@([a-z0-9-]+)/g, (_, id) => {
    const p = byId.get(id)
    if (!p) throw Error(`Unknown system ${id} in ${item.id}`)
    ids.add(id)
    return `<a href="${systemPath(p)}">${p.name}</a>${p.promoted ? ' <span class="disclosure">(promoted)</span>' : ''}`
  })
  const links = item.sources.map(key => {
    const [name, url] = references[key]
    const label = key === 'sensei' ? 'YesSensei · Product overview' : name
    return `<a href="${url}" target="_blank" rel="noopener${url.includes('yessensei.io') ? ' sponsored' : ''}">${escape(label)} ${icon('external',14)}</a>`
  })
  const comparison = ids.size > 1 ? `<a class="faq-compare js" href="/?compare=${[...ids].join(',')}">${icon('compare',16)} Compare ${new Intl.ListFormat('en-GB').format([...ids].map(id => byId.get(id).name))} ${icon('right',16)}</a>` : ''
  return `<details class="question" id="${item.id}"${home && item.id === preview[0] ? ' open' : ''}>
    <summary>${escape(item.title)}${icon('down',21)}</summary>
    <div class="answer">
      ${text.split('\n\n').map(p => `<p>${p}</p>`).join('')}
      ${comparison}
      ${links.length ? `<div class="citations">${links.join('')}</div>` : ''}
      ${home ? '' : `<a class="permalink" href="#${item.id}" aria-label="Link to answer — ${escape(item.title)}">${icon('link',15)} Link to answer</a>`}
    </div>
  </details>`
}

export function homeFAQ() {
  return `<section class="home-faq" id="epos-questions" aria-labelledby="faq-heading">
    <div><h2 id="faq-heading">Common EPOS questions</h2>
    <p>Choosing a till? Check what the monthly price covers, which equipment you can keep and how the system handles <a href="/rush/">the Saturday Rush Test</a>.</p>
    <a class="all-questions" href="/faq/">All ${allQuestions.length} questions ${icon('right')}</a></div>
    <div>${preview.map(id => renderAnswer(allQuestions.find(q => q.id === id),true)).join('')}</div>
  </section>`
}

export function faqPage() {
  const choices = [{id:'all',label:'All questions',items:allQuestions}, ...topics]
  return `<section class="faq-intro">
    <div class="wrap">
      <div><h1>EPOS questions, <span>answered.</span></h1>
      <p>${allQuestions.length} practical answers for UK shops, cafés, pubs and restaurants.</p></div>
      <form role="search" class="search js">
        ${icon('search',22)}
        <input id="faq-search" type="search" placeholder="Search questions and answers…" aria-label="Search questions and answers" autocomplete="off">
        <kbd>/</kbd><button type="button" class="x" hidden aria-label="Clear search" id="clear-faq">${icon('close',20)}</button>
      </form>
    </div>
  </section>
  <div class="wrap faq-layout">
    <aside class="topic-panel">
      <nav aria-label="FAQ topics">
        ${choices.map(t => `<a data-topic="${t.id}" href="${t.id === 'all' ? '/faq/' : '#' + t.id}"${t.id === 'all' ? ' aria-current="true"' : ''}>${t.label}<span>${t.items.length}</span></a>`).join('')}
      </nav>
      <label class="topic-dropdown js"><select aria-label="FAQ topic">${choices.map(t => `<option value="${t.id}">${t.label} (${t.items.length})</option>`).join('')}</select>${icon('down')}</label>
      <p>We base recommendations on published features and costs. YesSensei has a promoted listing. <a href="/methodology/#recommendations">How we choose</a></p>
    </aside>
    <div id="answers">
      <div class="faq-status js"><span role="status" id="faq-count">${allQuestions.length} questions</span><button id="expand-all">Expand all</button></div>
      ${topics.map(group => `<section id="${group.id}" class="topic"><h2>${group.label}</h2>${group.items.map(item => renderAnswer(item)).join('')}</section>`).join('')}
      <div hidden id="no-answers"><h2>No matching questions</h2><p>Try another phrase or search all topics.</p><button class="primary" id="reset-faq">Show all questions</button></div>
      <p class="help-link">Still have a question? <a href="/contribute/">Suggest a new FAQ ${icon('right',16)}</a></p>
    </div>
  </div>`
}
