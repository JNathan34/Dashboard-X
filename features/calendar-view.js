import { dateString } from './events.js';

const dayTitle = day=>day.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric'});
const shortDate=day=>day.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
const text=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const iso=value=>value.dateTime||value.date;
const button=(label,icon,action)=>`<button class="calendar-nav-btn ${action}" type="button" aria-label="${label}" title="${label}"><i class="uil ${icon}"></i></button>`;
const monthHeader=(date,agenda)=>`<div class="calendar-header calendar-month-header">
    <div class="calendar-view-title" aria-live="polite"><span>${agenda?'Agenda':'Your schedule'}</span>
      <strong>${date.toLocaleDateString('en-GB',{month:'long'})} <em>${date.getFullYear()}</em></strong>
    </div>
    <div class="calendar-month-actions">
      <button class="calendar-today-btn" type="button">Today</button>
      ${button('Previous month','uil-angle-left','cal-prev-btn')}
      ${button('Next month','uil-angle-right','cal-next-btn')}
    </div>
  </div>`;

function monthGrid(calendar,events) {
  const date = calendar.currentDate;
  const year=date.getFullYear(), month=date.getMonth();
  const offset=(new Date(year,month,1).getDay()+6)%7;
  const days=new Date(year,month+1,0).getDate();
  const weekCount=Math.ceil((offset+days)/7);
  const today=dateString(new Date()),selected=dateString(calendar.selectedDate);
  const monthId=dateString(date).slice(0,7);
  const target=[selected,today].find(key=>key.startsWith(monthId)) || monthId+'-01';
  const dates=Array.from({length:days+1},(_,i)=>new Date(year,month,i+1));
  // Parse each appointment just once, including multi-day and overnight entries.
  const entries=events.map(event=>({event,start:calendar.eventDate(iso(event.start)),end:calendar.eventDate(iso(event.end))}));
  return `<div class="calendar-container">
    ${monthHeader(date,false)}
    <div class="calendar-grid" style="--weeks:${weekCount}">
      ${['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(name=>'<div class="calendar-day-header">'+name+'</div>').join('')}
      ${'<div aria-hidden="true" class="calendar-day other-month"></div>'.repeat(offset)}
      ${dates.slice(0,-1).map((day,i)=>{
        const key=dateString(day);
        const items=entries.filter(({start,end})=>start<dates[i+1] && (end>day || (+end===+start && start>=day)));
        const names=items.slice(0,2).map(({event})=>event.summary || 'Untitled event');
        const extra=items.length>2 ? '+'+(items.length-2)+' more' : '';
        const label=[dayTitle(day),...names,extra].filter(Boolean).join(', ');
        return `<button type="button" data-day="${key}" tabindex="${target===key?0:-1}"
          class="calendar-day${key===today?' today':''}${key===selected?' selected':''}${items.length?' has-events':''}"
          aria-label="${text(label)}" title="${text(label)}" ${key===today?'aria-current="date"':''}>
          <span class="calendar-day-number">${day.getDate()}</span>
          <span class="calendar-day-events">${items.slice(0,2).map(({event},j)=>
            '<span class="'+(event.done?'completed-event':'')+'">'+(event.taskWidget?'✓ ':'')+text(names[j])+'</span>').join('')}${extra?'<small>'+extra+'</small>':''}</span>
        </button>`;
      }).join('')}
    </div>
  </div>`;
}

function eventTime(calendar,event,format) {
  if (event.taskWidget) return text(event.listTitle)+' · '+(event.done?'Completed':'Due');
  const start=calendar.eventDate(iso(event.start));
  const end=calendar.eventDate(iso(event.end));
  const sameDay=dateString(start)===dateString(end);
  if (!event.start.dateTime) {
    const last=new Date(end.getFullYear(),end.getMonth(),end.getDate()-1);
    return +last<=+start?'All day':'All day · '+shortDate(start)+' – '+shortDate(last);
  }
  const clock=date=>date.toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',hour12:format!=='24'}).replace(/^0(?=\d:)/,format==='24'?'0':'').toUpperCase();
  if (!event.end.dateTime || +start===+end) return clock(start);
  return sameDay?clock(start)+' – '+clock(end):shortDate(start)+', '+clock(start)+' – '+shortDate(end)+', '+clock(end);
}

