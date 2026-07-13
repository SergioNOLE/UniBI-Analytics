import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { barChartOutline, trendingUpOutline, globeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque10',
  templateUrl: './bloque10.page.html',
  styleUrls: ['./bloque10.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon, CommonModule]
})
export class Bloque10Page {

  kpis = [
    { nombre: 'Tasa de Ausentismo', formula: 'Inasistencias / Total clases × 100', frecuencia: 'Diario' },
    { nombre: 'Índice de Reprobados', formula: 'Evals desaprobadas / Total evals × 100', frecuencia: 'Mensual' },
    { nombre: 'Efectividad Tutorías', formula: 'Alumnos recuperados / Atendidos × 100', frecuencia: 'Por ciclo' },
  ];

  casosPredictivos = [
    { caso: 'Clasificación de riesgo de deserción', aprendizaje: 'Supervisado', algoritmo: 'Random Forest', exactitud: '91%', color: 'blue' },
    { caso: 'Predicción de abandono por ciclo', aprendizaje: 'Supervisado', algoritmo: 'Regresión Logística', exactitud: '83%', color: 'green' },
    { caso: 'Segmentación de perfiles estudiantiles', aprendizaje: 'No Supervisado', algoritmo: 'K-Means Clustering', exactitud: '78%', color: 'purple' },
  ];

  eventosWeb = [
    'Inicio de sesión en la app',
    'Navegación entre bloques de arquitectura',
    'Consulta de alertas de estudiantes',
    'Descarga del reporte Power BI',
    'Acceso al detalle de estudiante en riesgo',
  ];

  indicadoresWeb = [
    { indicador: 'Usuarios únicos', desc: 'Visitantes distintos por día' },
    { indicador: 'Tasa de rebote', desc: 'Sesiones con un solo clic' },
    { indicador: 'Tiempo de permanencia', desc: 'Minutos promedio por sesión' },
    { indicador: 'Páginas más visitadas', desc: 'Dashboard y Alertas como top' },
    { indicador: 'Dispositivos usados', desc: 'Móvil vs Desktop vs Tablet' },
  ];

  flujoDescriptivo = [
    { paso: 'Fuentes de Datos', detalle: 'Firebase Firestore, Sistema Académico, LMS Moodle', color: 'blue' },
    { paso: 'Google Sheets / CSV', detalle: 'Exportación de datos para análisis offline', color: 'teal' },
    { paso: 'Google Colab (ETL)', detalle: 'Limpieza, transformación y preparación de datos', color: 'green' },
    { paso: 'Data Warehouse', detalle: 'Firebase Firestore con modelo dimensional Kimball', color: 'amber' },
    { paso: 'Looker Studio', detalle: 'Visualización de tendencias e indicadores históricos', color: 'purple' },
    { paso: 'Dashboard Descriptivo', detalle: 'KPIs en tiempo real accesibles desde la app', color: 'coral' },
  ];

  constructor() {
    addIcons({ barChartOutline, trendingUpOutline, globeOutline });
  }
}