import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { FeeService } from '../../services/fee.service';
import { Fee, FeeSummary } from '../../models/fee.model';

@Component({
  selector: 'app-fees',
  templateUrl: './fees.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge, IonBackButton, IonButtons]
})
export class FeesPage implements OnInit {
  fees: Fee[] = [];
  summary: FeeSummary | null = null;

  constructor(private feeService: FeeService) {}

  ngOnInit() {
    this.feeService.getFeesByStudent('student1', '2024-2025').subscribe(f => this.fees = f);
    this.feeService.getFeeSummary('student1', '2024-2025').subscribe(s => this.summary = s);
  }
}