function renderEntry(calendar,event,format,showDate) {
  const title=text(event.summary || 'Untitled event');
  const task=event.taskWidget;
  const ids=task?`data-task-widget="${text(task)}" data-task-id="${text(event.taskId)}"`:'';
  const edit=task?`data-edit-task ${ids}`:event.dashboardEvent?`data-local-event="${text(event.id)}"`:'';
  return `<article class="calendar-event-item${task?' calendar-task':''}${event.done?' completed-event':''}">
    <div class="calendar-event-heading">
      <div class="calendar-event-time">${showDate?'<strong>'+shortDate(calendar.eventDate(iso(event.start)))+'</strong> · ':''}${eventTime(calendar,event,format)}</div>
      ${edit?'<button type="button" class="event-edit" '+edit+' aria-label="Edit '+title+'">Edit</button>':'<span class="external-event">Google Calendar</span>'}
    </div>
    <div class="calendar-event-title">${task?`<input type="checkbox" aria-label="Complete ${title}" ${ids} ${event.done?'checked':''}>`:''}${title}</div>
    ${event.location?'<div class="calendar-event-meta"><i class="uil uil-location-point"></i>'+text(event.location)+'</div>':''}
    ${event.description?'<p class="calendar-event-description">'+text(event.description)+'</p>':''}
  </article>`;
}

export function calendarMarkup(calendar,format) {
  const {view,currentDate,selectedDate}=calendar;
  const search=view==='search',agenda=view==='agenda';
  const events=calendar.combinedEvents(search);
  if (view==='month') return monthGrid(calendar,events);
  const start=new Date(currentDate.getFullYear(),currentDate.getMonth(),1);
  const end=new Date(start.getFullYear(),start.getMonth()+1,1);
  const visible=events.filter(e=>search || (agenda?
    calendar.eventDate(iso(e.start))<end && calendar.eventDate(iso(e.end))>start :
    calendar.eventOverlapsDay(e,selectedDate)));
  const header=agenda?monthHeader(currentDate,true):`
    <div class="calendar-header calendar-detail-heading">
      <button class="calendar-back-btn cal-month-btn" type="button"><i class="uil uil-arrow-left"></i> Month</button>
      <div class="calendar-view-title"><span>${search?'Calendar search':'Schedule'}</span><strong>${search?'Results':dayTitle(selectedDate)}</strong></div>
      ${search?'':'<button class="calendar-back-btn" type="button" data-local-event=""><i class="uil uil-plus"></i> Event</button>'}
    </div>`;
  const empty=`<div class="calendar-empty-state"><i class="uil uil-calendar-slash"></i>
    <strong>${search?'No matching entries':'Nothing planned'}</strong>
    <span>${search?'Try a different search.':agenda?'This month is clear.':'This day is clear.'}</span></div>`;
  return `<div class="calendar-container">${header}
    <div class="calendar-events-list">${visible.length?visible.map(e=>renderEntry(calendar,e,format,agenda||search)).join(''):empty}</div>
  </div>`;
}


