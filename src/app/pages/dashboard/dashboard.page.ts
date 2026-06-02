import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { notificationsOutline, ellipsisVerticalOutline } from 'ionicons/icons';
import { FirebaseService } from '../../services/firebase';
import { Firestore, collection, getDocs, setDoc, doc } from '@angular/fire/firestore';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonButton, IonIcon, CommonModule
  ]
})
export class DashboardPage implements OnInit {

  kpis = {
    totalRiesgo: 1234,
    tasaDesercion: 14.2,
    tiempoRespuesta: 3.2,
    efectividadTutoria: 78.3
  };

  constructor(
    private firebaseService: FirebaseService,
    private firestore: Firestore
  ) {
    addIcons({ notificationsOutline, ellipsisVerticalOutline });
  }

  async ngOnInit() {
    await this.cargarDatosIniciales();
    this.firebaseService.getKpis().subscribe(data => {
      if (data.length > 0) {
        const k = data[0];
        this.kpis = {
          totalRiesgo: k['totalRiesgo'],
          tasaDesercion: k['tasaDesercion'],
          tiempoRespuesta: k['tiempoRespuesta'],
          efectividadTutoria: k['efectividadTutoria']
        };
      }
    });
  }

  async cargarDatosIniciales() {
    const ref = collection(this.firestore, 'kpis');
    const snap = await getDocs(ref);
    if (snap.empty) {
      await setDoc(doc(this.firestore, 'kpis', 'semestre-2026-1'), {
        totalRiesgo: 1234,
        tasaDesercion: 14.2,
        tiempoRespuesta: 3.2,
        efectividadTutoria: 78.3
      });
    }
  }
}