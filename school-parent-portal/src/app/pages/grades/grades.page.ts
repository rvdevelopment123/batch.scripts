import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonList, IonItem, IonLabel } from '@ionic/angular/standalone';
import { GradeService } from '../../services/grade.service';
import { SubjectGrade } from '../../models/grade.model';

@Component({
  selector: 'app-grades',
  templateUrl: './grades.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonList, IonItem, IonLabel]
})
export class GradesPage implements OnInit {
  subjectGrades: SubjectGrade[] = [];

  constructor(private gradeService: GradeService) {}

  ngOnInit() {
    this.gradeService.getSubjectGrades('student1', 'Term 1').subscribe(grades => this.subjectGrades = grades);
  }
}
