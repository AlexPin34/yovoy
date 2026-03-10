import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonThumbnail, IonLabel, IonCardSubtitle, IonCard, IonCardHeader, IonCardTitle, IonList, IonCardContent, IonInput, IonButton, IonImg, IonAvatar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonAvatar, IonImg, IonButton, IonInput, IonHeader, IonToolbar, IonTitle, IonContent, IonItem, IonThumbnail, IonLabel, IonCardSubtitle, IonCard, IonCardHeader, IonCardTitle, IonList, IonCardContent],
})
export class HomePage {
  constructor() {}
}
