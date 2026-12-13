import { wedding } from './data.js';

const stamp = (iso) => new Date(iso).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');

// Downloads a calendar file so guests can add the Muhurtham to their phone.
export function downloadIcs() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `UID:${stamp(wedding.start)}-${wedding.first}-${wedding.second}@wedding`,
    `DTSTAMP:${stamp(new Date().toISOString())}`,
    `DTSTART:${stamp(wedding.start)}`,
    `DTEND:${stamp(wedding.end)}`,
    `SUMMARY:${wedding.first} & ${wedding.second} wedding`,
    `LOCATION:${wedding.venue.name}, ${wedding.venue.lines.join(', ')}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `${wedding.first}-${wedding.second}-wedding.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
