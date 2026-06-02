import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { hardwareChipOutline, checkmarkCircleOutline, trendingUpOutline, prismOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque5',
  templateUrl: './bloque5.page.html',
  styleUrls: ['./bloque5.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon, CommonModule]
})
export class Bloque5Page {

  modelos = [
    { nombre: 'Árbol de Decisión', tipo: 'Clasificación', exactitud: 87, color: 'amber', desc: 'Modelo de caja blanca que clasifica al estudiante en riesgo (1) o estable (0). Permite auditar las reglas de decisión de manera transparente.' },
    { nombre: 'Random Forest', tipo: 'Clasificación', exactitud: 91, color: 'blue', desc: 'Ensemble de múltiples árboles de decisión que mejora la precisión reduciendo el sobreajuste. Ideal para datos con alta variabilidad.' },
    { nombre: 'Regresión Logística', tipo: 'Clasificación', exactitud: 83, color: 'green', desc: 'Modelo probabilístico que estima la probabilidad de abandono entre 0% y 100%, permitiendo generar el Score de Riesgo.' },
    { nombre: 'K-Means Clustering', tipo: 'Segmentación', exactitud: 78, color: 'purple', desc: 'Agrupa estudiantes en perfiles ocultos de vulnerabilidad académica, financiera y emocional para intervenciones segmentadas.' },
  ];

  constructor() {
    addIcons({ hardwareChipOutline, checkmarkCircleOutline, trendingUpOutline, prismOutline });
  }

  getBarWidth(exactitud: number): string {
    return exactitud + '%';
  }
}