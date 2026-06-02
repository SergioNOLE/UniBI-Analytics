import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { analyticsOutline, trendingUpOutline, trendingDownOutline, removeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque6',
  templateUrl: './bloque6.page.html',
  styleUrls: ['./bloque6.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon, CommonModule]
})
export class Bloque6Page {

  kpis = [
    { num: 'KPI 1', nombre: 'Tasa de Ausentismo Crítico', meta: '≤ 30%', frecuencia: 'Semanal', color: 'red', formula: '(Inasistencias / Total clases) × 100' },
    { num: 'KPI 2', nombre: 'Índice de Asignaturas Reprobadas', meta: '≤ 25%', frecuencia: 'Mensual', color: 'amber', formula: '(Evals desaprobadas / Total evals) × 100' },
    { num: 'KPI 3', nombre: 'Porcentaje en Mora Financiera', meta: '≤ 20%', frecuencia: 'Mensual', color: 'amber', formula: '(Alumnos con cuotas vencidas / Total) × 100' },
    { num: 'KPI 4', nombre: 'Índice de Carga Académica Crítica', meta: '≤ 15%', frecuencia: 'Por ciclo', color: 'blue', formula: '(Alumnos con créditos críticos / Total) × 100' },
    { num: 'KPI 5', nombre: 'Índice de Retención Estudiantil', meta: '≥ 90%', frecuencia: 'Por ciclo', color: 'green', formula: '(Alumnos que continúan / Total matriculados) × 100' },
    { num: 'KPI 6', nombre: 'Efectividad de Tutorías', meta: '≥ 80%', frecuencia: 'Por ciclo', color: 'green', formula: '(Alumnos recuperados / Alumnos atendidos) × 100' },
  ];

  constructor() {
    addIcons({ analyticsOutline, trendingUpOutline, trendingDownOutline, removeOutline });
  }
}