import { icon } from '../public/ui.js'
import { feedback } from '../public/feedback.js'

export const repo = 'https://github.com/epos-reviews/directory'
const issues = repo + '/issues'

const trustpilotProfiles = {
  yessensei: 'yessensei.io', eposnow: 'eposnow.com', toast: 'toasttab.com',
  icrtouch: 'www.icrtouch.com', kobas: 'www.kobas.co.uk', square: 'squareup.com/gb',
  lightspeed: 'lightspeedhq.co.uk', tevalis: 'www.tevalis.com',
  zonal: 'www.zonal.co.uk', shopmate: 'shopmate.co.uk', blinq: 'blinqme.com'
}

export function feedbackBody(p) {
  const entry = feedback[p.id]
  const links = entry.sources.map(([label,url]) => {
    const source = url.includes('trustpilot.com') ? 'Trustpilot · ' : ''
    return `<a href="${url}" rel="noopener" target="_blank">${source}${label} ${icon('external',14)}</a>`
  })
  if (trustpilotProfiles[p.id]) {
    links.push(`<a href="https://uk.trustpilot.com/review/${trustpilotProfiles[p.id]}" target="_blank" rel="noopener">All Trustpilot reviews ${icon('external',14)}</a>`)
  }
  return `<div class="verdict">
    <dl>
      <div><dt>Pros</dt><dd>${entry.pro}</dd></div>
      <div><dt>Cons</dt><dd>${entry.con}</dd></div>
    </dl>
    <div class="customer">
      <strong>${entry.supplier ? 'Customer feedback published by the supplier' : 'Customer feedback'}</strong>
      <p>${entry.report}</p>
      <div class="citations">${links.join('')}</div>
    </div>
  </div>`
}

export const contributeBand = `<section class="contribute-band" aria-labelledby="contribute-heading">
  <div>
    <h2 id="contribute-heading">Help improve epos.reviews</h2>
    <p>Found a new till, a price change or a missing detail? This directory is open source.</p>
  </div>
  <div><a class="primary" href="${repo}" rel="noopener" target="_blank">${icon('github',20)} View on GitHub ${icon('external',16)}</a>
    <a href="/contribute/">How to contribute ${icon('right',17)}</a></div>
</section>`

export const contributePage = `<article class="reading contribute">
  <a class="back" href="/">${icon('left')} All systems</a>
  <h1>How to contribute</h1>
  <p>Help UK shops and hospitality teams compare tills. You can suggest a change on GitHub without writing any code.</p>
  <div class="community-links"><a class="primary" href="${issues}/new">Suggest a change ${icon('external',16)}</a>
    <a href="${repo}">${icon('github',19)} View project on GitHub</a></div>
  <h2>Report a correction or suggest a system</h2>
  <ol>
    <li><a href="${issues}">Search existing issues</a> for the provider or question. Add your evidence to an existing discussion if you find a match.</li>
    <li>Sign in to GitHub and <a href="${issues}/new">open an issue</a>. Name the system or FAQ in the title and link to the page you want changed.</li>
    <li>Describe the change and link to a public source. For pricing, include the UK plan, date, VAT status, equipment, minimum term and any temporary discount you know about.</li>
    <li>Say whether you sell, work for or receive referrals from the company. A maintainer can then check the evidence and update the directory.</li>
  </ol>
  <h2>Share a customer experience</h2>
  <p>Tell us what kind of business you run, which product you used, when you used it and what happened. A link to a public review helps us check the account. We distinguish supplier testimonials from reviews on public platforms.</p>
  <p>GitHub issues are public. Leave out customer names, receipts, private messages, credentials, account numbers and card details.</p>
  <h2>Submit a pull request</h2>
  <p>Fork <a href="${repo}">the repository</a>, create a branch and edit the relevant source file. Use the provider record for pricing, the feedback file for customer experiences and the questions file for FAQs. Keep factual claims and opinions separate.</p>
  <p>Follow the <a href="${repo}/blob/main/CONTRIBUTING.md">local setup and testing guide</a>. Open a pull request against <code>main</code> with your evidence and the checks you ran. Include desktop and mobile screenshots for layout changes.</p>
  <a class="back" href="/methodology/">How we compare ${icon('right')}</a>
</article>`

export const methods = `<h2 id="recommendations">How we choose recommendations</h2>
<p>We chose 50 common questions from UK business owner discussions, buying guides and provider FAQs. Examples include <a href="https://www.reddit.com/r/smallbusinessuk/comments/1wue94g/epos_system_small_cafe/">a café owner’s question</a>, <a href="https://www.reddit.com/r/smallbusinessuk/comments/1u85jwq/pos_for_restaurant_and_bar_business/">a restaurant and bar discussion</a> and the <a href="https://smallbusiness.co.uk/which-point-sale-pos-systems-cost-2543877/">Small Business UK guide</a>. We group them by topic. We have no measured search-volume ranking.</p>
<p>Our recommendations match a specific use case with published UK features, equipment and costs. Confirm prices with the supplier before signing. Where two products serve different needs, we explain the trade-off and suggest a test. YesSensei’s promoted placement is separate from this assessment.</p>
<h2 id="feedback">How we use customer feedback</h2>
<p>Pros and cons are our assessment of documented capabilities, costs and limits. Customer feedback summarises individual public accounts and links to the originals. We identify supplier-published stories separately. Dates refer to the review or article unless we specify otherwise.</p>
<p>One person’s experience may reflect an older edition, a local installer or a particular plan. We have not independently verified individual reports. We use no star scores or implied customer consensus. When evidence is thin, we identify what buyers still need to check. <a href="/contribute/">Send a source or correction</a>.</p>`
