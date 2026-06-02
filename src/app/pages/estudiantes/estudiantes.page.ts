import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { notificationsOutline, ellipsisVerticalOutline, searchOutline } from 'ionicons/icons';
import { FirebaseService } from '../../services/firebase';
import { Firestore, collection, getDocs, setDoc, doc } from '@angular/fire/firestore';

@Component({
  selector: 'app-estudiantes',
  templateUrl: './estudiantes.page.html',
  styleUrls: ['./estudiantes.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonButton, IonIcon, CommonModule
  ]
})
export class EstudiantesPage implements OnInit {

  estudiantes: any[] = [];

  get totalRiesgo() { return this.estudiantes.filter(e => e.score >= 60).length; }
  get totalAtendidos() { return this.estudiantes.filter(e => e.atendido).length; }

  constructor(
    private firebaseService: FirebaseService,
    private firestore: Firestore
  ) {
    addIcons({ notificationsOutline, ellipsisVerticalOutline, searchOutline });
  }

  async ngOnInit() {
    await this.cargarDatosIniciales();
    this.firebaseService.getEstudiantes().subscribe(data => {
      this.estudiantes = data.sort((a, b) => b['score'] - a['score']);
    });
  }

  async cargarDatosIniciales() {
    const ref = collection(this.firestore, 'estudiantes');
    const snap = await getDocs(ref);
    if (snap.empty) {
      const datos = [
        { id: 'est-2241', nombre: 'Carlos M.', codigo: 'EST-2241', promedio: 8.2, asistencia: 61, score: 89, atendido: false },
        { id: 'est-1893', nombre: 'María L.', codigo: 'EST-1893', promedio: 9.1, asistencia: 55, score: 82, atendido: false },
        { id: 'est-3047', nombre: 'Juan P.', codigo: 'EST-3047', promedio: 10.5, asistencia: 70, score: 74, atendido: false },
        { id: 'est-2198', nombre: 'Ana R.', codigo: 'EST-2198', promedio: 11.2, asistencia: 78, score: 67, atendido: true },
        { id: 'est-1654', nombre: 'Luis T.', codigo: 'EST-1654', promedio: 12.0, asistencia: 82, score: 61, atendido: true },
        { id: 'est-2876', nombre: 'Sofia V.', codigo: 'EST-2876', promedio: 13.5, asistencia: 88, score: 42, atendido: true },
      ];
      for (const d of datos) {
        await setDoc(doc(this.firestore, 'estudiantes', d.id), d);
      }
    }
  }

  getScoreClass(score: number): string {
    if (score >= 70) return 'red';
    if (score >= 50) return 'amber';
    return 'green';
  }
}