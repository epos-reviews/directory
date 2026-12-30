const pick = document.querySelector('#q-pick')
const points = [...document.querySelectorAll('[data-point]')]
const details = [...document.querySelectorAll('[data-detail]')]

function inspect(id, update = true) {
  if (!points.some(point => point.dataset.point === id)) id = details[0].id
  pick.value = id
  for (const point of points) {
    if (point.dataset.point === id) point.setAttribute('aria-current','true')
    else point.removeAttribute('aria-current')
  }
  for (const detail of details) detail.hidden = detail.id !== id
  if (update) history.replaceState(null,'','#' + id)
}
for (const point of points) point.onclick = event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  inspect(point.dataset.point)
  if (matchMedia('(max-width: 1000px)').matches) {
    pick.focus({preventScroll:true})
    document.querySelector('.q-inspector').scrollIntoView({block:'start'})
  }
}
pick.onchange = () => inspect(pick.value)
window.addEventListener('hashchange',()=> {
  if (points.some(point=>point.dataset.point === location.hash.slice(1))) inspect(location.hash.slice(1),false)
})
inspect(location.hash.slice(1),false)
