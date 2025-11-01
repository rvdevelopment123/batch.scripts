export interface Event {
  id: string;
  title: string;
  description: string;
  eventType: 'academic' | 'sports' | 'cultural' | 'holiday' | 'exam' | 'meeting' | 'other';
  startDate: string;
  endDate: string;
  startTime?: string;
  endTime?: string;
  location?: string;
  organizer: string;
  targetAudience: 'all' | 'parents' | 'students' | 'teachers' | 'specific_class';
  classIds?: string[];
  isAllDay: boolean;
  attachments?: string[];
  registrationRequired: boolean;
  registrationDeadline?: string;
  maxParticipants?: number;
  currentParticipants?: number;
}

export interface EventRegistration {
  id: string;
  eventId: string;
  userId: string;
  studentId?: string;
  registeredDate: string;
  status: 'registered' | 'cancelled' | 'attended';
  remarks?: string;
}

export interface Calendar {
  month: number;
  year: number;
  events: Event[];
  holidays: Holiday[];
}

export interface Holiday {
  id: string;
  name: string;
  date: string;
  type: 'public' | 'school' | 'optional';
  description?: string;
}