// Preserve the selected control and scroll position across local edits and delayed responses.
export function drawCalendar(calendar,format) {
  const container=calendar.getPrimaryContentElement();
  if (!container) return;
  const active=document.activeElement;
  const scope=active?.closest('.calendar-content');
  const previous=scope?.querySelectorAll('button,input');
  const index=previous ? [...previous].indexOf(active) : -1;
  const all=[...document.querySelectorAll('.one-button-calendar-widget')];
  const scroll=all.map(el=>el.querySelector('.calendar-events-list')?.scrollTop || 0);
  const key=[calendar.view,dateString(calendar.currentDate),dateString(calendar.selectedDate),calendar.searchQuery].join('|');
  const same=container.dataset.mode===key;
  container.dataset.mode=key;
  container.innerHTML=calendarMarkup(calendar,format);
  calendar.syncClones();
  all.forEach((widget,i)=>{
    const agenda=calendar.view==='agenda';
    const toggle=widget.querySelector('.calendar-mode-toggle');
    if (toggle) {
      toggle.title=agenda?'Show month':'Show agenda';
      toggle.setAttribute('aria-label',toggle.title);
      toggle.setAttribute('aria-pressed',String(agenda));
      toggle.firstElementChild.className=agenda?'uil uil-calendar-alt':'uil uil-list';
    }
    const list=widget.querySelector('.calendar-events-list');
    if (same && list) list.scrollTop=scroll[i];
  });
  if (index<0) return;
  let replacement;
  if (active.dataset.taskId) {
    replacement=[...scope.querySelectorAll('[data-task-id]')].find(el=>el.tagName===active.tagName && el.dataset.taskId===active.dataset.taskId && el.dataset.taskWidget===active.dataset.taskWidget);
  } else if (active.dataset.localEvent) {
    replacement=[...scope.querySelectorAll('[data-local-event]')].find(el=>el.dataset.localEvent===active.dataset.localEvent);
  } else if (active.dataset.day) {
    replacement=scope.querySelector('[data-day="'+active.dataset.day+'"]');
  } else if (active.classList.contains('calendar-nav-btn') || active.classList.contains('calendar-today-btn')) {
    replacement=scope.querySelector('.'+active.classList[active.classList.length-1]);
  }
  replacement ||= same ? scope.querySelectorAll('button,input')[index] : null;
  (replacement || scope.querySelector('.cal-month-btn,[data-day][tabindex="0"],.calendar-today-btn'))?.focus({preventScroll:true});
}

export function bindCalendarNavigation(calendar,editor) {
  document.addEventListener('click',event=>{
    const control=event.target.closest('.one-button-calendar-widget button');
    if (!control || editor.isEditMode) return;
    const widget=control.closest('.one-button-calendar-widget');
    if (control.matches('.calendar-mode-toggle')) {
      calendar.backToMonth(calendar.view==='agenda'?'month':'agenda');
    } else if (control.matches('.calendar-today-btn')) calendar.goToToday();
    else if (control.matches('.cal-prev-btn,.cal-next-btn')) calendar.changeMonth(control.matches('.cal-prev-btn')?-1:1);
    else if (control.matches('.cal-month-btn')) {
      calendar.backToMonth();
      widget.querySelector('[data-day][tabindex="0"]')?.focus({preventScroll:true});
    } else if (control.matches('[data-day]')) {
      calendar.selectDate(calendar.eventDate(control.dataset.day));
      widget.querySelector('.cal-month-btn')?.focus({preventScroll:true});
    }
  });
  document.addEventListener('keydown',event=>{
    const target=event.target.closest('.one-button-calendar-widget [data-day]');
    if (!target || editor.isEditMode || event.altKey || event.metaKey || event.ctrlKey) return;
    const widget=target.closest('.one-button-calendar-widget');
    const date=calendar.eventDate(target.dataset.day);
    const offset=(date.getDay()+6)%7;
    const steps={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-offset,End:6-offset};
    if (Object.hasOwn(steps,event.key)) {
      date.setDate(date.getDate()+steps[event.key]);
    } else if (event.key==='PageUp'||event.key==='PageDown') {
      const day=date.getDate();
      date.setMonth(date.getMonth()+(event.key==='PageUp'?-1:1),1);
      const last=new Date(date.getFullYear(),date.getMonth()+1,0);
      date.setDate(Math.min(day,last.getDate()));
    } else return;
    event.preventDefault();
    event.stopPropagation();
    calendar.selectedDate=date;
    if (date.getMonth()!==calendar.currentDate.getMonth() || date.getFullYear()!==calendar.currentDate.getFullYear()) {
      calendar.currentDate=new Date(date.getFullYear(),date.getMonth(),1);
      calendar.fetchEvents();
    } else {
      for (const grid of document.querySelectorAll('.one-button-calendar-widget .calendar-grid')) {
        for (const cell of grid.querySelectorAll('[data-day]')) {
          const selected=cell.dataset.day===dateString(date);
          cell.tabIndex=selected?0:-1;
          cell.classList.toggle('selected',selected);
        }
      }
    }
    widget.querySelector('[data-day][tabindex="0"]')?.focus({preventScroll:true});
  },true);
}
