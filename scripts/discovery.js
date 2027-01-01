import { mkdir, writeFile } from 'node:fs/promises'
import { byId, categories, checked, countries, options, providers, tagLabel } from '../public/directory.js'
import { feedback } from '../public/feedback.js'
import { systemPath } from '../public/ui.js'
import { topics } from './questions.js'
import { references } from './faq.js'

import { quadrantData } from './quadrant.js'

const name = 'epos.reviews'
const disclosure = 'YesSensei is promoted. Directory order is not a rating. Features and prices come from published UK offers. Confirm current terms with suppliers. An unlisted feature is unverified. Feedback reflects individual accounts.'
const providerFor = path => byId.get(path.match(/^\/systems\/([a-z0-9-]+)\/$/)?.[1])

export function discoveryHead(origin, path, title, description) {
  if (path === '/404.html') return ''
  const p = providerFor(path)
  const dataset = p ? `systems/${p.id}` : path === '/' ? 'systems' : path === '/faq/' ? 'faq' : path === '/quadrant/' ? 'quadrant' : null
  const site = {'@type':'WebSite', '@id':origin+'/#website', name, url:origin+'/', inLanguage:'en-GB'}
  const page = {
    '@type': path === '/' ? 'CollectionPage' : 'WebPage',
    '@id':origin+path+'#page', url:origin+path, name:title, description,
    inLanguage:'en-GB', isPartOf:{'@id':site['@id']}
  }
  if (p) {
    page.about = {'@type':'SoftwareApplication', name:p.name, applicationCategory:'BusinessApplication',
      url:Object.values(p.sources)[0], image:origin+'/brands/'+p.id+'.webp'}
    page.citation = [...Object.values(p.sources), ...feedback[p.id].sources.map(([,url])=>url)]
  } else if (path === '/') {
    page.mainEntity = {'@type':'ItemList',itemListOrder:'https://schema.org/ItemListUnordered',
      numberOfItems:providers.length, itemListElement:providers.map((system,index)=>({
        '@type':'ListItem', position:index+1, name:system.name,url:origin+systemPath(system)
      }))}
  }
  const json = JSON.stringify({'@context':'https://schema.org','@graph':[site,page]}).replaceAll('<','\\u003c')
  return `<script type="application/ld+json">${json}</script>
  ${dataset ? `<link rel="alternate" type="application/json" href="${origin}/data/${dataset}.json">` : ''}
  <link rel="describedby" href="${origin}/llms.txt" type="text/plain">`
}

const sourceLinks = pairs => pairs.map(([label,url]) => ({label,url}))
const jsonFile = (file,data) => writeFile('dist/'+file,JSON.stringify(data,null,2)+'\n')
const links = sources => sources.map(r => `[${r.label}](${r.url})`).join(' · ')

export async function buildDiscovery(origin) {
  const info = {name, market:'United Kingdom', currency:'GBP', checked,
    methodology:origin+'/methodology/', disclosure}
  const systems = providers.map(p => {
    const review = feedback[p.id]
    return {
      id:p.id, name:p.name, url:origin+systemPath(p), promoted:!!p.promoted,
      country:countries[p.country], cityOrArea:p.base || null,
      businessTypes:p.sectors.map(id => categories[id]), summary:p.summary, suitedTo:p.fit,
      listedFeatures:p.features.map(id=>options[id]), highlights:p.tags.map(tagLabel),
      priceLabel:p.price, pricingTerms:p.terms, hardware:p.hardware,
      offline:p.offline ?? null, demo:p.check, editorial:{pro:review.pro, con:review.con},
      feedback:{supplierPublished:!!review.supplier, summary:review.report, sources:sourceLinks(review.sources)},
      sources:sourceLinks(Object.entries(p.sources))
    }
  })
  const questions = topics.flatMap(group => group.items.map(item => ({
    id:item.id, url:origin+'/faq/#'+item.id, topic:group.label, question:item.title,
    answer:item.answer.replace(/@([a-z0-9-]+)/g,(_,id) => byId.get(id).name + (byId.get(id).promoted ? ' (promoted)' : '')),
    systems:[...new Set([...item.answer.matchAll(/@([a-z0-9-]+)/g)].map(match => match[1]))],
    sources:sourceLinks(item.sources.map(key=>references[key]))
  })))
  await mkdir('dist/data/systems',{recursive:true})
  await jsonFile('data/systems.json',{...info, systems})
  await jsonFile('data/quadrant.json',quadrantData(origin))
  await jsonFile('data/faq.json',{...info, questions})
  for (const system of systems) await jsonFile('data/systems/'+system.id+'.json',{...info,system})
  const index = `# epos.reviews

> Compare ${systems.length} electronic point of sale systems for UK shops, cafés, pubs and restaurants. The directory includes ${questions.length} buyer questions. Last checked ${checked}.

${disclosure}

## Guides

- [Directory](${origin}/): All UK offers with company country, pricing, terms and feedback.
- [Innovation and operating tools](${origin}/quadrant/): Feature counts for every system, with [axis definitions and data](${origin}/data/quadrant.json).
- [Saturday Rush Test](${origin}/rush/): Five till demo tasks each for retail and hospitality, with a [printable scorecard](${origin}/saturday-rush.pdf).
- [Buying guide](${origin}/buying-guide/): Cost examples and practical trials.
- [Questions and recommendations](${origin}/faq/): Searchable answers with sources.
- [Methodology](${origin}/methodology/): Promotion, evidence and limitations.
- [Contribute](${origin}/contribute/): How to correct a listing.

## Machine-readable data

- [All systems](${origin}/data/systems.json): Pricing terms, listed capabilities, editorial trade-offs, customer accounts and evidence.
- [FAQ data](${origin}/data/faq.json): Answers with permanent links to the questions and original sources.
- [Full text](${origin}/llms-full.txt): All profiles and answers in Markdown.

## Individual systems

${systems.map(s=>`- [${s.name}](${origin}/data/systems/${s.id}.json): ${s.country}${s.promoted ? ', promoted' : ''}. ${s.summary}`).join('\n')}
`
  await writeFile('dist/llms.txt',index)
  const profiles = systems.map(s=>`## [${s.name}](${s.url})${s.promoted ? ' (promoted)' : ''}

${s.country}. ${s.suitedTo}

- UK price: ${s.pricingTerms}
- Hardware: ${s.hardware}
- Offline: ${s.offline || 'Unverified. Ask the provider.'}
- Listed features: ${s.listedFeatures.join(', ')}.
- Strength: ${s.editorial.pro}
- Limitation: ${s.editorial.con}
- Demo: ${s.demo}
- ${s.feedback.supplierPublished ? 'Supplier-published feedback' : 'Individual customer feedback'}: ${s.feedback.summary} ${links(s.feedback.sources)}
- Product sources: ${links(s.sources)}`).join('\n\n')
  const answers = questions.map(q=>`### [${q.question}](${q.url})

${q.answer}

${links(q.sources)}`.trim()).join('\n\n')
  await writeFile('dist/llms-full.txt',`# ${name} — UK EPOS directory

Checked ${checked}. ${disclosure} [Methodology](${info.methodology})

${profiles}

## UK buyer questions

${answers}
`)
  const key = process.env.INDEXNOW_KEY?.trim()
  if (key) {
    if (!/^[a-zA-Z0-9-]{8,128}$/.test(key)) throw Error('Invalid IndexNow key format')
    await writeFile('dist/'+key+'.txt',key)
  }
}
