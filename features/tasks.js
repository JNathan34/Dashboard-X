import { notify } from './dialogs.js';
import { dateString } from './events.js';

const dayPattern=/^\d{4}-\d{2}-\d{2}$/;
const shiftDay=(day,offset)=>new Date(day.getFullYear(),day.getMonth(),day.getDate()+offset);
const localDate=value=>new Date(value+'T12:00:00');
const validDay=value=>dayPattern.test(value) && dateString(localDate(value))===value;
const idFor=(item,index)=>String(item?.id || 'task-'+index);

function editTask(item,create,onSubmit) {
  const dialog=document.createElement('dialog');
  dialog.className='dashboard-dialog edit-task';
  dialog.setAttribute('aria-label',create?'New task':'Edit task');
  dialog.innerHTML=`<form>
    <div class="dialog-heading"><h2>${create?'New task':'Edit task'}</h2>
      <button type="button" data-dismiss aria-label="Close"><i class="uil uil-times"></i></button>
    </div>
    <label>Task<input class="settings-input" name="task" placeholder="What needs doing?" required autofocus></label>
    <label>Due date <small>Optional</small><input class="settings-input" type="date" name="due" min="1000-01-01" max="9999-12-30"></label>
    <div class="task-presets"><button type="button">Today</button><button type="button">Tomorrow</button><button type="button">No date</button></div>
    <small>Dated tasks appear in your dashboard calendar. They stay separate from Google Calendar.</small>
    <div class="dialog-actions">
      <button type="button" data-dismiss>Cancel</button>
      <button class="primary">${create?'Add task':'Save'}</button>
    </div>
  </form>`;
  const form=dialog.querySelector('form');
  const {task,due}=form.elements;
  task.value=item.text || '';
  due.value=item.due || '';
  task.oninput=()=>task.setCustomValidity('');
  const [today,tomorrow,none]=form.querySelectorAll('.task-presets button');
  today.onclick=()=>{due.value=dateString(new Date())};
  tomorrow.onclick=()=>{due.value=dateString(shiftDay(new Date(),1))};
  none.onclick=()=>{due.value=''};
  form.onsubmit=e=>{
    e.preventDefault();
    if (!task.value.trim()) task.setCustomValidity('Enter a task.');
    if (!form.reportValidity()) return;
    dialog.close();
    onSubmit({text:task.value.trim(),due:due.value});
  };
  dialog.onclose=()=>dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  if (create && task.value) due.focus();
  else task.select();
}

// Use one source of truth. A due date is never copied to the event store.
export function datedTasks(layout,prefs) {
  const tasks=[];
  for (const id of Object.keys(layout)) {
    if (!/^widget-todo(?:-|$)/.test(id) || !Array.isArray(prefs[id]?.items)) continue;
    prefs[id].items.forEach((item,index)=>{
      if (!validDay(item?.due)) return;
      tasks.push({taskWidget:id,taskId:idFor(item,index),summary:String(item.text || 'Untitled task'),
        listTitle:String(prefs[id].title||'To-do'),done:item.done===true,
        start:{date:item.due},end:{date:dateString(shiftDay(localDate(item.due),1))}});
    });
  }
  return tasks;
}

const taskActions=new WeakMap();
export function bindCalendarTasks(editor) {
  document.addEventListener('click',event=>{
    const control=event.target.closest('[data-task-widget][data-task-id]');
    if (!control || editor.isEditMode) return;
    const {taskId,taskWidget}=control.dataset;
    const actions=taskActions.get(editor.getWidgetById(taskWidget));
    if (control.matches('[data-edit-task]')) actions?.edit(taskId);
    if (control.matches('input[type=checkbox]')) actions?.check(taskId,control.checked);
  });
}

const dueLabel=(date,now)=>{
  if (date===dateString(now)) return 'Today';
  if (date===dateString(shiftDay(now,1))) return 'Tomorrow';
  const day=localDate(date);
  return day.toLocaleDateString('en-GB',{day:'numeric',month:'short',...(day.getFullYear()!==now.getFullYear()?{year:'numeric'}:{})});
};

