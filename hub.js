// Original catalog and interface © 2026 Monkelab. All rights reserved.
const catalog = [
  {
    slug: 'tap-for-pets',
    name: 'Tap for Pets',
    art: 'meadow',
    categories: ['Casual', 'Animals', 'Timing', 'Collection'],
    summary: 'Match the rings, hatch eggs and collect 70 pets across five colorful worlds.',
    tags: 'arcade reflex clicker dogs cats cute animal simulator pet collection tapforpets',
  },
]
const $ = (selector) => document.querySelector(selector)
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'
const read = (key) => {
  try {
    return localStorage.getItem('ml.hub.' + key)
  } catch {
    return null
  }
}
const save = (key, v) => {
  try {
    localStorage.setItem('ml.hub.' + key, v)
  } catch {}
}
const saved = new Set((read('favorites') || '').split(',').filter(Boolean))
const input = $('#query')
let favorites = false,
  category = ''
function theme(light) {
  document.documentElement.classList.toggle('light', light)
  $('.theme').innerHTML = icon(light ? 'moon' : 'sun')
  $('.theme').setAttribute('aria-label', light ? 'Dark mode' : 'Light mode')
}
theme(read('theme') === 'light')
$('.theme').onclick = () => {
  const light = !document.documentElement.classList.contains('light')
  theme(light)
  save('theme', light ? 'light' : 'dark')
}
const esc = (v) => v.replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';')
const categories = [...new Set(catalog.flatMap((g) => g.categories))]
$('#tiles').innerHTML = categories
  .map((c) => {
    const count = catalog.filter((g) => g.categories.includes(c)).length
    return (
      '<button data-filter="' +
      esc(c) +
      '" aria-pressed="false"><b>' +
      esc(c) +
      '</b><span>' +
      count +
      ' game' +
      (count === 1 ? '' : 's') +
      '</span><img src="./media/' +
      c.toLowerCase() +
      '.svg" alt=""></button>'
    )
  })
  .join('')
function draw() {
  const q = input.value.toLowerCase().trim()
  const games = catalog.filter(
    (g) =>
      (!favorites || saved.has(g.slug)) &&
      (!category || g.categories.includes(category)) &&
      q
        .split(/\s+/)
        .every((word) => [g.name, ...g.categories, g.tags].join(' ').toLowerCase().includes(word)),
  )
  const browsing = !!(favorites || category || q)
  $('.results').hidden = !browsing
  $('.results h1').textContent = [favorites ? 'Favorites' : '', category, q ? 'Search results' : '']
    .filter(Boolean)
    .join(' · ')
  $('.favorite').setAttribute('aria-pressed', favorites)
  for (const btn of document.querySelectorAll('[data-filter]'))
    btn.setAttribute('aria-pressed', category === btn.dataset.filter)
  $('#games').innerHTML =
    games
      .map((g, i) => {
        const liked = saved.has(g.slug)
        return (
          '<article style="--cover:url(./media/' +
          g.art +
          '.webp)"><div class="copy"><div class="feature">' +
          icon('star') +
          (browsing ? esc(g.categories.slice(0, 2).join(' · ')) : i ? 'More games' : 'Featured game') +
          '</div><h2>' +
          esc(g.name) +
          '</h2><p>' +
          esc(g.summary) +
          '</p><div class="actions"><a href="./games/' +
          g.slug +
          '/">' +
          icon('play') +
          'Play now</a><button class="like" data-save="' +
          g.slug +
          '" aria-pressed="' +
          liked +
          '" aria-label="Favorite ' +
          esc(g.name) +
          '" title="' +
          (liked ? 'Remove from favorites' : 'Save to favorites') +
          '">' +
          icon('heart') +
          '</button></div></div></article>'
        )
      })
      .join('') ||
    '<div class="empty">' +
      icon(favorites ? 'heart' : 'search') +
      '<h2>' +
      (favorites && !saved.size ? 'No favorites yet' : 'No games found') +
      '</h2><p>' +
      (favorites && !saved.size
        ? 'Select the heart on a game to save it here.'
        : 'Try a different game or category.') +
      '</p></div>'
}
function reset() {
  category = ''
  favorites = false
  input.value = ''
  draw()
}
$('#clear').onclick = reset
$('.favorite').onclick = () => {
  favorites = !favorites
  category = ''
  input.value = ''
  draw()
}
$('#tiles').onclick = (e) => {
  const btn = e.target.closest('[data-filter]')
  if (!btn) return
  category = category === btn.dataset.filter ? '' : btn.dataset.filter
  favorites = false
  input.value = ''
  draw()
  window.scrollTo(0, 0)
}
$('#games').onclick = (e) => {
  const btn = e.target.closest('[data-save]')
  if (!btn) return
  const slug = btn.dataset.save
  if (saved.has(slug)) saved.delete(slug)
  else saved.add(slug)
  save('favorites', [...saved].join(','))
  draw()
  const updated = document.querySelector('[data-save="' + slug + '"]')
  if (updated) updated.focus({ preventScroll: true })
  else $('.favorite').focus()
}
input.oninput = () => {
  category = ''
  favorites = false
  draw()
}
$('#credits').onclick = () => $('dialog').showModal()
document.addEventListener('keydown', (e) => {
  if ($('dialog').open || e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === '/' && e.target !== input) {
    e.preventDefault()
    input.focus()
  }
  if (e.key === 'Escape') {
    reset()
    input.blur()
  }
})
draw()
