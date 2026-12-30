// The name may come from an imported layout. Only generated local filenames
// and fragment identifiers are valid, never arbitrary URLs or SVG markup.
export function localIcon(value) {
  const id=typeof value==='string' && /^(mark|art)-[a-z0-9-]{1,48}$/.test(value)?value:'art-star';
  const name=id.slice(id.indexOf('-')+1);
  const attrs='data-artwork="'+id+'" class="apps-favicon local-art" aria-hidden="true"';
  if (id.startsWith('mark-')) return '<img '+attrs+' src="./assets/'+name+'.svg" alt="">';
  return '<svg '+attrs+' viewBox="0 0 24 24"><use href="./assets/shortcut-art.svg#'+name+'" width="24" height="24"/></svg>';
}
