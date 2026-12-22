const toggle = document.getElementById('lang');
const root = document.documentElement;
function language(lang) {
  root.lang = lang;
  document.querySelector('nav').ariaLabel = lang === 'zh' ? '主导航' : 'Main';
  toggle.ariaLabel = lang === 'zh' ? 'Switch to English' : '切换到中文';
}
try { if (localStorage.getItem('yz-lang') === 'zh') language('zh'); } catch {}
toggle.hidden = false;
toggle.addEventListener('click', () => {
  language(root.lang === 'en' ? 'zh' : 'en');
  try { localStorage.setItem('yz-lang',root.lang); } catch {}
});
const links = [...document.querySelectorAll('nav a')];
function highlight() {
  const atEnd = window.scrollY + window.innerHeight >= document.body.scrollHeight - 3;
  const target = links.find(a => a.hash === location.hash);
  const current = atEnd ? (target && document.querySelector(target.hash).getBoundingClientRect().top >= 70 ? target : links.at(-1)) : links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 145).pop();
  links.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
window.addEventListener('hashchange',highlight);
highlight();
