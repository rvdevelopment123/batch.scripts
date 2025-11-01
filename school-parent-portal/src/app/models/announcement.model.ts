export interface Announcement {
  id: string;
  title: string;
  content: string;
  category: 'general' | 'academic' | 'event' | 'holiday' | 'urgent' | 'exam';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  publishedDate: string;
  expiryDate?: string;
  attachments?: string[];
  publishedBy: string;
  targetAudience: 'all' | 'parents' | 'students' | 'teachers' | 'specific_class';
  classIds?: string[];
  isRead: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'parent' | 'teacher' | 'admin';
  receiverId: string;
  receiverName: string;
  subject: string;
  content: string;
  sentDate: string;
  isRead: boolean;
  attachments?: string[];
  threadId?: string;
  replyTo?: string;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'announcement' | 'message' | 'fee' | 'attendance' | 'grade' | 'assignment';
  isRead: boolean;
  createdAt: string;
  data?: any;
  actionUrl?: string;
}
