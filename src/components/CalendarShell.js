import React, { useMemo, useState } from 'react';
import CalendarHeader from './Header';
import MonthView from './MonthView';
import WeekView from './WeekView';
import DayView from './DayView';
import EventModal from './EventModal';

export default function CalendarShell({ events, setEvents }){
  const [view, setView] = useState('month'); 
  const [currentDate, setCurrentDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [modalData, setModalData] = useState(null);

  const eventsByDate = useMemo(()=>{
    const map = {};
    events.forEach(ev=>{
      if(!map[ev.date]) map[ev.date]=[];
      map[ev.date].push(ev);
    });
    return map;
  },[events]);

  function openCreate(date, time){
    setModalData({date, start:time || '09:00', end: '10:00'});
    setModalOpen(true);
  }

  return (
    <div className="glass-calendar">
      <CalendarHeader view={view} setView={setView} currentDate={currentDate} setCurrentDate={setCurrentDate} onCreate={openCreate} />
      <div className='view-area'>
        {view==='month' && <MonthView currentDate={currentDate} eventsByDate={eventsByDate} onOpenCreate={openCreate} setCurrentDate={setCurrentDate} />}
        {view==='week' && <WeekView currentDate={currentDate} events={events} onEdit={ev=>{setModalData(ev);setModalOpen(true);}} />}
        {view==='day' && <DayView currentDate={currentDate} events={events} onEdit={ev=>{setModalData(ev);setModalOpen(true);}} />}
      </div>
      {modalOpen && <EventModal initial={modalData} onClose={()=>setModalOpen(false)} onSave={(newEv)=>{
        // simple add or update
        if(newEv.id){
          setEvents(prev=>prev.map(p=>p.id===newEv.id?newEv:p));
        } else {
          newEv.id = Date.now();
          setEvents(prev=>[...prev,newEv]);
        }
        setModalOpen(false);
      }} />}
    </div>
  );
}
