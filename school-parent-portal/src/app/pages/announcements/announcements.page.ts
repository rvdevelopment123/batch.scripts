import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { AnnouncementService } from '../../services/announcement.service';
import { Announcement } from '../../models/announcement.model';

@Component({
  selector: 'app-announcements',
  templateUrl: './announcements.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBadge, IonBackButton, IonButtons]
})
export class AnnouncementsPage implements OnInit {
  announcements: Announcement[] = [];

  constructor(private announcementService: AnnouncementService) {}

  ngOnInit() {
    this.announcementService.getAnnouncements().subscribe(a => this.announcements = a);
  }
}
