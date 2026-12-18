// Ukážka: formulár pridáva položky do zoznamu a pamätá si ich v prehliadači (localStorage).
// Na jeden deň netreba databázu. Prepíšte podľa svojho MVP.

const KLUC = 'hackathon-polozky';
const formular = document.getElementById('formular');
const vstup = document.getElementById('vstup');
const zoznam = document.getElementById('zoznam');

function nacitaj() {
  try { return JSON.parse(localStorage.getItem(KLUC)) || []; }
  catch { return []; }
}

function uloz(polozky) {
  try { localStorage.setItem(KLUC, JSON.stringify(polozky)); } catch { /* súkromný režim */ }
}

function vykresli() {
  zoznam.innerHTML = '';
  for (const text of nacitaj()) {
    const li = document.createElement('li');
    li.textContent = text; // textContent, nie innerHTML: vstup od používateľa nie je HTML
    zoznam.appendChild(li);
  }
}

formular.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = vstup.value.trim();
  if (!text) return;
  uloz([...nacitaj(), text]);
  vstup.value = '';
  vykresli();
});

vykresli();
