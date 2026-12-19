// the tabs are plain links; this only keeps the current one in view when the strip scrolls
const strip = document.querySelector('.tabs');
const here = strip.querySelector('[aria-current]');
if (here) strip.scrollLeft = here.offsetLeft - strip.offsetLeft - (strip.clientWidth - here.offsetWidth) / 2;

const picks = [...document.querySelectorAll('.picker button')];
for (const b of picks) b.addEventListener('click', () => {
  for (const o of picks) {
    o.setAttribute('aria-pressed', String(o === b));
    document.getElementById('shot-' + o.dataset.shot).hidden = o !== b;
  }
  document.querySelector('.say').textContent = b.dataset.say;
});
