import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  serverOutline, cloudOutline, documentTextOutline,
  peopleOutline, wifiOutline, desktopOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-bloque1',
  templateUrl: './bloque1.page.html',
  styleUrls: ['./bloque1.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon]
})
export class Bloque1Page {
  constructor() {
    addIcons({ serverOutline, cloudOutline, documentTextOutline, peopleOutline, wifiOutline, desktopOutline });
  }
}