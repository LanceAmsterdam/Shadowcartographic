
import {loadJSON, el} from './app.js';

const box = document.getElementById('searchBox');
const out = document.getElementById('searchResults');
let entries = [];

(async function(){
  entries = await loadJSON('data/entries.json');
  out.appendChild(el('div', {class:'card'}, 'Start typing to search across titles, descriptions, tags, places, and years.'));
})();

box.addEventListener('input', () => {
  const q = box.value.trim().toLowerCase();
  out.innerHTML = '';
  if(!q){
    out.appendChild(el('div', {class:'card'}, 'Start typing to search across titles, descriptions, tags, places, and years.'));
    return;
  }
  const list = entries.filter(e => {
    const hay = [
      e.title||'',
      e.desc||'',
      (e.tags||[]).join(' '),
      e.place||'',
      String(e.date||'')
    ].join(' ').toLowerCase();
    return hay.includes(q);
  }).slice(0,200);
  if(list.length===0){
    out.appendChild(el('div', {class:'card'}, 'No results. Try another term.'));
    return;
  }
  for(const e of list){
    out.appendChild(el('div', {class:'row'},
      el('div', {class:'body'},
        el('div', {class:'title'},
          el('a', {href:e.url||'#', target:'_blank'}, e.title || 'Untitled')
        ),
        el('div', {class:'desc'}, (e.desc||'') + (e.place? ' — ' + e.place : ''))
      )
    ));
  }
});
