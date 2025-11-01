import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge } from '@ionic/angular/standalone';
import { AssignmentService } from '../../services/assignment.service';
import { Assignment } from '../../models/assignment.model';

@Component({
  selector: 'app-assignments',
  templateUrl: './assignments.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge]
})
export class AssignmentsPage implements OnInit {
  assignments: Assignment[] = [];

  constructor(private assignmentService: AssignmentService) {}

  ngOnInit() {
    this.assignmentService.getAssignmentsByStudent('student1').subscribe(a => this.assignments = a);
  }
}
