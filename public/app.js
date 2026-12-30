import { providers, byId, categories, countries, options, quickFeatures, findSystems, limit, parseSelection } from './directory.js'
import { icon, logo, locationLabel, systemPath, visit, offlineInfo } from './ui.js'

import { feedback } from './feedback.js'

const $ = selector => document.querySelector(selector)
const all = selector => [...document.querySelectorAll(selector)]
const params = new URLSearchParams(location.search)
function updateURL() {
  const search = params.toString()
  history.replaceState(null, '', location.pathname + (search ? '?' + search : '') + location.hash)
}

let timer
function announce(text) {
  clearTimeout(timer)
  $('.notice').textContent = text
  timer = setTimeout(() => { $('.notice').textContent = '' }, 3500)
}

const menu = $('.menu')
function toggleMenu(show) {
  menu.setAttribute('aria-expanded', show)
  $('#navigation').classList.toggle('open', show)
  menu.innerHTML = icon(show ? 'close' : 'menu',23)
}
menu.onclick = () => toggleMenu(menu.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', event => {
  if (menu.getAttribute('aria-expanded') === 'true' && !event.composedPath().includes($('.mast'))) toggleMenu(false)
  if (event.target.closest('[data-close]')) event.target.closest('dialog').close()
  if (event.target.matches('dialog')) {
    const box = event.target.getBoundingClientRect()
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) event.target.close()
  }
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleMenu(false)
    menu.focus()
  }
})

function setupDirectory() {
  const search = $('#search')
  const form = $('#filters form')
  const sort = $('#sort')
  const country = $('#country')
  country.value = Object.hasOwn(countries, params.get('country')) ? params.get('country') : ''
  const systems = $('#systems')
  const cards = new Map(all('[data-system]').map(el => [el.dataset.system,el]))
  const strip = $('.feature-strip')
  const clearFeatures = $('#clear-features')
  const shortcuts = new Map(all('.quick [data-feature]').map(el => [el.dataset.feature, el]))
  for (const tag of all('[data-tag]')) {
    const button = document.createElement('button')
    button.type = 'button'
    button.dataset.feature = tag.dataset.tag
    button.textContent = tag.textContent
    button.title = 'Filter by ' + options[tag.dataset.tag]
    tag.replaceChildren(button)
  }
  const tagButtons = all('[data-feature]')
  const choice = (name, values) => values.includes(params.get(name)) ? params.get(name) : values[0]
  let category = choice('type', Object.keys(categories))
  let view = choice('view', ['grid','list'])
  let filters = Object.keys(options).filter(f => params.getAll('feature').includes(f))
  search.value = (params.get('q') || '').slice(0,120)
  sort.value = choice('sort', ['featured','name','priced'])

  function render() {
    const results = findSystems({query: search.value, category, country: country.value, filters, sort: sort.value})
    for (const card of cards.values()) card.hidden = true
    for (const p of results) {
      const el = cards.get(p.id)
      el.hidden = false
      systems.append(el)
    }
    systems.classList.toggle('list', view === 'list')
    for (const el of all('[data-category]')) el.setAttribute('aria-pressed', category === el.dataset.category)
    for (const el of all('[data-view]')) el.setAttribute('aria-pressed', view === el.dataset.view)
    $('.sort').dataset.sort = sort.value
    $('#result-count').textContent = `${results.length} system${results.length === 1 ? '' : 's'}`
    $('#empty').hidden = results.length > 0
    $('#clear-search').hidden = !search.value
    $('kbd').hidden = !!search.value
    $('#filter-count').hidden = !filters.length
    $('#filter-count').textContent = filters.length
    clearFeatures.hidden = !filters.length
    for (const el of tagButtons) {
      const key = el.dataset.feature
      const selected = filters.includes(key)
      el.setAttribute('aria-pressed', selected)
      if (el.parentElement === strip) el.hidden = !selected && !quickFeatures.includes(key)
    }
    params.delete('feature')
    for (const key of filters) params.append('feature', key)
    for (const [key, val] of Object.entries({
      country: country.value, q:search.value.trim(), type: category !== 'all' && category, view:view !== 'grid' && view,
      sort:sort.value !== 'featured' && sort.value
    })) {
      if (val) params.set(key, val)
      else params.delete(key)
    }
    updateURL()
  }
  search.oninput = render
  sort.onchange = render
  country.onchange = render
  $('.search').onsubmit = event => {
    event.preventDefault()
    search.blur()
    $('.toolbar').scrollIntoView({block:'start'})
  }
  $('#clear-search').onclick = () => {search.value = ''; render(); search.focus()}
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.matches('input,select,textarea') && !$('dialog[open]')) {
      event.preventDefault()
      search.focus()
    }
  })
  for (const el of all('[data-category]')) el.onclick = () => {
    category = el.dataset.category
    el.scrollIntoView({block:'nearest',inline:'nearest'})
    render()
  }
  for (const el of all('[data-view]')) el.onclick = () => {view = el.dataset.view; render()}
  $('#filter').onclick = () => {
    for (const input of form.querySelectorAll('input')) input.checked = filters.includes(input.value)
    $('#filters').showModal()
  }
  form.onsubmit = event => {
    event.preventDefault()
    filters = new FormData(form).getAll('feature')
    $('#filters').close()
    render()
  }
  $('#results').addEventListener('click', event => {
    const el = event.target.closest('[data-feature]')
    if (!el) return
    const key = el.dataset.feature
    filters = filters.includes(key) ? filters.filter(f => f !== key) : [...filters, key]
    render()
    const shortcut = shortcuts.get(key)
    const target = shortcut.hidden ? shortcuts.get(quickFeatures[0]) : shortcut
    target.focus({preventScroll:true})
    target.scrollIntoView({block:'nearest', inline:'nearest'})
    if (el !== shortcut) $('#results').scrollIntoView({block:'start'})
  })
  clearFeatures.onclick = () => {
    filters = []
    render()
    strip.scrollLeft = 0
    shortcuts.get(quickFeatures[0]).focus()
  }
  $('[data-reset]').onclick = () => {search.value = ''; country.value = ''; filters = []; category = 'all'; render(); search.focus()}
  render()
}
if ($('#systems')) setupDirectory()

