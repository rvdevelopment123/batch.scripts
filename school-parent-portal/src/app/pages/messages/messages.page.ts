import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBackButton, IonButtons } from '@ionic/angular/standalone';
import { AnnouncementService } from '../../services/announcement.service';
import { Message } from '../../models/announcement.model';

@Component({
  selector: 'app-messages',
  templateUrl: './messages.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonHeader, IonTitle, IonToolbar, IonCard, IonCardContent, IonCardHeader, IonCardTitle, IonBackButton, IonButtons]
})
export class MessagesPage implements OnInit {
  messages: Message[] = [];

  constructor(private announcementService: AnnouncementService) {}

  ngOnInit() {
    this.announcementService.getMessages('1').subscribe(m => this.messages = m);
  }
}
