import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';
import { StudentService } from '../../services/student.service';
import { User } from '../../models/user.model';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBackButton, IonButtons]
})
export class ProfilePage implements OnInit {
  user: User | null = null;
  students: Student[] = [];

  constructor(private authService: AuthService, private studentService: StudentService) {}

  ngOnInit() {
    this.user = this.authService.currentUserValue;
    if (this.user) {
      this.studentService.getStudentsByParentId(this.user.id).subscribe(s => this.students = s);
    }
  }
}
