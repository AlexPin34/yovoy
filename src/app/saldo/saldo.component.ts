import { Component, OnInit } from '@angular/core';
import { IonButton, IonItem, IonInput, IonImg, IonContent, IonList, IonHeader, IonToolbar, IonTitle, IonAvatar } from "@ionic/angular/standalone";

@Component({
  selector: 'app-saldo',
  templateUrl: './saldo.component.html',
  styleUrls: ['./saldo.component.scss'],
  imports: [IonAvatar, IonTitle, IonToolbar, IonHeader, IonList, IonContent, IonImg, IonInput, IonItem, IonButton],
})
export class SaldoComponent  implements OnInit {

  constructor() { }

  ngOnInit() {}

}
