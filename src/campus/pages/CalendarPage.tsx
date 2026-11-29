import React, { useState } from 'react';
import { sampleCalendarEvents } from '../data/mockData';
import { CalendarEvent } from '../types/calendar';
import { AcademicCalendar } from '../components/calendar/AcademicCalendar';

export const CalendarPage: React.FC = () => {
  const [events, setEvents] = useState<CalendarEvent[]>(sampleCalendarEvents);

  const handleAddEvent = (event: CalendarEvent) => {
    setEvents([event, ...events]);
  };

  return <AcademicCalendar events={events} onAddEvent={handleAddEvent} />;
};

