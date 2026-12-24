const menu = document.getElementById('menu')
const toggle = document.getElementById('toggle')
const setMenu = open => { menu.classList.toggle('open', open); toggle.setAttribute('aria-expanded', open) }
toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')))
menu.addEventListener('click', () => setMenu(false))

if ('IntersectionObserver' in window) {
  const show = new IntersectionObserver(items => items.forEach(i => {
    if (i.isIntersecting) { i.target.classList.add('in'); show.unobserve(i.target) }
  }))
  document.querySelectorAll('.card, .gallery figure').forEach(el => { el.classList.add('reveal'); show.observe(el) })

  const links = [...menu.querySelectorAll('a')]
  const spy = new IntersectionObserver(items => items.forEach(i => {
    if (i.isIntersecting) links.forEach(a => a.classList.toggle('on', a.hash === '#' + i.target.id))
  }), { rootMargin: '-40% 0px -55% 0px' })
  document.querySelectorAll('main section').forEach(s => spy.observe(s))
}

const themeButton = document.getElementById('theme')
const applyTheme = mode => {
  document.documentElement.dataset.theme = mode
  themeButton.querySelector('i').className = 'fa-solid fa-' + (mode === 'light' ? 'moon' : 'sun')
}
applyTheme(document.documentElement.dataset.theme || 'dark')
themeButton.addEventListener('click', () => {
  const mode = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
  applyTheme(mode)
  try { localStorage.setItem('theme', mode) } catch (e) {}
})
