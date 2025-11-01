import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent,
  IonCardHeader, IonCardTitle, IonGrid, IonRow, IonCol, IonIcon, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { calendarOutline, checkmarkCircle, closeCircle, timeOutline } from 'ionicons/icons';
import { AttendanceService } from '../../services/attendance.service';
import { StudentService } from '../../services/student.service';
import { AttendanceSummary, AttendanceCalendar } from '../../models/attendance.model';

@Component({
  selector: 'app-attendance',
  templateUrl: './attendance.page.html',
  styleUrls: ['./attendance.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonGrid, IonRow, IonCol, IonIcon, IonBadge]
})
export class AttendancePage implements OnInit {
  summary: AttendanceSummary | null = null;
  calendar: AttendanceCalendar[] = [];
  currentMonth: number = new Date().getMonth() + 1;
  currentYear: number = new Date().getFullYear();

  constructor(private attendanceService: AttendanceService, private studentService: StudentService) {
    addIcons({ calendarOutline, checkmarkCircle, closeCircle, timeOutline });
  }

  ngOnInit() {
    this.loadAttendance();
  }

  loadAttendance() {
    const studentId = 'student1';
    this.attendanceService.getAttendanceSummary(studentId, this.currentMonth, this.currentYear).subscribe(s => this.summary = s);
    this.attendanceService.getAttendanceCalendar(studentId, this.currentMonth, this.currentYear).subscribe(c => this.calendar = c);
  }
}
