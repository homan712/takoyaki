const viewer = document.querySelector('dialog')
const strip = document.querySelector('.strip')
const shots = [...strip.querySelectorAll('img')]
const full = viewer.querySelector('.shot')
const movie = viewer.querySelector('video')
let index = 0

function showShot(i) {
  index = (i + shots.length) % shots.length
  full.src = shots[index].src
  full.alt = shots[index].alt
  viewer.classList.remove('movie')
  if (!viewer.open) viewer.showModal()
}

strip.addEventListener('click', event => {
  const item = event.target.closest('button')
  if (item) showShot(shots.indexOf(item.querySelector('img')))
})
function step(direction) {
  if (viewer.open) return showShot(index + direction)
  if (strip.scrollWidth > strip.clientWidth + 1) {
    const end = strip.scrollWidth - strip.clientWidth
    const distance = strip.children[1].offsetLeft - strip.children[0].offsetLeft
    let left = strip.scrollLeft + direction * distance
    if (direction > 0 && strip.scrollLeft >= end - 2) left = 0
    if (direction < 0 && strip.scrollLeft <= 2) left = end
    strip.scrollTo({left})
  } else if (direction > 0) strip.append(strip.firstElementChild)
  else strip.prepend(strip.lastElementChild)
}
for (const button of document.querySelectorAll('.prev, .next')) {
  button.onclick = () => step(button.classList.contains('prev') ? -1 : 1)
}
document.querySelector('.poster').onclick = () => {
  viewer.classList.add('movie')
  viewer.showModal()
  movie.play().catch(() => {})
}
viewer.querySelector('.close').onclick = () => viewer.close()
viewer.onclick = e => { if (e.target === viewer) viewer.close() }
viewer.onclose = () => {
  movie.pause()
  if (movie.currentTime) movie.currentTime = 0
}
viewer.onkeydown = event => {
  if (viewer.classList.contains('movie')) return
  if (event.key === 'ArrowLeft') step(-1)
  if (event.key === 'ArrowRight') step(1)
}
