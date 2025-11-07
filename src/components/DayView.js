import React from 'react';
import { timeToY } from './utils';

function dateKey(d){ return d.toISOString().split('T')[0]; }

export default function DayView({ currentDate, events, onEdit }){
  const dayKey = dateKey(currentDate);
  const dayEvents = events.filter(e=>e.date===dayKey);
  const hours = Array.from({length:24}).map((_,i)=>i);
  return (
    <div className="day-view">
      <div className="day-grid">
        <div className="time-column">
          {hours.map(h=> <div key={h} className="time-slot">{String(h).padStart(2,'0')}:00</div>)}
        </div>
        <div className="day-column">
          <div className="day-header">{currentDate.toDateString()}</div>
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
      </div>
    </div>
  );
}
