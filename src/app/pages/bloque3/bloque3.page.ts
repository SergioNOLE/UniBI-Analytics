import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { filterOutline, downloadOutline, shuffleOutline, cloudUploadOutline, shieldCheckmarkOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque3',
  templateUrl: './bloque3.page.html',
  styleUrls: ['./bloque3.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon]
})
export class Bloque3Page {
  constructor() {
    addIcons({ filterOutline, downloadOutline, shuffleOutline, cloudUploadOutline, shieldCheckmarkOutline });
  }
}