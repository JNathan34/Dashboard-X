import { notify } from './dialogs.js';

export function dateString(date) {
  const pad = number => String(number).padStart(2, '0');
  return date.getFullYear()+'-'+pad(date.getMonth()+1)+'-'+pad(date.getDate());
}

// Local entries use the same exclusive end-date convention as Google events.
// Store wall-clock times so the calendar can be used without an account.
export function localEvents(settings) {
  return (Array.isArray(settings.calendarEvents) ? settings.calendarEvents : [])
    .filter(event => event && typeof event.id === 'string' && typeof event.summary === 'string'
      && event.start && event.end && Number.isFinite(Date.parse(event.start.dateTime || event.start.date))
      && Number.isFinite(Date.parse(event.end.dateTime || event.end.date)));
}

export function bindLocalEvents(calendar, settings, save) {
  document.addEventListener('click', event => {
    const button = event.target.closest('.one-button-calendar-widget [data-local-event]');
    if (!button || document.body.classList.contains('one-button-edit')) return;
    const entry = localEvents(settings).find(item => item.id === button.dataset.localEvent);
    const date = entry?.start.date || entry?.start.dateTime?.slice(0,10) || dateString(calendar.selectedDate);
    const dialog = document.createElement('dialog');
    dialog.className = 'dashboard-dialog event-dialog';
    dialog.setAttribute('aria-label','Dashboard event');
    dialog.innerHTML = `
      <form>
        <div class="dialog-heading"><h2>${entry ? 'Edit event' : 'New event'}</h2>
          <button type="button" data-dismiss aria-label="Close"><i class="uil uil-times"></i></button>
        </div>
        <label>Title<input class="settings-input" name="summary" required maxlength="240" autofocus placeholder="Event name"></label>
        <div class="event-times">
          <label>Start date<input type="date" name="date" class="settings-input" min="1000-01-01" max="9999-12-30" required></label>
          <label>Last day<input type="date" name="until" class="settings-input" min="1000-01-01" max="9999-12-30"></label>
        </div>
        <div class="event-times">
          <label>Start<input type="time" class="settings-input" name="start"></label>
          <label>End<input type="time" class="settings-input" name="end"></label>
        </div>
        <small class="event-duration">Leave times blank for an all-day event.</small>
        <details class="event-more">
          <summary>Add location or notes</summary>
          <label>Location<input name="location" class="settings-input" placeholder="Where?" maxlength="360"></label>
          <label>Notes<textarea name="description" class="settings-input" maxlength="4000" placeholder="Details, booking reference or plans"></textarea></label>
        </details>
        <small>Saved to your dashboard and its backups. Google Calendar stays unchanged.</small>
        <p class="form-error" role="alert"></p>
        <div class="dialog-actions">
          ${entry ? '<button type="button" class="remove-event">Delete</button>' : ''}
          <button type="button" data-dismiss>Cancel</button>
          <button class="primary">Save</button>
        </div>
      </form>`;
    document.body.append(dialog);
    const form = dialog.querySelector('form');
    const {summary,date:day,start,end,until,location,description} = form.elements;
    summary.value = entry?.summary || '';
    day.value = date;
    start.value = entry?.start.dateTime?.slice(11,16) || '';
    end.value = entry?.end.dateTime?.slice(11,16) || '';
    location.value = entry?.location || '';
    description.value = entry?.description || '';
    if (location.value || description.value) form.querySelector('details').open=true;
    if (entry) {
      const last = calendar.eventDate(entry.end.date || entry.end.dateTime);
      if (entry.end.date) last.setDate(last.getDate()-1);
      if (dateString(last)!==date) until.value=dateString(last);
    }
    const hint=form.querySelector('.event-duration');
    function setDuration() {
      until.min=day.value || '1000-01-01';
      for (const input of [summary,day,until,start,end]) input.setCustomValidity('');
      hint.textContent= !start.value ? 'Leave times blank for an all-day event.'
        : !end.value ? 'With no end time, the event lasts one hour.'
        : !until.value && end.value<start.value ? 'Ends the following day.'
        : 'Times use your local time zone.';
    }
    form.oninput=setDuration;
    setDuration();
    const remaining = () => localEvents(settings).filter(item => item.id !== entry?.id);
    function apply(items, nextDate) {
      const prev = settings.calendarEvents;
      settings.calendarEvents = items;
      if (!save({tentative:true})) {
        settings.calendarEvents = prev;
        const msg = 'Could not save this event. Check storage and any changes in other tabs.';
        if (dialog.open) dialog.querySelector('.form-error').textContent = msg;
        else notify(msg);
        return false;
      }
      if (dialog.open) dialog.close();
      if (nextDate) {
        const changed = nextDate.getMonth()!==calendar.currentDate.getMonth() ||
          nextDate.getFullYear()!==calendar.currentDate.getFullYear();
        calendar.selectedDate = nextDate;
        calendar.currentDate = nextDate;
        calendar.backToMonth('day');
        if (changed) calendar.fetchEvents();
      } else calendar.render();
      return true;
    }
    form.onsubmit = e => {
      e.preventDefault();
      if (!summary.value.trim()) summary.setCustomValidity('Enter an event title.');
      if (!start.value && end.value) start.setCustomValidity('Choose a start time.');
      if (until.value && until.value<day.value) until.setCustomValidity('The last day must be on or after the start date.');
      if (start.value && !end.value && until.value && until.value!==day.value) end.setCustomValidity('Choose an end time for a multi-day event.');
      if (start.value && end.value && ((!until.value && end.value===start.value) || (until.value===day.value && end.value<=start.value))) {
        end.setCustomValidity('Choose a later end time or a different last day.');
      }
      if (!form.reportValidity()) return;
      const item = {id:entry?.id || 'local-'+Date.now()+'-'+Math.random().toString(36).slice(2,8), summary:summary.value.trim()};
      if (location.value.trim()) item.location=location.value.trim();
      if (description.value.trim()) item.description=description.value.trim();
      const selected = calendar.eventDate(day.value);
      const tomorrow = calendar.eventDate(until.value || day.value);
      tomorrow.setDate(tomorrow.getDate()+1);
      if (start.value) {
        item.start = {dateTime:day.value+'T'+start.value};
        if (end.value) {
          const last=until.value || (end.value<start.value ? dateString(tomorrow) : day.value);
          item.end = {dateTime:last+'T'+end.value};
        } else {
          const later = new Date(item.start.dateTime);
          later.setHours(later.getHours()+1);
          item.end = {dateTime:dateString(later)+'T'+later.toTimeString().slice(0,5)};
        }
        for (const [field,part] of [[start,item.start],[end,item.end]]) {
          const when=calendar.eventDate(part.dateTime);
          if (when.toTimeString().slice(0,5)!==part.dateTime.slice(11,16)) {
            field.setCustomValidity('That time is skipped when the clocks change. Choose another time.');
            field.reportValidity();
            return;
          }
        }
      } else {
        item.start = {date:day.value};
        item.end = {date:dateString(tomorrow)};
      }
      apply([...remaining(),item],selected);
    };
    if (entry) form.querySelector('.remove-event').onclick = () => {
      if (!apply(remaining())) return;
      notify('Event deleted', 'Undo', () => {
        if (apply([...localEvents(settings),entry])) notify('Event restored');
      });
    };
    dialog.onclose = () => dialog.remove();
    dialog.showModal();
  });
}
