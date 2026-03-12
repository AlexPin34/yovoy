import { Component, OnInit } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonAvatar, IonContent, IonList, IonItem, IonInput, IonImg, IonButton } from "@ionic/angular/standalone";

@Component({
  selector: 'app-usuario',
  templateUrl: './usuario.component.html',
  styleUrls: ['./usuario.component.scss'],
  imports: [IonButton, IonImg, IonInput, IonItem, IonList, IonContent, IonAvatar, IonTitle, IonToolbar, IonHeader],
})
export class UsuarioComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
