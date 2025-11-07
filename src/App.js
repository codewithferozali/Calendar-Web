import React, { useState } from 'react';
import CalendarShell from './components/CalendarShell';
import eventsData from './data/events.json';

export default function App(){
  // initial events loaded from static file
  const [events, setEvents] = useState(eventsData);
  return (
    <div className="app-root">
      <CalendarShell events={events} setEvents={setEvents} />
    </div>
  );
}
