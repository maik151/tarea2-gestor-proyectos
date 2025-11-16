import { Injectable } from '@angular/core';
import { Tarea } from '../Models/tarea.model';
import {
  Firestore,
  collection,
  collectionData,
  doc,
  addDoc,
  updateDoc,
  deleteDoc,
  CollectionReference,
} from '@angular/fire/firestore';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class Firebase { 
  constructor(private firestore: Firestore) {}
  getTareas(): Observable<Tarea[]> {
    const tareasCollection = collection(this.firestore, 'tareas');
    return collectionData(tareasCollection, { idField: 'id' }) as Observable<Tarea[]>;
  }
  createTarea(tarea: Tarea): Promise<any> {
    const tareasCollection = collection(this.firestore, 'tareas');
    return addDoc(tareasCollection, tarea);
  }
  updateTarea(id: string, tarea: Partial<Tarea>): Promise<void> {
    const docRef = doc(this.firestore, `tareas/${id}`);
    return updateDoc(docRef, tarea);
  }
  deleteTarea(id: string): Promise<void> {
    const docRef = doc(this.firestore, `tareas/${id}`);
    return deleteDoc(docRef);
  }
}