import React from 'react';
import { timeToY } from './utils';

function getWeekStart(d){ const nd=new Date(d); const day=nd.getDay(); nd.setDate(nd.getDate()-day); nd.setHours(0,0,0,0); return nd; }
function dateKey(d){ return d.toISOString().split('T')[0]; }

export default function WeekView({ currentDate, events, onEdit }){
  const start = getWeekStart(currentDate);
  const days = Array.from({length:7}).map((_,i)=>{ const nd=new Date(start); nd.setDate(start.getDate()+i); return nd; });
  // 24h slots
  const hours = Array.from({length:24}).map((_,i)=>i);

  return (
    <div className="week-view">
      <div className="week-grid">
        <div className="time-column">
          {hours.map(h=> <div key={h} className="time-slot">{String(h).padStart(2,'0')}:00</div>)}
        </div>
        {days.map(day=>{
          const dayKey = dateKey(day);
          const dayEvents = events.filter(e=>e.date===dayKey);
          return (
            <div key={dayKey} className="day-column">
              <div className="day-header">{day.toDateString().slice(0,10)}</div>
              <div className="day-body">
                {hours.map(h=> <div key={h} className="slot" />)}
                {dayEvents.map(ev=>{
                  const top = timeToY(ev.start);
                  const bottom = timeToY(ev.end);
                  const height = bottom - top;
                  return (
                    <div key={ev.id} className="event-block" style={{top:top+'px', height:height+'px', background:ev.color}} onDoubleClick={()=>onEdit(ev)}>
                      <div className="eb-title">{ev.title}</div>
                      <div className="eb-time">{ev.start} - {ev.end}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
