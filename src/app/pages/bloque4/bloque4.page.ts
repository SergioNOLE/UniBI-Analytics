import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { cubeOutline, gitNetworkOutline, keyOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque4',
  templateUrl: './bloque4.page.html',
  styleUrls: ['./bloque4.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon]
})
export class Bloque4Page {
  constructor() {
    addIcons({ cubeOutline, gitNetworkOutline, keyOutline });
  }
}