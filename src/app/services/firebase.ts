import { Injectable } from '@angular/core';
import {
  Firestore, collection, collectionData,
  doc, setDoc, getDocs
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FirebaseService {

  constructor(private firestore: Firestore) {}

  // Obtener estudiantes
  getEstudiantes(): Observable<any[]> {
    const ref = collection(this.firestore, 'estudiantes');
    return collectionData(ref, { idField: 'id' });
  }

  // Obtener alertas
  getAlertas(): Observable<any[]> {
    const ref = collection(this.firestore, 'alertas');
    return collectionData(ref, { idField: 'id' });
  }

  // Obtener KPIs
  getKpis(): Observable<any[]> {
    const ref = collection(this.firestore, 'kpis');
    return collectionData(ref, { idField: 'id' });
  }
}