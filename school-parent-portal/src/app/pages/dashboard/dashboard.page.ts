import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  IonContent,
  IonHeader,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonGrid,
  IonRow,
  IonCol,
  IonIcon,
  IonButton,
  IonBadge,
  IonRefresher,
  IonRefresherContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  personOutline,
  calendarOutline,
  trophyOutline,
  cashOutline,
  megaphoneOutline,
  mailOutline,
  documentTextOutline,
  timeOutline
} from 'ionicons/icons';
import { AuthService } from '../../services/auth.service';
import { StudentService } from '../../services/student.service';
import { AttendanceService } from '../../services/attendance.service';
import { FeeService } from '../../services/fee.service';
import { AnnouncementService } from '../../services/announcement.service';
import { Student } from '../../models/student.model';
import { AttendanceSummary } from '../../models/attendance.model';
import { FeeSummary } from '../../models/fee.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardTitle,
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    IonButton,
    IonBadge,
    IonRefresher,
    IonRefresherContent
  ]
})
export class DashboardPage implements OnInit {
  userName: string = '';
  students: Student[] = [];
  selectedStudent: Student | null = null;
  attendanceSummary: AttendanceSummary | null = null;
  feeSummary: FeeSummary | null = null;
  unreadMessages: number = 0;
  unreadAnnouncements: number = 0;

  constructor(
    private authService: AuthService,
    private studentService: StudentService,
    private attendanceService: AttendanceService,
    private feeService: FeeService,
    private announcementService: AnnouncementService,
    private router: Router
  ) {
    addIcons({
      personOutline,
      calendarOutline,
      trophyOutline,
      cashOutline,
      megaphoneOutline,
      mailOutline,
      documentTextOutline,
      timeOutline
    });
  }

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    const currentUser = this.authService.currentUserValue;
    if (currentUser) {
      this.userName = currentUser.name;
      
      // Load students
      this.studentService.getStudentsByParentId(currentUser.id).subscribe(students => {
        this.students = students;
        if (students.length > 0) {
          this.selectedStudent = students[0];
          this.loadStudentData(students[0].id);
        }
      });

      // Load notifications
      this.loadNotifications(currentUser.id);
    }
  }

  loadStudentData(studentId: string) {
    const currentDate = new Date();
    const month = currentDate.getMonth() + 1;
    const year = currentDate.getFullYear();

    // Load attendance summary
    this.attendanceService.getAttendanceSummary(studentId, month, year).subscribe(summary => {
      this.attendanceSummary = summary;
    });

    // Load fee summary
    this.feeService.getFeeSummary(studentId, '2024-2025').subscribe(summary => {
      this.feeSummary = summary;
    });
  }

  loadNotifications(userId: string) {
    this.announcementService.getMessages(userId).subscribe(messages => {
      this.unreadMessages = messages.filter(m => !m.isRead).length;
    });

    this.announcementService.getAnnouncements().subscribe(announcements => {
      this.unreadAnnouncements = announcements.filter(a => !a.isRead).length;
    });
  }

  selectStudent(student: Student) {
    this.selectedStudent = student;
    this.loadStudentData(student.id);
  }

  navigateTo(route: string) {
    this.router.navigate([route]);
  }

  handleRefresh(event: any) {
    this.loadDashboardData();
    setTimeout(() => {
      event.target.complete();
    }, 1000);
  }
}
