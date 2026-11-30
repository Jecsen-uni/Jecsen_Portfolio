const root = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const menuToggle = document.getElementById('menu-toggle');
const navigation = document.getElementById('primary-nav');
const navLinks = [...navigation.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
const backToTop = document.getElementById('back-to-top');
try {
  const saved = localStorage.getItem('jecsen-theme');
  if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
} catch { /* Storage is optional. */ }
function updateTheme() {
  const light = root.dataset.theme === 'light';
  themeToggle.setAttribute('aria-pressed', String(light));
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
  document.querySelector('meta[name="theme-color"]').content = light ? '#f7f7f4' : '#0e0e0e';
}
updateTheme();
themeToggle.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem('jecsen-theme', root.dataset.theme); } catch { /* Storage is optional. */ }
  updateTheme();
});
function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true'));
navLinks.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', event => { if (!event.target.closest('.sidebar')) setMenu(false); });
window.matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));
let scrollQueued = false;
function updatePosition() {
  const threshold = window.innerHeight * .35;
  let active = sections[0];
  sections.forEach(section => { if (section.getBoundingClientRect().top <= threshold) active = section; });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20) active = sections.at(-1);
  navLinks.forEach(link => {
    const current = link.getAttribute('href') === '#' + active.id;
    link.classList.toggle('active', current);
    if (current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  backToTop.hidden = window.scrollY < 500;
  scrollQueued = false;
}
window.addEventListener('scroll', () => {
  if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updatePosition); }
}, { passive: true });
window.addEventListener('resize', updatePosition);
updatePosition();
document.getElementById('year').textContent = new Date().getFullYear();
