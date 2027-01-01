// Highlight the menu section you are reading
const tabs = [...document.querySelectorAll('.tabs a')];
const groups = tabs.map(tab => document.querySelector(tab.getAttribute('href')));
const bar = document.querySelector('.tabs');
let current = -1;

function markCurrent() {
  let now = 0;
  groups.forEach((group, i) => { if (group.getBoundingClientRect().top < 160) now = i; });
  if (now === current) return;
  current = now;
  tabs.forEach((tab, i) => tab.classList.toggle('on', i === now));
  bar.scrollLeft = tabs[now].offsetLeft - 20;
}
addEventListener('scroll', markCurrent, { passive: true });
markCurrent();

// Open gallery photos full screen
const viewer = document.getElementById('viewer');
const big = viewer.querySelector('img');
document.querySelectorAll('.photos a').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    big.src = link.href;
    big.alt = link.querySelector('img').alt;
    viewer.showModal();
  });
});
viewer.addEventListener('click', event => { if (event.target !== big) viewer.close(); });
