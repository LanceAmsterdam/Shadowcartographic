
export async function loadJSON(path){
  const res = await fetch(path, {cache:"no-cache"});
  if(!res.ok) throw new Error("Failed to load " + path);
  return await res.json();
}

export function el(tag, attrs={}, ...children){
  const n = document.createElement(tag);
  for(const [k,v] of Object.entries(attrs||{})){
    if(k === "class") n.className = v;
    else if(k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
    else if(k === "html") n.innerHTML = v;
    else n.setAttribute(k, v);
  }
  for(const c of children){
    if(c == null) continue;
    if(typeof c === "string") n.appendChild(document.createTextNode(c));
    else n.appendChild(c);
  }
  return n;
}

export function formatLang(s){ return s ? s.toUpperCase() : "—"; }
export function formatYear(d){
  if(!d) return "—";
  const y = String(d).match(/\d{4}/);
  return y ? y[0] : "—";
}

export function openNew(url){
  window.open(url, "_blank", "noopener,noreferrer");
}

export function uniq(arr){ return Array.from(new Set(arr)); }
