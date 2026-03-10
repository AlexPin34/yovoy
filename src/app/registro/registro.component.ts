import { Component, OnInit } from '@angular/core';
import { IonButton, IonHeader, IonToolbar, IonAvatar, IonContent, IonList, IonItem, IonImg, IonInput, IonTitle } from "@ionic/angular/standalone";

@Component({
  selector: 'app-registro',
  templateUrl: './registro.component.html',
  styleUrls: ['./registro.component.scss'],
  imports: [IonTitle, IonInput, IonImg, IonItem, IonList, IonContent, IonAvatar, IonToolbar, IonHeader, IonButton],
})
export class RegistroComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
