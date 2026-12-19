// the tabs are plain links; this only keeps the current one in view when the strip scrolls
const strip = document.querySelector('.tabs');
const here = strip.querySelector('[aria-current]');
if (here) strip.scrollLeft = here.offsetLeft - strip.offsetLeft - (strip.clientWidth - here.offsetWidth) / 2;

const now = new Date();
document.querySelector('.day').innerHTML = `<i>${now.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</i>${now.getDate()}`;

const menu = document.querySelector('.menu');
const nav = document.querySelector('.wpnav');
const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); };
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menu.focus(); } });
document.addEventListener('click', e => { if (!e.target.closest('.appbar')) setMenu(false); });

const picks = [...document.querySelectorAll('.picker button')];
for (const b of picks) b.addEventListener('click', () => {
  for (const o of picks) {
    o.setAttribute('aria-pressed', String(o === b));
    document.getElementById('shot-' + o.dataset.shot).hidden = o !== b;
  }
  document.querySelector('.say').textContent = b.dataset.say;
});
