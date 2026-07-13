import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { analyticsOutline, checkmarkCircleOutline, warningOutline, serverOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque8',
  templateUrl: './bloque8.page.html',
  styleUrls: ['./bloque8.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon, CommonModule]
})
export class Bloque8Page {

  vs = [
    { letra: 'V1', nombre: 'Volumen', nivel: 'Alto', color: 'red',
      evidencia: 'Más de 1,000 registros de estudiantes con 15+ variables cada uno. Datos históricos de múltiples ciclos académicos, registros LMS, notas, asistencia y pagos acumulados por semestre.' },
    { letra: 'V2', nombre: 'Velocidad', nivel: 'Medio', color: 'amber',
      evidencia: 'Actualización diaria de registros académicos y de asistencia. Los scores de riesgo se recalculan automáticamente con cada nueva carga de datos del ciclo.' },
    { letra: 'V3', nombre: 'Variedad', nivel: 'Alto', color: 'red',
      evidencia: 'Datos estructurados (notas, asistencia), semiestructurados (formularios web, LMS Moodle) y no estructurados (comentarios de foros, textos de evaluaciones).' },
    { letra: 'V4', nombre: 'Veracidad', nivel: 'Alto', color: 'red',
      evidencia: 'Filtros éticos y de calidad en el ETL: validación de nulos, detección de duplicados, anonimización y control de sesgos algorítmicos antes del entrenamiento.' },
    { letra: 'V5', nombre: 'Valor', nivel: 'Alto', color: 'red',
      evidencia: 'Predicción temprana de deserción con 91% de exactitud (Random Forest). Permite intervención oportuna reduciendo la tasa de abandono universitario.' },
    { letra: 'V6', nombre: 'Variabilidad', nivel: 'Medio', color: 'amber',
      evidencia: 'Los patrones de riesgo cambian por ciclo académico, modalidad (presencial/virtual) y contexto socioeconómico del estudiante a lo largo del tiempo.' },
    { letra: 'V7', nombre: 'Visualización', nivel: 'Alto', color: 'red',
      evidencia: 'Dashboard ejecutivo en Power BI y app móvil UniBI Analytics con KPIs en tiempo real, alertas tempranas, gráficos de riesgo por facultad y ranking de estudiantes.' },
  ];

  desafios = [
    { aspecto: 'Beneficio principal', desc: 'Identificar estudiantes en riesgo de deserción desde el primer mes del ciclo para intervención oportuna', color: 'green' },
    { aspecto: 'Decisiones mejoradas', desc: 'Asignación de tutorías, becas y apoyo psicológico basada en datos reales y no en intuición', color: 'green' },
    { aspecto: 'Datos más valiosos', desc: 'Promedio académico, porcentaje de asistencia, mora financiera y horas de uso del LMS', color: 'blue' },
    { aspecto: 'Riesgo de calidad', desc: 'Datos incompletos del sistema académico o registros mal ingresados por docentes', color: 'amber' },
    { aspecto: 'Riesgo de seguridad', desc: 'Exposición de datos personales sensibles de estudiantes menores de edad', color: 'amber' },
    { aspecto: 'Riesgo de integración', desc: 'Incompatibilidad entre el LMS Moodle y el sistema académico institucional', color: 'amber' },
    { aspecto: 'Riesgo de escalabilidad', desc: 'Crecimiento exponencial de datos con múltiples sedes y carreras simultáneas', color: 'red' },
    { aspecto: 'Estrategia de mitigación', desc: 'ETL con validación estricta, anonimización GDPR, API de integración y arquitectura Cloud escalable', color: 'purple' },
  ];

  arquitectura = [
    { capa: 'Fuentes de Datos', componentes: 'LMS Moodle, Sistema Académico, Bienestar Universitario, INEI, SUNEDU', color: 'blue' },
    { capa: 'Ingesta de Datos', componentes: 'Apache Kafka, Scripts Python ETL, API REST Institucional', color: 'teal' },
    { capa: 'Almacenamiento', componentes: 'Hadoop HDFS (Data Lake), Firebase Firestore (Data Warehouse)', color: 'green' },
    { capa: 'Procesamiento', componentes: 'Apache Spark (Batch), Python Pandas (Transformación)', color: 'amber' },
    { capa: 'Análisis', componentes: 'Scikit-Learn, Random Forest, Regresión Logística, K-Means', color: 'purple' },
    { capa: 'Visualización', componentes: 'Power BI Desktop, App Móvil UniBI Analytics (Ionic)', color: 'coral' },
    { capa: 'Toma de Decisiones', componentes: 'Alertas tempranas, Reportes ejecutivos, Intervención tutorial', color: 'indigo' },
  ];

  constructor() {
    addIcons({ analyticsOutline, checkmarkCircleOutline, warningOutline, serverOutline });
  }

  getNivelColor(nivel: string): string {
    if (nivel === 'Alto') return 'red';
    if (nivel === 'Medio') return 'amber';
    return 'green';
  }
}
