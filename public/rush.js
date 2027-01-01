const sheets = [...document.querySelectorAll('.rush-sheet')]
const kinds = [...document.querySelectorAll('[data-kind]')]
const fallback = document.querySelector('#rush-copy')
let active, noticeTimer

async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text)
    const notice = document.querySelector('.notice')
    clearTimeout(noticeTimer)
    notice.textContent = message
    noticeTimer = setTimeout(() => { notice.textContent = '' }, 3000)
  } catch {
    const field = fallback.querySelector('textarea')
    field.value = text
    fallback.showModal()
    field.select()
  }
}

function chooseSector() {
  active = sheets.find(sheet => sheet.dataset.sector === location.hash.slice(1)) || sheets[0]
  for (const sheet of sheets) sheet.hidden = sheet !== active
  for (const button of kinds) button.setAttribute('aria-pressed',button.dataset.kind === active.dataset.sector)
}

for (const button of kinds) button.onclick = () => { location.hash = button.dataset.kind }
window.addEventListener('hashchange',chooseSector)
chooseSector()

document.querySelector('#copy-request').onclick = () => {
  const link = new URL(document.querySelector('link[rel=canonical]').href)
  link.hash = active.dataset.sector
  link.search = 'utm_source=demo_request&utm_medium=referral&utm_campaign=rush'
  const name = active.dataset.sector
  const actions = [...active.querySelectorAll('li > p:first-of-type')].map((p,i) => `${i+1}. ${p.textContent}`)
  copy(`Could you show us these five ${name} tasks live on the EPOS plan you’ve quoted? Please use a demo till and test transactions, and itemise any extra hardware or subscriptions we’d need.\n\n${actions.join('\n')}\n\nHere’s the scorecard we’ll use for each demo.\n${link}`, 'Demo request copied')
}

for (const sheet of sheets) {
  const rows = [...sheet.querySelectorAll('li')]
  const slots = [...sheet.querySelectorAll('[data-slot]')]
  const key = 'rush-v1-' + sheet.dataset.sector
  const choices = [...rows[0].querySelectorAll('button')].map(b => b.textContent)
  const marks = {}
  let saved, current = 'A'
  try { saved = JSON.parse(sessionStorage.getItem(key)) } catch {}
  for (const button of slots) {
    const slot = button.dataset.slot
    marks[slot] = rows.map((_,i) => {
      const value = saved?.[slot]?.[i]
      return choices.includes(value) ? value : ''
    })
    button.onclick = () => {
      current = slot
      render()
    }
  }
  function render() {
    for (const button of slots) {
      const slot = button.dataset.slot
      button.setAttribute('aria-pressed',slot === current)
      button.querySelector('span').textContent = `${marks[slot].filter(Boolean).length}/${rows.length} marked`
    }
    rows.forEach((row,i) => {
      for (const b of row.querySelectorAll('button')) b.setAttribute('aria-pressed',marks[current][i] === b.textContent)
    })
    const totals = choices.map(c => marks[current].filter(value => value === c).length + ' ' + c.toLowerCase())
    sheet.querySelector('[role=status]').textContent = `Supplier ${current} · ${totals.join(' · ')}`
    sheet.querySelector('[data-results]').disabled = !Object.values(marks).some(values => values.some(Boolean))
  }
  rows.forEach((row,i) => {
    for (const b of row.querySelectorAll('button')) b.onclick = () => {
      marks[current][i] = marks[current][i] === b.textContent ? '' : b.textContent
      try { sessionStorage.setItem(key,JSON.stringify(marks)) } catch {}
      render()
    }
  })
  sheet.querySelector('[data-results]').onclick = () => {
    const results = Object.entries(marks).filter(([,values]) => values.some(Boolean)).map(([slot,values]) =>
      'Supplier '+slot+'\n'+rows.map((row,i) => row.querySelector('h3').textContent+' — '+(values[i] || 'Unmarked')).join('\n'))
    copy(`The Saturday Rush Test (${sheet.dataset.sector})\n\n${results.join('\n\n')}`, 'Results copied')
  }
  render()
}
