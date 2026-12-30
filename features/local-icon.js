const homeIcons=new Set('immich overseerr seerr home-assistant tautulli nextcloud pi-hole uptime-kuma fileflows sonarr radarr prowlarr qbittorrent paperless-ngx vaultwarden'.split(' '));

// The name may come from an imported layout. Only generated local filenames
// and fragment identifiers are valid, never arbitrary URLs or SVG markup.
export function localIcon(value) {
  const id=typeof value==='string' && /^(mark|art|site)-[a-z0-9-]{1,48}$/.test(value)?value:'art-star';
  const name=id.slice(id.indexOf('-')+1);
  const attrs='data-artwork="'+id+'" class="apps-favicon local-art" aria-hidden="true"';
  if (id.startsWith('mark-')) return '<img '+attrs+' src="./assets/'+name+'.svg" alt="">';
  if (id==='site-zimaos'||id==='site-plexpoint') return '<img '+attrs+' src="./assets/'+name+'.png" alt="">';
  const sprite=id.startsWith('site-')?(homeIcons.has(name)?'home-server':'site-icons'):'shortcut-art';
  return '<svg '+attrs+' viewBox="0 0 24 24"><use href="./assets/'+sprite+'.svg#'+name+'" width="24" height="24"/></svg>';
}

// The original editor defaulted shortcuts with no saved image to a search
// glyph. Recognise common self-hosted app names without guessing a public
// address or calling any remote favicon service.
export function namedAppIcon(name) {
  const normal=String(name).trim().toLowerCase().replace(/\s+/g,'-');
  const id=({overseer:'overseerr',dcg:'mydcg','zima-os':'zimaos'})[normal]||normal;
  return homeIcons.has(id)||['plexpoint','zimaos','mydcg','chrome-remote-desktop'].includes(id)?'site-'+id:null;
}

// A full picker can have hundreds of SVG <use> nodes. In particular,
// WebKit resolves each reference before accepting another keystroke.
// Keep every button searchable and keyboard-accessible, but only paint
// artwork in and just beyond the scrolling viewport.
export function galleryArtwork(root) {
  const entries=new WeakMap();
  const observer=typeof IntersectionObserver==='function' && new IntersectionObserver(records=>{
    for (const {target,isIntersecting} of records) {
      if (!isIntersecting || !target.isConnected) continue;
      observer.unobserve(target);
      entries.get(target)?.();
      entries.delete(target);
    }
  },{root,rootMargin:'140px 0px'});
  return {
    show(button,render) {
      if (!observer) return render();
      entries.set(button,render);
      observer.observe(button);
    },
    reset() {if (observer) observer.disconnect();}
  };
}
