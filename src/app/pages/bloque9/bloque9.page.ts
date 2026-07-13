import { Component } from '@angular/core';
import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonBackButton, IonIcon
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import { wifiOutline, cloudOutline, hardwareChipOutline, gitNetworkOutline } from 'ionicons/icons';

@Component({
  selector: 'app-bloque9',
  templateUrl: './bloque9.page.html',
  styleUrls: ['./bloque9.page.scss'],
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonIcon, CommonModule]
})
export class Bloque9Page {

  dispositivoIoT = {
    nombre: 'UniBI Analytics',
    problema: 'Deserción estudiantil universitaria por factores académicos, económicos y emocionales no detectados a tiempo',
    variable: 'Asistencia en tiempo real, actividad académica digital y bienestar estudiantil',
    dispositivo: 'Lector RFID + Smartwatch Biométrico',
    sensor: 'Sensor RFID de proximidad + Sensor de frecuencia cardíaca y estrés',
    frecuencia: 'Cada ingreso a aula + Cada 30 minutos (biométrico)'
  };

  flujoIoT = [
    { paso: '1', nombre: 'Dispositivo IoT', desc: 'Lector RFID en aulas + Smartwatch estudiantil', color: 'blue' },
    { paso: '2', nombre: 'Sensor', desc: 'Sensor RFID + Frecuencia cardíaca + Nivel de estrés', color: 'blue' },
    { paso: '3', nombre: 'Internet / WiFi', desc: 'Red universitaria WiFi 6 o 4G/5G como respaldo', color: 'teal' },
    { paso: '4', nombre: 'Servidor de Recepción', desc: 'Apache Kafka — recepción de streaming en tiempo real', color: 'amber' },
    { paso: '5', nombre: 'Base de Datos Operacional', desc: 'Firebase Firestore + Hadoop HDFS Data Lake', color: 'green' },
  ];

  arquitecturaBigData = [
    { capa: 'Dispositivos IoT', herramienta: 'RFID + Smartwatch + Cámara inteligente', color: 'blue' },
    { capa: 'Captura en tiempo real', herramienta: 'Apache Kafka — Streaming', color: 'teal' },
    { capa: 'Data Lake', herramienta: 'Hadoop HDFS — Almacenamiento masivo', color: 'green' },
    { capa: 'Procesamiento', herramienta: 'Apache Spark — Batch y Streaming', color: 'amber' },
    { capa: 'Data Warehouse', herramienta: 'Firebase Firestore + PostgreSQL', color: 'purple' },
    { capa: 'Dashboard BI', herramienta: 'Power BI + App Móvil UniBI Analytics', color: 'coral' },
    { capa: 'Predicciones IA', herramienta: 'Python + Scikit-Learn — Random Forest', color: 'indigo' },
  ];

  arquitecturaCloud = [
    { necesidad: 'Recepción IoT', servicio: 'Google Cloud IoT Core', tipo: 'PaaS', color: 'blue' },
    { necesidad: 'Almacenamiento masivo', servicio: 'Google Cloud Storage', tipo: 'IaaS', color: 'teal' },
    { necesidad: 'Data Lake', servicio: 'Google Cloud Storage + BigQuery', tipo: 'PaaS', color: 'green' },
    { necesidad: 'Procesamiento Big Data', servicio: 'Google Dataproc (Spark)', tipo: 'PaaS', color: 'amber' },
    { necesidad: 'Data Warehouse', servicio: 'Google BigQuery', tipo: 'PaaS', color: 'purple' },
    { necesidad: 'Dashboard BI', servicio: 'Google Looker Studio', tipo: 'SaaS', color: 'coral' },
    { necesidad: 'IA Predictiva', servicio: 'Google Vertex AI', tipo: 'PaaS', color: 'indigo' },
  ];

  constructor() {
    addIcons({ wifiOutline, cloudOutline, hardwareChipOutline, gitNetworkOutline });
  }
}