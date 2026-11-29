export type EventCategory = 'lecture' | 'section' | 'deadline' | 'exam' | 'holiday' | 'personal';

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  category: EventCategory;
  startDate: string; // ISO or YYYY-MM-DDTHH:mm
  endDate?: string;
  location?: string;
  courseCode?: string;
  isCompleted?: boolean;
  priority?: 'low' | 'medium' | 'high';
}

