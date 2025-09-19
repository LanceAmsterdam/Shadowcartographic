
import {loadJSON, el, formatYear, formatLang} from './app.js';

const root = document.getElementById('entryRoot');

const params = new URLSearchParams(location.search);
const id = params.get('id');

(async function(){
  const entries = await loadJSON('data/entries.json');
  const entry = entries.find(e => (e.id && e.id === id)) || null;

  if(!entry){
    root.appendChild(el('div', {class:'card'}, 'Entry not found. Go back to the Library.'));
    return;
  }

  const header = el('div', {class:'card'},
    el('div', {class:'badge'}, entry.category || 'Unfiled'),
    el('h1', {class:'display'}, entry.title || 'Untitled'),
    el('p', {class:'muted'}, [
      formatYear(entry.date), ' • ', formatLang(entry.lang||'EN'),
      entry.place ? ' • ' + entry.place : ''
    ].join(''))
  );

  const body = el('div', {class:'card'},
    el('p', {}, entry.desc || ''),
    el('p', {}, 'Original source: ', el('a', {href:entry.url || '#', target:'_blank', rel:'noopener'}, entry.url || '—'))
  );

  const media = renderMedia(entry.url);
  const mediaWrap = media ? el('div', {class:'card'}, media) : null;

  // Overlaps: show related by shared tags
  const related = entries.filter(e => e.id !== entry.id && intersects(e.tags||[], entry.tags||[])).slice(0,20);
  const relWrap = el('div', {class:'card'},
    el('h3', {}, 'Related (shared tags)'),
    related.length ? el('div', {class:'results'},
      ...related.map(e => el('div', {class:'row'},
        el('div', {class:'body'},
          el('div', {class:'title'}, el('a', {href:`entry.html?id=${encodeURIComponent(e.id)}`}, e.title || 'Untitled')),
          el('div', {class:'desc'}, (e.desc||''))
        )
      ))) : el('div', {}, 'No related entries yet.')
  );

  root.appendChild(header);
  root.appendChild(body);
  if(mediaWrap) root.appendChild(mediaWrap);
  root.appendChild(relWrap);
})();

function intersects(a, b){
  const s = new Set(a.map(x => (x||'').toLowerCase()));
  for(const v of b){ if(s.has((v||'').toLowerCase())) return true; }
  return false;
}

function renderMedia(url){
  if(!url) return null;
  try{
    const u = new URL(url);
    // YouTube
    if(u.hostname.includes('youtube.com') || u.hostname.includes('youtu.be')){
      let id = '';
      if(u.hostname.includes('youtu.be')){
        id = u.pathname.slice(1);
      }else{
        id = u.searchParams.get('v') || '';
      }
      if(id){
        const iframe = el('iframe', {
          width:'100%', height:'360', allowfullscreen:'',
          src:`https://www.youtube.com/embed/${id}`
        });
        return el('div', {}, el('h3', {}, 'Embedded Video'), iframe);
      }
    }
    // Direct image
    if(/\.(png|jpg|jpeg|webp|gif)$/i.test(u.pathname)){
      const img = el('img', {src:url, alt:'Embedded image'});
      return el('div', {}, el('h3', {}, 'Image Preview'), img);
    }
  }catch(e){}
  return null;
}
