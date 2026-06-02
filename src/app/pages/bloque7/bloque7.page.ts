import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { downloadOutline, phonePortraitOutline, desktopOutline, barChartOutline, informationCircleOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque7',
  templateUrl: './bloque7.page.html',
  styleUrls: ['./bloque7.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon]
})
export class Bloque7Page {

  constructor() {
    addIcons({ downloadOutline, phonePortraitOutline, desktopOutline, barChartOutline, informationCircleOutline });
  }

  descargarPowerBI() {
  window.open(
    'https://drive.google.com/uc?export=download&id=1wSTya9Yq55fSM2u0MIR6bH8U3jyQizan',
    '_blank'
  );
}
}