import {providers, byId, options, checked} from '../public/directory.js'
import {icon, logo, locationLabel, systemPath} from '../public/ui.js'

// Each family contributes at most one point, including overlapping channels.
export const axes = {
  x: {label:'Innovation', groups:[
    ['Supplier AI tools', 'ai'], ['Online orders', 'ordering', 'ecommerce'],
    ['Self-service kiosks', 'kiosks'], ['Mobile or handheld POS', 'mobile', 'handheld'],
    ['QR menus', 'qr']
  ]},
  y: {label:'Operating tools', groups:[
    ['Stock control', 'stock'], ['Multi-site', 'multi'], ['Staff shifts', 'shifts'],
    ['Customer loyalty', 'loyalty'], ['Offline trading', 'offline']
  ]}
}

export function coverage(p, axis) {
  return axes[axis].groups.filter(([, ...keys]) => keys.some(key=>p.features.includes(key)))
    .map(([label])=>label)
}
const positions = providers.map(p => ({
  id:p.id, name:p.name, promoted:!!p.promoted,
  x:coverage(p,'x').length, y:coverage(p,'y').length
})).sort((a,b)=>a.name.localeCompare(b.name,'en-GB'))

export function quadrantData(origin) {
  return {
    checked, url:origin+'/quadrant/',
    method:'Each group counts once if at least one of its features is documented. Unverified features score zero. This measures coverage only. Promotion has no effect.',
    axes:Object.fromEntries(Object.entries(axes).map(([axis,{label,groups}])=>[axis,{
      label, groups:groups.map(([name,...keys])=>({name,anyOf:keys.map(k=>options[k])}))
    }])),
    systems:positions.map(row=>({...row, url:origin+systemPath(byId.get(row.id))}))
  }
}

function chart() {
  const cells = new Map()
  for (const row of positions) {
    const key = [row.x,row.y].join(',')
    if (!cells.has(key)) cells.set(key,[])
    cells.get(key).push(row)
  }
  return [...cells.values()].map(rows=>{
    const [{x,y}] = rows
    const marks = rows.map(({id,name})=>`<a href="#${id}" class="q-mark" data-point="${id}"
      aria-label="${name}, ${x} innovation features, ${y} operating tools" title="${name} · ${x} innovation features · ${y} operating tools">
      ${logo(byId.get(id))}<span>${name}</span></a>`).join('')
    return `<div class="q-cell${rows.length>2?' crowded':''}" data-x="${x}" data-y="${y}">${marks}</div>`
  }).join('')
}

function breakdown(row,axis) {
  const matches = coverage(byId.get(row.id),axis)
  return `<div class="q-score"><h3>${axes[axis].label}<span>${row[axis]} / 5</span></h3>
    <ul>${axes[axis].groups.map(([label])=>{
      const included = matches.includes(label)
      return `<li class="${included?'confirmed':'unknown'}">${included?icon('tick',15):'<span aria-hidden="true">–</span>'}<span class="sr-only">${included?'Listed':'Unverified'} </span>${label}</li>`
    }).join('')}</ul></div>`
}

export function quadrantPage(compare,promoted) {
  const ticks = [0,1,2,3,4,5]
  const systems = positions.map(row=>{
    const p = byId.get(row.id)
    return `<section class="q-detail" data-detail="${row.id}" id="${row.id}">
      <div class="identity">${logo(p)}<div><h2>${p.name}</h2>${locationLabel(p)}</div>${promoted(p)}</div>
      ${breakdown(row,'x')}${breakdown(row,'y')}
      <p class="q-missing">A dash means we couldn’t confirm this feature. Some tools cost extra.</p>
      <div class="q-actions">${compare(p)}<a href="${systemPath(p)}">View profile ${icon('right',16)}</a></div>
    </section>`
  }).join('')
  return `<div class="wrap quadrant">
    <header class="q-heading">
      <div><h1>EPOS <span>quadrant</span></h1>
      <p>Compare ${positions.length} UK EPOS systems by digital features and day-to-day operating tools.</p></div>
      <a href="#scoring">How it works ${icon('down',16)}</a>
    </header>
    <div class="q-layout">
      <figure class="q-figure" id="chart" aria-label="EPOS feature coverage">
        <div class="q-y">Operating tools ${icon('right',17)}</div>
        <div class="q-ticks vertical" aria-hidden="true">${ticks.slice().reverse().map(i=>`<span>${i}</span>`).join('')}</div>
        <div class="q-plot">
          <div class="q-zones" aria-hidden="true"><span>Operations focus</span><span>Broad coverage</span><span>Core tools</span><span>Innovation focus</span></div>
          ${chart()}
        </div>
        <div class="q-ticks horizontal" aria-hidden="true">${ticks.map(i=>`<span>${i}</span>`).join('')}</div>
        <div class="q-x">Innovation ${icon('right',17)}</div>
        <figcaption>Select a system to see what counted. Grouped systems share the same totals.</figcaption>
      </figure>
      <aside class="q-inspector" aria-label="System details">
        <label class="q-choice js">Explore a system
          <select id="q-pick">${positions.map(p=>`<option value="${p.id}">${p.name}</option>`).join('')}</select>
        </label>
        <div aria-live="polite">${systems}</div>
        <a class="q-return" href="#chart">${icon('left',16)} Back to chart</a>
      </aside>
    </div>
    <section id="scoring">
      <h2>How to read the quadrant</h2>
      <p>Each axis has five feature groups. A system earns one point per group documented in its <a href="/">directory profile</a>. The dividing lines separate scores of 0–2 from 3–5.</p>
      <p>The <strong>Innovation</strong> score covers supplier AI tools, online orders, self-service kiosks, mobile or handheld tills, and QR menus. Mobile and handheld devices count once. AI tools can include a supplier’s own add-ons, such as automated stock orders. We exclude AI that only an external partner provides.</p>
      <p>The <strong>Operating tools</strong> score covers stock control, multi-site management, shift scheduling, customer loyalty and offline trading. Offline trading can mean cash sales only.</p>
      <p>An unverified feature earns no point. Some suppliers sell different editions for retail and hospitality. A feature may require a particular plan, integration or device. Check the edition you need before you buy.</p>
      <p>Price, review sentiment and <a href="/methodology/#promotion">promoted placement</a> do not affect positions. The scores measure feature coverage. A shop may have little use for a QR menu, so choose the features that matter to your business. <a href="/data/quadrant.json">View the data</a></p>
    </section>
  </div>`
}
