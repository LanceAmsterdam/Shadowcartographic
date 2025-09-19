
import {loadJSON, el, formatLang, formatYear, uniq} from './app.js';

const q = document.getElementById('q');
const cat = document.getElementById('cat');
const lang = document.getElementById('lang');
const reset = document.getElementById('reset');
const results = document.getElementById('results');

let entries = [];
let categories = [];

init();

async function init(){
  [entries, categories] = await Promise.all([
    loadJSON('data/entries.json'),
    loadJSON('data/categories.json')
  ]);
  hydrateFilters();
  render(entries);
}

function hydrateFilters(){
  // Categories
  cat.innerHTML = '';
  cat.appendChild(new Option('All categories',''));
  categories.forEach(c => cat.appendChild(new Option(c, c)));

  // Languages
  const langs = uniq(entries.map(e => (e.lang||'EN').toUpperCase())).sort();
  lang.innerHTML='';
  lang.appendChild(new Option('All languages',''));
  langs.forEach(l => lang.appendChild(new Option(l, l)));
}

function render(list){
  results.innerHTML = '';
  if(list.length === 0){
    results.appendChild(el('div', {class:'card'}, 'No entries yet. Add to data/entries.json or import a CSV later.'));
    return;
  }
  for(const e of list){
    const row = el('div', {class:'row'},
      el('div', {class:'meta'},
        el('div', {class:'badge'}, e.category || 'Unfiled'),
        el('div', {class:'kv'}, formatYear(e.date) + ' • ' + formatLang(e.lang||'EN'))
      ),
      el('div', {class:'body'},
        el('div', {class:'title'},
          el('a', {href:`entry.html?id=${encodeURIComponent(e.id||'')}`}, e.title || 'Untitled'), el('span', {class:'sep'}, ' '), el('a', {href:e.url||'#', target:'_blank', rel:'noopener', title:'Open source'}, '↗')
        ),
        el('div', {class:'desc'}, e.desc || '')
      )
    );
    results.appendChild(row);
  }
}

function applyFilters(){
  const term = (q.value||'').trim().toLowerCase();
  const c = cat.value;
  const l = (lang.value||'').toUpperCase();
  let list = entries;
  if(term){
    list = list.filter(e => (e.title||'').toLowerCase().includes(term) || (e.desc||'').toLowerCase().includes(term) || (e.tags||[]).join(' ').toLowerCase().includes(term));
  }
  if(c) list = list.filter(e => (e.category||'') === c);
  if(l) list = list.filter(e => (e.lang||'EN').toUpperCase() === l);
  render(list);
}

q.addEventListener('keydown', (ev)=>{ if(ev.key==='Enter') applyFilters(); });
cat.addEventListener('change', applyFilters);
lang.addEventListener('change', applyFilters);
reset.addEventListener('click', ()=>{ q.value=''; cat.value=''; lang.value=''; render(entries); });