export const taskTools=`
  <div class="task-filter-row">
    <input type="search" autocomplete="off" aria-label="Find a task" placeholder="Find a task">
    <select aria-label="Show tasks">
      <option value="all">All tasks</option>
      <option value="open">Open</option>
      <option value="today">Today</option>
      <option value="late">Overdue</option>
      <option value="done">Completed</option>
    </select>
    <select aria-label="Sort tasks"><option value="added">As added</option><option value="date">Due first</option><option value="az">A–Z</option></select>
  </div>
  <div class="task-status" role="status"></div>`;

export function renderTasks(widget,settings) {
  const list=widget.querySelector('.one-button-todo-list');
  const expanded=widget.classList.contains('fullscreen');
  const query=expanded ? widget.querySelector('.task-filter-row input').value.trim().toLocaleLowerCase() : '';
  const [state,sort]=widget.querySelectorAll('.task-filter-row select');
  const filter=expanded ? state.value : settings.showCompleted===false?'open':'all';
  const items=Array.isArray(settings.items)?settings.items:[];
  const now=new Date();
  const today=dateString(now);
  const open=items.filter(item=>!item.done).length;
  const title=widget.querySelector('.one-button-todo-title');
  if (items.length) title.dataset.count=String(open);
  else delete title.dataset.count;
  const visible=items.map((item,i)=>({...item,id:idFor(item,i)})).filter(item=>{
    if (query && !String(item.text).toLocaleLowerCase().includes(query)) return false;
    if (filter==='done') return item.done;
    if (filter==='all') return true;
    if (item.done) return false;
    return filter==='today' ? item.due===today : filter==='late' ? item.due && item.due<today : true;
  });
  if (expanded && sort.value==='date') visible.sort((a,b)=>String(a.due||'Z').localeCompare(String(b.due||'Z')));
  if (expanded && sort.value==='az') visible.sort((a,b)=>String(a.text).localeCompare(b.text,undefined,{sensitivity:'base'}));
  const status=widget.querySelector('.task-status');
  status.textContent=open+' open · '+(items.length-open)+' completed'+(visible.length!==items.length?' · '+visible.length+' shown':'');
  const oldScroll=list.scrollTop;
  const active=document.activeElement;
  const selectedId=active?.closest('.one-button-todo-item')?.dataset.itemId;
  const refocus=selectedId && list.contains(active) ? active.className : null;
  const frag=document.createDocumentFragment();
  for (const item of visible) {
    const row=document.createElement('div');
    row.className='one-button-todo-item'+(item.done?' is-done':'');
    row.dataset.itemId=item.id;
    row.setAttribute('role','listitem');
    row.innerHTML=`<label class="one-button-todo-label">
        <input class="one-button-todo-checkbox" type="checkbox">
        <span class="task-copy"><span class="one-button-todo-text"></span></span>
      </label>
      <div class="one-button-todo-item-actions">
        <button type="button" class="one-button-todo-edit-btn" title="Edit task"><i class="uil uil-pen"></i></button>
        <button type="button" class="one-button-todo-delete-btn" title="Remove task"><i class="uil uil-times"></i></button>
      </div>`;
    const checkbox=row.querySelector('input');
    const [edit,remove]=row.querySelectorAll('button');
    const text=String(item.text||'').trim()||'Untitled task';
    const copy=row.querySelector('.one-button-todo-text');
    copy.textContent=text;
    copy.title=text;
    checkbox.checked=!!item.done;
    checkbox.dataset.itemId=edit.dataset.todoEditId=remove.dataset.todoDeleteId=item.id;
    edit.setAttribute('aria-label','Edit '+text);
    remove.setAttribute('aria-label','Remove '+text);
    if (validDay(item.due)) {
      const due=document.createElement('time');
      due.dateTime=item.due;
      due.textContent=dueLabel(item.due,now);
      due.className=!item.done && item.due<today?'due-late':'';
      due.title=localDate(item.due).toLocaleDateString('en-GB',{dateStyle:'long'});
      row.querySelector('.task-copy').append(due);
    }
    frag.append(row);
  }
  if (!visible.length) {
    const empty=document.createElement('div');
    empty.setAttribute('role','listitem');
    empty.className='one-button-todo-empty';
    empty.textContent=!items.length?'No tasks yet.':!open&&filter==='open'&&!query?'All tasks completed.':'No matching tasks.';
    frag.append(empty);
  }
  list.replaceChildren(frag);
  list.scrollTop=oldScroll;
  if (refocus) {
    const next=[...list.children].find(row=>row.dataset.itemId===selectedId);
    (next?.getElementsByClassName(refocus)[0] || list.querySelector('input') || widget.querySelector('.one-button-todo-input')).focus({preventScroll:true});
  }
}


