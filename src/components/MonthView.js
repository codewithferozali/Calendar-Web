import React from 'react';

function startOfMonth(d){ return new Date(d.getFullYear(), d.getMonth(), 1); }
function endOfMonth(d){ return new Date(d.getFullYear(), d.getMonth()+1, 0); }
function addDays(d, cnt){ const nd=new Date(d); nd.setDate(nd.getDate()+cnt); return nd; }
function dateKey(d){ return d.toISOString().split('T')[0]; }

export default function MonthView({ currentDate, eventsByDate, onOpenCreate, setCurrentDate }){
  const monthStart = startOfMonth(currentDate);
  const startIndex = monthStart.getDay();
  const gridStart = addDays(monthStart, -startIndex);
  const days = Array.from({length:42}).map((_,i)=>addDays(gridStart,i));

  return (
    <div className="month-view">
      <div className="weekdays">
        {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><div key={d}>{d}</div>)}
      </div>
      <div className="month-grid">
        {days.map(d=>{
          const key = dateKey(d);
          const evs = eventsByDate[key] || [];
          const isCurrent = d.getMonth()===currentDate.getMonth();
          return (
            <div key={key} className={'month-cell '+(isCurrent?'':'muted')} onDoubleClick={()=>{ setCurrentDate(d); onOpenCreate(key); }}>
              <div className={'date '+(dateKey(new Date())===key?'today':'')}>{d.getDate()}</div>
              <div className="evs">
                {evs.slice(0,3).map(e=><div key={e.id} className="ev" style={{borderLeft:'4px solid '+e.color}}>{e.title}</div>)}
                {evs.length>3 && <div className="more">+{evs.length-3} more</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
