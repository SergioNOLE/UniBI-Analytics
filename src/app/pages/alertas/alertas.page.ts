import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { addIcons } from 'ionicons';
import { notificationsOutline, ellipsisVerticalOutline } from 'ionicons/icons';
import { FirebaseService } from '../../services/firebase';
import { Firestore, collection, getDocs, setDoc, doc } from '@angular/fire/firestore';

@Component({
  selector: 'app-alertas',
  templateUrl: './alertas.page.html',
  styleUrls: ['./alertas.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonButton, IonIcon, CommonModule, RouterModule
  ]
})
export class AlertasPage implements OnInit {

  alertas: any[] = [];

  constructor(
    private firebaseService: FirebaseService,
    private firestore: Firestore,
    private router: Router
  ) {
    addIcons({ notificationsOutline, ellipsisVerticalOutline });
  }

  async ngOnInit() {
    await this.cargarDatosIniciales();
    this.firebaseService.getAlertas().subscribe(data => {
      this.alertas = data.sort((a, b) => b['score'] - a['score']);
    });
  }

  async cargarDatosIniciales() {
    const ref = collection(this.firestore, 'alertas');
    const snap = await getDocs(ref);
    if (snap.empty) {
      const datos = [
        { id: 'est-2241', nombre: 'Carlos Medina', codigo: 'EST-2241', carrera: 'Ing. Sistemas', ciclo: 4, score: 89, factor: 'Académico', nivel: 'alto' },
        { id: 'est-1893', nombre: 'María Lazo', codigo: 'EST-1893', carrera: 'Derecho', ciclo: 2, score: 82, factor: 'Económico', nivel: 'alto' },
        { id: 'est-3047', nombre: 'Juan Paredes', codigo: 'EST-3047', carrera: 'Administración', ciclo: 3, score: 74, factor: 'Emocional', nivel: 'alto' },
        { id: 'est-2198', nombre: 'Ana Ríos', codigo: 'EST-2198', carrera: 'Ing. Sistemas', ciclo: 5, score: 67, factor: 'Académico', nivel: 'medio' },
        { id: 'est-1654', nombre: 'Luis Torres', codigo: 'EST-1654', carrera: 'Educación', ciclo: 1, score: 61, factor: 'Económico', nivel: 'medio' },
      ];
      for (const d of datos) {
        await setDoc(doc(this.firestore, 'alertas', d.id), d);
      }
    }
  }

  verDetalle(id: string) {
    this.router.navigate(['/detalle-estudiante', id]);
  }

  getBorderClass(nivel: string): string {
    return nivel === 'alto' ? 'red-border' : 'amber-border';
  }

  getScoreClass(nivel: string): string {
    return nivel === 'alto' ? 'red' : 'amber';
  }

  getChipClass(nivel: string): string {
    return nivel === 'alto' ? 'red' : 'amber';
  }
}