import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';
import { Announcement, Message, Notification } from '../models/announcement.model';

@Injectable({
  providedIn: 'root'
})
export class AnnouncementService {
  constructor() { }

  getAnnouncements(): Observable<Announcement[]> {
    const mockAnnouncements: Announcement[] = [
      {
        id: '1',
        title: 'Parent-Teacher Meeting',
        content: 'Parent-teacher meeting scheduled for November 15, 2024. Please mark your calendars.',
        category: 'event',
        priority: 'high',
        publishedDate: '2024-10-25',
        expiryDate: '2024-11-15',
        publishedBy: 'Principal',
        targetAudience: 'parents',
        isRead: false
      },
      {
        id: '2',
        title: 'Winter Break Notice',
        content: 'School will be closed for winter break from December 20, 2024 to January 5, 2025.',
        category: 'holiday',
        priority: 'medium',
        publishedDate: '2024-10-20',
        publishedBy: 'Administration',
        targetAudience: 'all',
        isRead: true
      },
      {
        id: '3',
        title: 'Annual Sports Day',
        content: 'Annual Sports Day will be held on November 30, 2024. All parents are invited to attend.',
        category: 'event',
        priority: 'medium',
        publishedDate: '2024-10-18',
        expiryDate: '2024-11-30',
        publishedBy: 'Sports Department',
        targetAudience: 'all',
        isRead: true
      }
    ];
    return of(mockAnnouncements).pipe(delay(500));
  }

  getMessages(userId: string): Observable<Message[]> {
    const mockMessages: Message[] = [
      {
        id: '1',
        senderId: 'teacher1',
        senderName: 'Mr. Anderson',
        senderRole: 'teacher',
        receiverId: userId,
        receiverName: 'John Doe',
        subject: 'Math Assignment Feedback',
        content: 'Your child has shown great improvement in mathematics. Keep encouraging the practice.',
        sentDate: '2024-10-26',
        isRead: false
      },
      {
        id: '2',
        senderId: 'teacher2',
        senderName: 'Mrs. Johnson',
        senderRole: 'teacher',
        receiverId: userId,
        receiverName: 'John Doe',
        subject: 'Science Project Submission',
        content: 'Please ensure the science project is submitted by November 5th.',
        sentDate: '2024-10-24',
        isRead: true
      }
    ];
    return of(mockMessages).pipe(delay(500));
  }

  getNotifications(userId: string): Observable<Notification[]> {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        userId,
        title: 'New Announcement',
        message: 'Parent-Teacher Meeting scheduled',
        type: 'announcement',
        isRead: false,
        createdAt: '2024-10-25T10:00:00Z'
      },
      {
        id: '2',
        userId,
        title: 'Fee Payment Due',
        message: 'Tuition fee payment due on November 10',
        type: 'fee',
        isRead: false,
        createdAt: '2024-10-24T09:00:00Z'
      },
      {
        id: '3',
        userId,
        title: 'New Message',
        message: 'You have a new message from Mr. Anderson',
        type: 'message',
        isRead: true,
        createdAt: '2024-10-23T14:30:00Z'
      }
    ];
    return of(mockNotifications).pipe(delay(500));
  }

  markAnnouncementAsRead(announcementId: string): Observable<boolean> {
    return of(true).pipe(delay(300));
  }

  markMessageAsRead(messageId: string): Observable<boolean> {
    return of(true).pipe(delay(300));
  }

  markNotificationAsRead(notificationId: string): Observable<boolean> {
    return of(true).pipe(delay(300));
  }

  sendMessage(receiverId: string, subject: string, content: string): Observable<Message> {
    const message: Message = {
      id: 'msg-' + Date.now(),
      senderId: '1',
      senderName: 'John Doe',
      senderRole: 'parent',
      receiverId,
      receiverName: 'Teacher',
      subject,
      content,
      sentDate: new Date().toISOString(),
      isRead: false
    };
    return of(message).pipe(delay(1000));
  }
}
