import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { layersOutline, checkmarkCircleOutline, warningOutline, syncOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque2',
  templateUrl: './bloque2.page.html',
  styleUrls: ['./bloque2.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon]
})
export class Bloque2Page {
  constructor() {
    addIcons({ layersOutline, checkmarkCircleOutline, warningOutline, syncOutline });
  }
}