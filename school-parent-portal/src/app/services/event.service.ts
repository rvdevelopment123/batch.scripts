import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Event, EventRegistration, Calendar, Holiday } from '../models/event.model';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  constructor() { }

  getEvents(): Observable<Event[]> {
    const mockEvents: Event[] = [
      {
        id: '1',
        title: 'Parent-Teacher Meeting',
        description: 'Quarterly parent-teacher meeting to discuss student progress',
        eventType: 'meeting',
        startDate: '2024-11-15',
        endDate: '2024-11-15',
        startTime: '09:00',
        endTime: '17:00',
        location: 'School Auditorium',
        organizer: 'Administration',
        targetAudience: 'parents',
        isAllDay: false,
        registrationRequired: true,
        registrationDeadline: '2024-11-10',
        maxParticipants: 200,
        currentParticipants: 145
      },
      {
        id: '2',
        title: 'Annual Sports Day',
        description: 'Annual sports competition and activities',
        eventType: 'sports',
        startDate: '2024-11-30',
        endDate: '2024-11-30',
        startTime: '08:00',
        endTime: '16:00',
        location: 'School Sports Ground',
        organizer: 'Sports Department',
        targetAudience: 'all',
        isAllDay: false,
        registrationRequired: false
      },
      {
        id: '3',
        title: 'Science Exhibition',
        description: 'Student science projects exhibition',
        eventType: 'academic',
        startDate: '2024-12-10',
        endDate: '2024-12-12',
        startTime: '10:00',
        endTime: '18:00',
        location: 'Science Lab',
        organizer: 'Science Department',
        targetAudience: 'all',
        isAllDay: false,
        registrationRequired: false
      }
    ];
    return of(mockEvents).pipe(delay(500));
  }

  getEventById(eventId: string): Observable<Event | undefined> {
    return this.getEvents().pipe(
      delay(500),
      // Map to find the event
    );
  }

  getCalendar(month: number, year: number): Observable<Calendar> {
    const mockCalendar: Calendar = {
      month,
      year,
      events: [],
      holidays: [
        {
          id: '1',
          name: 'Thanksgiving',
          date: '2024-11-28',
          type: 'public',
          description: 'Thanksgiving Holiday'
        },
        {
          id: '2',
          name: 'Winter Break Start',
          date: '2024-12-20',
          type: 'school',
          description: 'Winter break begins'
        }
      ]
    };
    return of(mockCalendar).pipe(delay(500));
  }

  getHolidays(year: number): Observable<Holiday[]> {
    const mockHolidays: Holiday[] = [
      {
        id: '1',
        name: 'New Year',
        date: '2024-01-01',
        type: 'public'
      },
      {
        id: '2',
        name: 'Independence Day',
        date: '2024-07-04',
        type: 'public'
      },
      {
        id: '3',
        name: 'Thanksgiving',
        date: '2024-11-28',
        type: 'public'
      },
      {
        id: '4',
        name: 'Christmas',
        date: '2024-12-25',
        type: 'public'
      }
    ];
    return of(mockHolidays).pipe(delay(500));
  }

  registerForEvent(eventId: string, userId: string, studentId?: string): Observable<EventRegistration> {
    const registration: EventRegistration = {
      id: 'reg-' + Date.now(),
      eventId,
      userId,
      studentId,
      registeredDate: new Date().toISOString(),
      status: 'registered'
    };
    return of(registration).pipe(delay(1000));
  }

  cancelEventRegistration(registrationId: string): Observable<boolean> {
    return of(true).pipe(delay(500));
  }
}
