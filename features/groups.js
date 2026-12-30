export function groupName(value) {
  return typeof value==='string'?value.normalize('NFC').trim().replace(/\s+/g,' ').slice(0,50):'';
}
const groupKey=value=>groupName(value).toLowerCase();

// Groups are labels on a shortcut. Removing or renaming the last label removes
// the filter automatically, without altering the order of shortcuts on Home.
export function createGroups(apps,onFilter) {
  const row=document.getElementById('app-groups');
  const choices=document.getElementById('group-options');
  let active=null;
  let signature='';
  let labels=new Map();

  function select(key) {
    active=key;
    [...row.children].forEach(button=>button.setAttribute('aria-pressed',String((button.dataset.key??null)===key)));
  }
  function buttonFor(key,name) {
    const button=document.createElement('button');
    button.type='button';
    if (key!==null) button.dataset.key=key;
    button.title=button.textContent=name;
    button.onclick=()=>{
      select(key);
      onFilter();
      button.scrollIntoView({behavior:'instant',block:'nearest',inline:'nearest'});
    };
    row.append(button);
  }
  function refresh() {
    const next=new Map();
    for (const app of apps()) {
      const title=groupName(app.group);
      const key=groupKey(title);
      if (!next.has(key)) next.set(key,title);
    }
    const id=JSON.stringify([...next]);
    if (signature===id) return;
    signature=id;
    labels=next;
    row.replaceChildren();
    choices.replaceChildren();
    const groups=[...labels].filter(([key])=>key);
    row.hidden=groups.length===0;
    if (!groups.length) {active=null;return;}
    buttonFor(null,'All apps');
    for (const [key,title] of groups) {
      buttonFor(key,title);
      const option=document.createElement('option');
      option.value=title;
      choices.append(option);
    }
    if (labels.has('')) buttonFor('','Ungrouped');
    select(labels.has(active)?active:null);
  }
  row.onkeydown=event=>{
    const button=event.target.closest('button');
    if (!button) return;
    const target={ArrowRight:button.nextElementSibling,ArrowLeft:button.previousElementSibling,
      Home:row.firstElementChild,End:row.lastElementChild}[event.key];
    if (target) {
      event.preventDefault();
      target.focus();
    }
  };
  return {
    refresh,
    reset:()=>{select(null);row.scrollLeft=0;},
    matches:el=>active===null || groupKey(el.dataset.group)===active,
    get value(){return labels.get(active)||''},
    get filtered(){return active!==null},
  };
}
