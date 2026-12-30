import additional from './sites.json';
import entries from './icon-library.json';
import {localIcon,catalog,compactLogos,galleryArtwork} from './shared.js';

const alternatives=new Set([...catalog,...Object.values(additional).flat()].map(item=>item.name.toLowerCase()));
const groups=Object.entries(entries).map(([section,choices])=>{
  const items=Object.entries(choices).map(([id,[label]])=>({
    id:'art-'+id,label:alternatives.has(label.toLowerCase())?label+' (single colour)':label
  }));
  if(section==='Apps') {
    for (const service of catalog) {
      const file=compactLogos[service.name.toLowerCase()]||service.logo;
      if (file) items.push({id:'mark-'+file,label:service.name});
    }
    items.sort((a,b)=>a.label.localeCompare(b.label));
  }
  return {section,items};
});

// A catalogue shortcut's icon can be selected again after customisation.
for (const [section,sites] of Object.entries(additional)) {
  const items=sites.map(site=>({id:'site-'+site.id,label:site.name,alias:site.alias||''}));
  const group=groups.find(group=>group.section===section);
  if (group) group.items.push(...items);
  else groups.push({section,items});
}

export function iconLibrary(root,selected,onSelect) {
  const search=root.querySelector('input');
  const gallery=root.querySelector('.local-art-grid');
  const chosen=root.querySelector('output');
  const logos=galleryArtwork(gallery);
  const controls=[];
  function choose(id) {
    for (const btn of controls) {
      const matches=id===btn.value;
      btn.setAttribute('aria-pressed',String(matches));
      if (matches) chosen.textContent=btn.title;
    }
  }
  function render() {
    const term=search.value.trim().toLowerCase();
    const fragment=document.createDocumentFragment();
    logos.reset();
    controls.length=0;
    for (const {section,items} of groups) {
      const matches=items.filter(item=>[section,item.label,item.alias||"",item.id.slice(item.id.indexOf('-')+1)].some(name=>name.toLowerCase().includes(term)));
      if (!matches.length) continue;
      const title=document.createElement('strong');
      title.textContent=section;
      fragment.append(title);
      for (const {id,label} of matches) {
        const btn=document.createElement('button');
        btn.type='button';
        btn.title=label;
        btn.setAttribute('aria-label',label);
        btn.value=id;
        logos.show(btn,()=>{btn.innerHTML=localIcon(id);});
        btn.onclick=()=>{
          selected=id;
          choose(id);
          onSelect(id);
        };
        controls.push(btn);
        fragment.append(btn);
      }
    }
    if (!controls.length) {
      const empty=document.createElement('span');
      empty.textContent='No matching icons';
      fragment.append(empty);
    }
    gallery.replaceChildren(fragment);
    gallery.scrollTop=0;
    choose(selected||'art-star');
  }
  search.addEventListener('input',render);
  search.addEventListener('keydown',event=>{
    if(event.key==='Escape' && search.value) {
      event.stopPropagation();
      event.preventDefault();
      search.value='';render();
    }
    if (event.key==='Enter' && controls.length) {
      event.preventDefault();
      controls[0].click();
    }
    if (event.key==='ArrowDown') {
      event.preventDefault();
      controls[0]?.focus();
    }
  });
  gallery.onkeydown=event=>{
    const i=controls.indexOf(event.target);
    if (i<0) return;
    const cols=getComputedStyle(gallery).gridTemplateColumns.split(' ').length;
    const next={ArrowLeft:i-1,ArrowRight:i+1,ArrowDown:i+cols,ArrowUp:i-cols,Home:0,End:controls.length-1}[event.key];
    if (!Number.isInteger(next)) return;
    event.preventDefault();
    if (next<0) search.focus(); else controls[Math.min(controls.length-1,next)].focus();
  };
  render();
}
