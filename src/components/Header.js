import React from 'react';

export default function CalendarHeader({ view, setView, currentDate, setCurrentDate, onCreate }){
  function prev(){ setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth()-1, 1)); }
  function next(){ setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth()+1, 1)); }
  function today(){ setCurrentDate(new Date()); }
  const monthNames=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const title = monthNames[currentDate.getMonth()] + ' ' + currentDate.getFullYear();

  return (
    <div className="gc-header">
      <div className="left">
        <button className="nav" onClick={prev}>‹</button>
        <button className="nav" onClick={today}>Today</button>
        <button className="nav" onClick={next}>›</button>
        <div className="title">{title}</div>
      </div>

      <div className="controls">
        <button className={view==='month'?'active':''} onClick={()=>setView('month')}>Month</button>
        <button className={view==='week'?'active':''} onClick={()=>setView('week')}>Week</button>
        <button className={view==='day'?'active':''} onClick={()=>setView('day')}>Day</button>
        <button className="create" onClick={()=>onCreate((new Date()).toISOString().split('T')[0])}>+ Create</button>
      </div>
    </div>
  );
}
