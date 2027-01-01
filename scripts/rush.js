import { icon } from '../public/ui.js'
import sectors from './rush-data.json' with { type: 'json' }

function sheet({id, name, tasks}) {
  return `<section class="rush-sheet" data-sector="${id}" aria-label="${name} scorecard">
    <h2>${name} <span>Demo scorecard</span></h2>
    <div class="rush-slots js" role="group" aria-label="Choose a supplier">
      ${['A','B','C'].map(letter => `<button data-slot="${letter}" aria-pressed="false">Supplier ${letter}<span></span></button>`).join('')}
    </div>
    <ol>
      ${tasks.map(({title, action, check}, i) => `<li>
        <h3 id="${id}-${i}">${title}</h3>
        <p>${action}</p>
        <p class="rush-check">${icon('tick',19)}<span>${check}</span></p>
        <div class="rush-choice js" role="group" aria-labelledby="${id}-${i}">
          ${['Shown','Extra cost','Unproven'].map(label => `<button aria-pressed="false">${label}</button>`).join('')}
        </div>
      </li>`).join('')}
    </ol>
    <div class="rush-total js">
      <p role="status"></p><button type="button" data-results>${icon('copy')} Copy results</button>
    </div>
    <p class="rush-small js">Tap a choice again to clear it. Your marks stay in this tab. Copy the results before closing it.</p>
    <details class="rush-notes sample-receipt">
      <summary>Print a ${name.toLowerCase()} challenge on a till roll ${icon('down')}</summary>
      <p>Try a test print on a demo printer. Choose the PNG that matches its printable width in dots. Print at actual size, then scan the QR code to open this test.</p>
      <div class="rush-links">
        ${[384,576].map(width => `<a download href="/receipts/test-print-${id}-${width}.png">${icon('download')}${width} dots</a>`).join('')}
      </div>
    </details>
  </section>`
}

export function rushPage() {
  return `<div class="rush"><div class="wrap rush-layout">
    <div class="rush-intro">
      <a class="back" href="/buying-guide/">${icon('left')} Buying guide</a>
      <h1>The Saturday <span>Rush Test</span></h1>
      <p>Can your next till handle a busy shift? Give three EPOS suppliers the same five jobs and see what each can do on the plan they’ve quoted.</p>
      <div class="rush-sectors js" role="group" aria-label="Business type">
        ${sectors.map(({name,id}) => `<button data-kind="${id}" aria-pressed="false">${icon(id === 'retail' ? 'retail' : 'restaurant')}${name}</button>`).join('')}
      </div>
      <div class="rush-links">
        <button class="primary js" id="copy-request">${icon('copy')} Copy demo request</button>
        <a href="/saturday-rush.pdf" aria-label="Download A4 PDF scorecards" download>${icon('download')} A4 PDF</a>
      </div>
      <details class="rush-notes">
        <summary>How to run the test ${icon('down')}</summary>
        <p>Paste the request into your booking email. Ask the rep to use a demo system with dummy stock and payments. Never interrupt live service.</p>
        <p>Pick a letter for each supplier. Mark <strong>Shown</strong> if you see the result on your quoted plan, <strong>Extra cost</strong> if it needs a paid add-on, or <strong>Unproven</strong> if you can’t verify it.</p>
        <p>Check offline card payments separately. A successful cash sale only proves the till can record cash.</p>
      </details>
      <a class="rush-directory" href="/">Find EPOS suppliers ${icon('right')}</a>
    </div>
    <div>${sectors.map(sheet).join('')}</div>
  </div></div>
  <dialog id="rush-copy" aria-labelledby="copy-title">
    <h2 id="copy-title">Copy this text</h2>
    <textarea aria-label="Text to copy" readonly rows="10"></textarea>
    <form method="dialog"><button class="primary">Done</button></form>
  </dialog>`
}
