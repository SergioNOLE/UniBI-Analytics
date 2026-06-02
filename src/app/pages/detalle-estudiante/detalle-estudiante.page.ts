import { Component, OnInit } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonButton, IonIcon, IonBackButton
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline, alertCircleOutline, schoolOutline,
  cashOutline, heartOutline, checkmarkCircleOutline
} from 'ionicons/icons';
import { Firestore, doc, getDoc } from '@angular/fire/firestore';

@Component({
  selector: 'app-detalle-estudiante',
  templateUrl: './detalle-estudiante.page.html',
  styleUrls: ['./detalle-estudiante.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonButton, IonIcon, IonBackButton, CommonModule
  ]
})
export class DetalleEstudiantePage implements OnInit {

  estudiante: any = null;

  intervenciones: any[] = [
    { icono: 'school-outline', titulo: 'Tutoría académica', descripcion: 'Asignar tutor para refuerzo en cursos críticos', color: 'blue' },
    { icono: 'cash-outline', titulo: 'Apoyo económico', descripcion: 'Derivar a bienestar para evaluación de beca', color: 'green' },
    { icono: 'heart-outline', titulo: 'Soporte emocional', descripcion: 'Cita con psicólogo del departamento', color: 'purple' },
  ];

  constructor(
    private route: ActivatedRoute,
    private firestore: Firestore
  ) {
    addIcons({
      arrowBackOutline, alertCircleOutline, schoolOutline,
      cashOutline, heartOutline, checkmarkCircleOutline
    });
  }

  async ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const ref = doc(this.firestore, 'alertas', id);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        this.estudiante = snap.data();
      }
    }
  }

  getScoreColor(): string {
    if (!this.estudiante) return '';
    if (this.estudiante.score >= 70) return '#E24B4A';
    if (this.estudiante.score >= 50) return '#EF9F27';
    return '#4caf82';
  }

  getScoreLabel(): string {
    if (!this.estudiante) return '';
    if (this.estudiante.score >= 70) return 'Riesgo Alto';
    if (this.estudiante.score >= 50) return 'Riesgo Medio';
    return 'Riesgo Bajo';
  }
}