const dialog = $('#comparison')
const key = 'epos-shortlist'
function saved() {
  try { return sessionStorage.getItem(key) } catch { return '' }
}
const shared = parseSelection(params.get('compare'))
let selected = shared.length ? shared : parseSelection(saved())
const shareURL = () => location.origin + '/?compare=' + selected.join(',')

function syncSelection() {
  for (const el of all('input[data-id]')) el.checked = selected.includes(el.dataset.id)
  for (const count of all('.count')) count.textContent = selected.length
  $('.tray').hidden = !selected.length
  document.body.classList.toggle('has-selection', selected.length > 0)
  $('#selected').innerHTML = selected.map(id => {
    const p = byId.get(id)
    return `<button data-drop="${id}" aria-label="Remove ${p.name}">${logo(p)}<span>${p.name}</span>${icon('close',15)}</button>`
  }).join('')
  try {sessionStorage.setItem(key,selected.join(','))} catch { /* In-memory selection still works. */ }
  if (dialog.open) renderComparison()
}

function renderComparison() {
  const items = selected.map(id => byId.get(id))
  if (params.has('compare')) {
    if (selected.length) params.set('compare',selected.join(','))
    else params.delete('compare')
    updateURL()
  }
  const rows = [
    ['Company country', p => locationLabel(p)],
    ['Best suited to', p => p.fit],
    ['Pricing', p => `<b>${p.price}</b><br>${p.terms}`],
    ['Pros', p => feedback[p.id].pro],
    ['Cons', p => feedback[p.id].con],
    ['Customer feedback', p => `${feedback[p.id].supplier ? '<b>Supplier-published</b><br>' : ''}${feedback[p.id].report} <a href="${systemPath(p)}#feedback">Read sources</a>`],
    ['Hardware', p => p.hardware],
    ['Offline trading', offlineInfo],
    ...Object.entries(options).filter(([k]) => !['publicPrice','offline'].includes(k) && items.some(p=>p.features.includes(k))).map(([k,label]) =>
      [label, p => p.features.includes(k) ? `<span class="yes">${icon('tick',16)}Listed</span>` : 'Check with provider']),
    ['Demo question', p => p.check],
    ['Provider', visit]
  ]
  const table = `<div class="table-wrap" tabindex="0" role="region" aria-label="Comparison table">
    <table class="${items.length === 2 ? 'pair' : 'trio'}"><thead><tr><th scope="col">System</th>${items.map(p => `<th scope="col"><div class="col-title">
      <a href="${systemPath(p)}">${logo(p)}${p.name}</a>
      <button class="x" aria-label="Remove ${p.name}" data-drop="${p.id}">${icon('close')}</button></div></th>`).join('')}</tr></thead>
    <tbody>${rows.map(([title, cell]) => `<tr><th scope="row">${title}</th>${items.map(p => `<td>${cell(p)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
  const add = `<label class="picker"><select aria-label="Add a system">
    <option value="">Add a system…</option>
    ${providers.filter(p => !selected.includes(p.id)).map(p => `<option value="${p.id}">${p.name}${p.promoted ? ' · Promoted' : ''}</option>`).join('')}
    </select>${icon('down',16)}</label>`
  $('#compare-body').innerHTML = `<div class="comparison-tools">
    ${items.length < limit ? add : ''}
    ${items.length ? `<button id="copy">${icon('link',16)} Copy link</button><button id="clear">Clear all</button>` : ''}
    </div>
    <p class="explain">${items.length < 2 ? 'Choose two or three systems to see their pricing and features side by side.' :
    'Listed features may cost extra. Confirm anything unlisted with the provider. Offline trading may exclude card payments.'}</p>
    ${items.length >= 2 ? table : `<div class="picks">${items.map(p => `<div>${logo(p)}${p.name}<button class="x" data-drop="${p.id}" aria-label="Remove ${p.name}">${icon('close')}</button></div>`).join('')}
      <button data-close class="primary">${location.pathname === '/' ? 'Browse directory' : 'Continue reading'}</button></div>`}`
  if ($('.picker select')) $('.picker select').onchange = event => {
    if (!byId.has(event.target.value)) return
    selected.push(event.target.value)
    syncSelection()
    ;($('.picker select') || $('#copy')).focus()
  }
  if ($('#clear')) $('#clear').onclick = () => { selected = []; syncSelection(); $('.picker select').focus() }
  if ($('#copy')) $('#copy').onclick = async event => {
    const el = event.currentTarget
    try {
      await navigator.clipboard.writeText(shareURL())
      el.textContent = 'Link copied'
      setTimeout(() => {el.innerHTML = icon('link',16) + ' Copy link'}, 2000)
    } catch {
      const field = document.createElement('input')
      field.setAttribute('aria-label','Comparison link')
      field.readOnly = true
      field.value = shareURL()
      el.replaceWith(field)
      field.select()
    }
  }
}

function openComparison() {
  toggleMenu(false)
  renderComparison()
  dialog.showModal()
  $('.notice').textContent = ''
}

for (const button of all('[data-open-compare]')) button.onclick = openComparison
for (const el of all('input[data-id]')) el.onchange = () => {
  if (el.checked && selected.length === limit) {
    el.checked = false
    announce('Compare up to three systems. Remove one to add another.')
    return
  }
  selected = el.checked ? [...selected, el.dataset.id] : selected.filter(id => id !== el.dataset.id)
  syncSelection()
}
document.addEventListener('click', event => {
  const remove = event.target.closest('[data-drop]')
  if (!remove) return
  selected = selected.filter(id => id !== remove.dataset.drop)
  syncSelection()
  if (dialog.open) $('.picker select').focus()
  else ($('[data-drop]') || $('[data-open-compare]')).focus({preventScroll:true})
})
dialog.onclose = () => { params.delete('compare'); updateURL() }
syncSelection()
if (shared.length) openComparison()
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    selected = parseSelection(saved())
    syncSelection()
  }
})
document.documentElement.classList.add('ready')