export function bindTasks(widget,editor) {
  if (taskActions.has(widget)) return;
  const id=widget.dataset.id;
  const list=widget.querySelector('.one-button-todo-list');
  const form=widget.querySelector('.one-button-todo-form');
  const input=form.querySelector('input');
  const search=widget.querySelector('.task-filter-row input');
  const [filter,order]=widget.querySelectorAll('.task-filter-row select');
  const settings=()=>editor.getWidgetSettings(id,'todo');
  const items=()=>Array.isArray(settings().items)?settings().items.map((item,i)=>({...item,id:idFor(item,i)})):[];
  const update=next=>{
    editor.setWidgetSettings(id,{items:next},'todo');
  };
  const add=values=>{
    const task={id:'todo-'+Date.now().toString(16)+'-'+Math.random().toString(16).slice(2,8),done:false,createdAt:Date.now(),...values};
    input.value='';
    search.value='';
    filter.value=settings().showCompleted===false?'open':'all';
    update([...items(),task]);
    const row=list.querySelector('[data-item-id="'+task.id+'"]');
    if (row) list.scrollTop=Math.max(0,row.offsetTop-list.offsetTop+row.offsetHeight-list.clientHeight);
    input.focus({preventScroll:true});
  };
  const remove=predicate=>{
    const before=items();
    const removed=before.filter(predicate);
    if (!removed.length) return;
    update(before.filter(item=>!predicate(item)));
    notify(removed.length===1?'Task removed':removed.length+' tasks removed','Undo',()=>{
      if (!widget.isConnected) return;
      const next=items();
      removed.forEach(item=>next.splice(before.indexOf(item),0,item));
      update(next);
      notify('Restored');
    });
  };
  const edit=key=>{
    const item=items().find(item=>item.id===key);
    if (item) editTask(item,false,values=>update(items().map(task=>task.id===key?{...task,...values}:task)));
  };
  const check=(key,done)=>update(items().map(item=>item.id===key?{...item,done}:item));
  const refresh=()=>{renderTasks(widget,settings());list.scrollTop=0};
  taskActions.set(widget,{edit,check});
  widget.addEventListener('dashboard-expansion',()=>{
    search.value='';
    filter.value=settings().showCompleted===false?'open':'all';
    refresh();
  });
  filter.onchange=order.onchange=search.oninput=refresh;
  form.onsubmit=e=>{
    e.preventDefault();
    if (!editor.isEditMode && input.value.trim()) add({text:input.value.trim()});
  };
  form.querySelector('.task-date').onclick=()=>editTask({text:input.value.trim(),due:dateString(new Date())},true,add);
  list.onchange=e=>{
    if (e.target.type==='checkbox') check(e.target.dataset.itemId,e.target.checked);
  };
  list.onclick=e=>{
    const button=e.target.closest('button');
    if (button?.dataset.todoDeleteId) remove(item=>item.id===button.dataset.todoDeleteId);
    if (button?.dataset.todoEditId) edit(button.dataset.todoEditId);
  };
  widget.querySelector('.one-button-todo-clear-done-btn').onclick=()=>remove(item=>item.done);
  widget.querySelector('.one-button-todo-clear-all-btn').onclick=()=>remove(()=>true);
}
