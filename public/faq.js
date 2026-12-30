const search = document.querySelector('#faq-search')
const topics = [...document.querySelectorAll('.topic')]
const menu = [...document.querySelectorAll('[data-topic]')]
const dropdown = document.querySelector('.topic-dropdown select')
const expand = document.querySelector('#expand-all')
const clear = document.querySelector('#clear-faq')
const normalise = value => value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()
const entries = [...document.querySelectorAll('.question')].map(el => ({
  el, topic: el.closest('.topic').id, text: normalise([
    el.querySelector('summary').textContent, ...[...el.querySelectorAll('.answer p')].map(p => p.textContent)
  ].join(' '))
}))

let category = 'all'
let visible = entries
function updateExpand() {
  expand.hidden = !visible.length
  expand.textContent = visible.every(({el}) => el.open) ? 'Collapse all' : 'Expand all'
}
function showMatches() {
  const words = normalise(search.value).split(' ')
  visible = entries.filter(({el,topic,text}) => {
    el.hidden = (category !== 'all' && category !== topic) || !words.every(word => text.includes(word))
    return !el.hidden
  })
  for (const group of topics) group.hidden = !visible.some(entry => entry.topic === group.id)
  for (const link of menu) {
    if (link.dataset.topic === category) link.setAttribute('aria-current','true')
    else link.removeAttribute('aria-current')
  }
  dropdown.value = category
  document.querySelector('#faq-count').textContent = `${visible.length} question${visible.length === 1 ? '' : 's'}`
  document.querySelector('#no-answers').hidden = !!visible.length
  clear.hidden = !search.value
  document.querySelector('kbd').hidden = !!search.value
  updateExpand()
}
function selectTopic(id) {
  category = id
  history.replaceState(null,'',location.pathname + (id === 'all' ? '' : '#' + id))
  showMatches()
  const start = document.querySelector('.faq-layout')
  if (start.getBoundingClientRect().top < 0) start.scrollIntoView()
}
function followHash() {
  const target = location.hash.slice(1)
  const entry = entries.find(({el}) => el.id === target)
  if (!entry && target && !topics.some(t => t.id === target)) {
    showMatches()
    return
  }
  category = entry ? entry.topic : (target || 'all')
  search.value = ''
  if (entry) entry.el.open = true
  showMatches()
  if (entry) {
    entry.el.scrollIntoView({block:'start'})
    entry.el.querySelector('summary').focus({preventScroll:true})
  } else if (target) document.querySelector('.faq-layout').scrollIntoView()
}
for (const link of menu) link.addEventListener('click', event => {
  if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  selectTopic(link.dataset.topic)
})
dropdown.onchange = () => selectTopic(dropdown.value)
search.oninput = () => {
  if (location.hash && location.hash.slice(1) !== category) history.replaceState(null,'',location.pathname)
  showMatches()
}
clear.onclick = () => {search.value = ''; search.oninput(); search.focus()}
document.querySelector('#reset-faq').onclick = () => {search.value = ''; selectTopic('all'); search.focus()}
search.form.onsubmit = event => {
  event.preventDefault()
  if (visible.length === 1) visible[0].el.open = true
  if (visible.length) visible[0].el.querySelector('summary').focus()
}
expand.onclick = () => {
  const open = visible.some(({el}) => !el.open)
  for (const {el} of visible) el.open = open
  updateExpand()
}
for (const {el} of entries) el.ontoggle = updateExpand
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
    !event.target.matches('input,select,textarea') && !document.querySelector('dialog[open]')) {
    event.preventDefault()
    search.focus()
  }
})
window.addEventListener('hashchange',followHash)
if (!location.hash) entries[0].el.open = true
followHash()
