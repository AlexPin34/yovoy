import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonAvatar, IonContent, IonList, IonItem, IonInput, IonImg, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-escanear',
  templateUrl: './escanear.component.html',
  styleUrls: ['./escanear.component.scss'],
  imports: [IonButton, IonImg, IonInput, IonItem, IonList, IonContent, IonAvatar, IonTitle, IonHeader, IonToolbar],
})
export class EscanearComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
