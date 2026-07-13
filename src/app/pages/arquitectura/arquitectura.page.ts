import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  notificationsOutline, ellipsisVerticalOutline, serverOutline,
  layersOutline, filterOutline, cubeOutline, hardwareChipOutline,
  analyticsOutline, phonePortraitOutline, chevronForwardOutline,
  cloudOutline, wifiOutline, barChartOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-arquitectura',
  templateUrl: './arquitectura.page.html',
  styleUrls: ['./arquitectura.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonButton, IonIcon]
})
export class ArquitecturaPage {
  constructor(private router: Router) {
    addIcons({
    notificationsOutline, ellipsisVerticalOutline, serverOutline,
    layersOutline, filterOutline, cubeOutline, hardwareChipOutline,
    analyticsOutline, phonePortraitOutline, chevronForwardOutline,
    cloudOutline, wifiOutline, barChartOutline
    });
  }

  irABloque(num: number) {
    this.router.navigate([`/bloque${num}`]);
  }
}