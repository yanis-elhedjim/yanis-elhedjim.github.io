// ===== Navigation : une seule section affichée à la fois =====
const pages = document.querySelectorAll('.page');
const links = document.querySelectorAll('.dock a');

function show() {
  const id = (location.hash || '#accueil').slice(1);
  const target = document.getElementById(id) || document.getElementById('accueil');
  pages.forEach(p => p.classList.toggle('active', p === target));
  links.forEach(a => a.classList.toggle('current', a.getAttribute('href') === '#' + target.id));
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', show);
show();

// ===== Bouton FR / EN =====
const langBtn = document.getElementById('lang');
function setLang(lang) {
  document.body.classList.toggle('en-mode', lang === 'en');
  document.documentElement.lang = lang;
  langBtn.textContent = lang === 'en' ? 'FR' : 'EN';
  links.forEach(a => a.dataset.tip = a.dataset[lang]);
  try { localStorage.setItem('lang', lang); } catch (e) {}
}
let saved = 'fr';
try { saved = localStorage.getItem('lang') || 'fr'; } catch (e) {}
setLang(saved);
langBtn.addEventListener('click', () => setLang(document.body.classList.contains('en-mode') ? 'fr' : 'en'));

// ===== Effet "terminal" sur la page d'accueil =====
const words = ['ping cybersecurite.fr', 'cat projet.txt  →  alternance 2027', 'sudo apprendre --tous-les-jours'];
const typed = document.getElementById('typed');
let w = 0, c = 0, del = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!del && c < word.length) c++;
  else if (del && c > 0) c--;
  else if (!del) { del = true; return setTimeout(type, 1600); }
  else { del = false; w = (w + 1) % words.length; }
  setTimeout(type, del ? 35 : 70);
}
type();
