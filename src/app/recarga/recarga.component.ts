import { Component, OnInit } from '@angular/core';
import { IonButton, IonItem, IonInput, IonList, IonContent, IonImg, IonHeader, IonToolbar, IonTitle, IonAvatar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-recarga',
  templateUrl: './recarga.component.html',
  styleUrls: ['./recarga.component.scss'],
  imports: [IonAvatar, IonTitle, IonToolbar, IonHeader, IonImg, IonContent, IonList, IonInput, IonItem, IonButton],
})
export class RecargaComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
