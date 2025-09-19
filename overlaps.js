
import {loadJSON, el, uniq} from './app.js';

const root = document.getElementById('overlap-root');

(async function(){
  const entries = await loadJSON('data/entries.json');
  const tagMap = new Map();
  for(const e of entries){
    for(const t of (e.tags||[])){
      if(!tagMap.has(t)) tagMap.set(t, []);
      tagMap.get(t).push(e);
    }
  }
  const pairs = Array.from(tagMap.entries()).sort((a,b)=>b[1].length - a[1].length).slice(0, 60);
  if(pairs.length===0){
    root.appendChild(el('div', {class:'card'}, 'No overlaps yet. Add tags in data/entries.json to see groups here.'));
    return;
  }
  for(const [tag, list] of pairs){
    const card = el('div', {class:'overlap-card'},
      el('h3', {}, '#' + tag),
      el('div', {class:'count'}, list.length + ' linked entries'),
      ...list.slice(0,8).map(e => el('div', {class:'row'},
        el('div', {class:'body'},
          el('div', {class:'title'},
            el('a', {href:`entry.html?id=${encodeURIComponent(e.id||'')}`}, e.title || 'Untitled')
          )
        )
      ))
    );
    root.appendChild(card);
  }
})();
