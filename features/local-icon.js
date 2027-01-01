import websites from './website-icons.json';

const homeIcons=new Set('immich overseerr seerr home-assistant tautulli nextcloud pi-hole uptime-kuma fileflows sonarr radarr prowlarr qbittorrent paperless-ngx vaultwarden'.split(' '));

// The name may come from an imported layout. Only generated local filenames
// and fragment identifiers are valid, never arbitrary URLs or SVG markup.
export function localIcon(value) {
  const id=typeof value==='string' && /^(mark|art|site)-[a-z0-9-]{1,48}$/.test(value)?value:'art-star';
  const name=id.slice(id.indexOf('-')+1);
  const attrs='data-artwork="'+id+'" class="apps-favicon local-art" aria-hidden="true"';
  if (id.startsWith('mark-')) return '<img '+attrs+' src="./assets/'+name+'.svg" alt="">';
  if (id==='site-zimaos'||id==='site-plexpoint') return '<img '+attrs+' src="./assets/'+name+'.png" alt="">';
  // These marks use masks and filters that some browsers drop when
  // resolved through <use> in another document.
  if (id==='site-lovable'||id==='site-google-ai-studio') {
    return '<img '+attrs+' src="./assets/'+(id==='site-lovable'?'lovable':'google-gemini-icon')+'.svg" alt="">';
  }
  // Bitmap-only favicons share one horizontal strip of square cells. The
  // caller controls the icon size, so this scales with both zoom and tiles.
  const cell=id.startsWith('site-') ? websites.indexOf(name) : -1;
  if (cell>=0) {
    const position=100*cell/(websites.length-1);
    return '<img '+attrs+' src="./assets/website-icons.webp" style="object-fit:cover;object-position:'+position+'% center" alt="">';
  }
  const sprite=id.startsWith('site-')?(homeIcons.has(name)?'home-server':'site-icons'):'assets/shortcut-art';
  return '<svg '+attrs+' viewBox="0 0 24 24"><use href="./'+sprite+'.svg#'+name+'" width="24" height="24"/></svg>';
}

// The original editor defaulted shortcuts with no saved image to a search
// glyph. Recognise common self-hosted app names without guessing a public
// address or calling any remote favicon service.
export function namedAppIcon(name) {
  const normal=String(name).trim().toLowerCase().replace(/\s+/g,'-');
  if (normal==='plex') return 'mark-plex';
  const id=({overseer:'overseerr',dcg:'mydcg','zima-os':'zimaos'})[normal]||normal;
  return homeIcons.has(id)||['plexpoint','zimaos','mydcg','chrome-remote-desktop'].includes(id)?'site-'+id:null;
}

// Earlier backups embedded the black Plex wordmark as a JPEG. Match that
// exact asset by length and FNV-1a checksum, leaving other uploads alone.
export function legacyPlexLogo(value) {
  if (typeof value!=='string' || value.length!==11267 || !value.startsWith('data:image/jpeg;base64,')) return false;
  let hash=2166136261;
  for (let i=0;i<value.length;i++) hash=Math.imul(hash^value.charCodeAt(i),16777619);
  return (hash>>>0)===0x6417f2a3;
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
