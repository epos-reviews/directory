import {providers, byId, options, checked} from '../public/directory.js'
import {icon, logo, locationLabel, systemPath} from '../public/ui.js'

// Each family contributes at most one point, including overlapping channels.
export const axes = {
  x: {label:'Innovation', groups:[
    ['Supplier AI tools', 'ai'], ['Online orders', 'ordering', 'ecommerce'],
    ['Self-service kiosks', 'kiosks'], ['Mobile or handheld POS', 'mobile', 'handheld'],
    ['QR menus', 'qr'], ['Voice AI', 'voice'], ['MCP support', 'mcp'], ['Cross-platform POS', 'devices']
  ]},
  y: {label:'Operating tools', groups:[
    ['Inventory management', 'stock'], ['Multi-site', 'multi'], ['Staff and rota management', 'shifts'],
    ['Customer loyalty', 'loyalty'], ['Offline trading', 'offline'], ['Reservations', 'reservations'],
    ['Recipe management', 'recipes']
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
      label, maximum:groups.length, groups:groups.map(([name,...keys])=>({name,anyOf:keys.map(k=>options[k])}))
    }])),
    systems:positions.map(row=>({...row, url:origin+systemPath(byId.get(row.id))}))
  }
}

// Keep the scale linear, including empty cells between observed scores.
function ticks(axis, start) {
  const first = Math.min(start, ...positions.map(row=>row[axis]))
  return Array.from({length:axes[axis].groups.length-first+1}, (_,i)=>first+i)
}
const columns = ticks('x',1)
const levels = ticks('y',2).reverse()
function chart() {
  return levels.map(y=>`<div class="q-line">${columns.map(x=>{
    const rows = positions.filter(row=>row.x === x && row.y === y)
    const marks = rows.map(({id,name})=>`<a href="#${id}" class="q-mark" data-point="${id}"
      aria-label="${name}, ${x} innovation features, ${y} operating tools" title="${name} · ${x} innovation features · ${y} operating tools">
      ${logo(byId.get(id))}<span>${name}</span></a>`).join('')
    return `<div class="q-cell${rows.length>2?' crowded':''}" data-x="${x}" data-y="${y}">${marks}</div>`
  }).join('')}</div>`).join('')
}

function breakdown(row,axis) {
  const matches = coverage(byId.get(row.id),axis)
  return `<div class="q-score"><h3>${axes[axis].label}<span>${row[axis]} / ${axes[axis].groups.length}</span></h3>
    <ul>${axes[axis].groups.map(([label])=>{
      const included = matches.includes(label)
      return `<li class="${included?'confirmed':'unknown'}">${included?icon('tick',15):'<span aria-hidden="true">–</span>'}<span class="sr-only">${included?'Listed':'Unverified'} </span>${label}</li>`
    }).join('')}</ul></div>`
}

export function quadrantPage(compare,promoted) {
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
        <div class="q-ticks vertical" aria-hidden="true">${levels.map(i=>`<span>${i}</span>`).join('')}</div>
        <div class="q-plot">
          <div class="q-zones" aria-hidden="true"><span>Operations focus</span><span>Broad coverage</span><span>Core tools</span><span>Innovation focus</span></div>
          ${chart()}
        </div>
        <div class="q-ticks horizontal" aria-hidden="true">${columns.map(i=>`<span>${i}</span>`).join('')}</div>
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
      <p>Each system earns one point for each feature group documented in its <a href="/">directory profile</a>. The axes show the range of scores in the directory. Select a system to see what contributed to its score.</p>
      <p><strong>Innovation</strong> covers eight groups. We count supplier AI tools, online ordering, kiosks, mobile tills, QR menus, Voice AI, MCP support and cross-platform POS. Mobile and handheld tills count once. Cross-platform means till software is available for iOS, Android and Windows, sometimes in different editions.</p>
      <p>Supplier AI tools include the provider’s own features such as automated stock orders. Voice AI covers phone calls for orders or reservations, including through partners. MCP stands for Model Context Protocol. An official MCP connection may require developer setup and access permissions.</p>
      <p><strong>Operating tools</strong> covers seven groups. We count inventory, multi-site management, staff and rotas, loyalty, offline trading, reservations and recipes. Recipe management includes ingredient deductions or portion costing. Offline trading can mean recording a sale and syncing it later. Check card acceptance separately.</p>
      <p>An unverified feature earns no point. Some suppliers sell different editions for retail and hospitality. A feature may require a particular plan, integration or device. Check the edition you need before you buy.</p>
      <p>Price, review sentiment and <a href="/methodology/#promotion">promoted placement</a> do not affect positions. The scores measure feature coverage. A shop may have little use for a QR menu, so choose the features that matter to your business. <a href="/data/quadrant.json">View the data</a></p>
    </section>
  </div>`
}
