const menu = document.querySelector('.menu');
const nav = document.querySelector('#nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', () => setMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

const slides = [...document.querySelectorAll('.slide')];
let current = 0;
function showStation(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => { slide.hidden = i !== current; });
  document.querySelector('#position').value = `${String(current + 1).padStart(2, '0')} / 03: ${slides[current].querySelector('.kicker').textContent.split(' / ')[1]}`;
}
document.querySelector('#prev').addEventListener('click', () => showStation(current - 1));
document.querySelector('#next').addEventListener('click', () => showStation(current + 1));
showStation(0);

const briefing = document.querySelector('#briefing');
briefing.addEventListener('submit', event => {
  event.preventDefault();
  const fields = [...new FormData(briefing)].map(([key, value]) => `${key}: ${value.trim()}`);
  const english = document.documentElement.lang === 'en';
  const title = english ? 'Project brief' : 'Projektbriefing';
  const url = URL.createObjectURL(new Blob([`Gammagroup Industries | ${title}\n\n`, fields.join('\n\n')], {type: 'text/plain;charset=utf-8'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = english ? 'Gammagroup-Project-Brief.txt' : 'Gammagroup-Projektbriefing.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
});
briefing.hidden = false;
document.documentElement.classList.add('js');
