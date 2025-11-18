// src/app/components/kanban-board/kanban-board.component.ts

import { Component, Input, Output, EventEmitter, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Tarea } from '../../Models/tarea.model'; // Ajusta la ruta si es necesario
import { TaskCardComponent } from '../task-card/task-card'; // Importamos la tarjeta que ya tenemos

// --- ¡IMPORTACIONES CLAVE PARA DRAG & DROP! ---
import { 
  DragDropModule, 
  CdkDragDrop, 
  moveItemInArray, 
  transferArrayItem 
} from '@angular/cdk/drag-drop';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faClock, faSpinner, faCheckDouble } from '@fortawesome/free-solid-svg-icons';

// Definimos el tipo de evento que emitiremos
export interface TareaDropEvent {
  tarea: Tarea;
  nuevoEstado: 'Pendiente' | 'En Progreso' | 'Completada';
}

@Component({
  selector: 'app-kanban-board',
  standalone: true,
  imports: [
    CommonModule,
    TaskCardComponent,
    DragDropModule, // Importar el módulo de Drag & Drop
    FontAwesomeModule
  ],
  templateUrl: './kanban-board.html',
  styleUrls: ['./kanban-board.css']
})
export class KanbanBoardComponent implements OnChanges {
  @Input() tareas: Tarea[] = [];
  
  // Emite el evento cuando una tarea cambia de columna
  @Output() estadoActualizado = new EventEmitter<TareaDropEvent>();
  
  // Emite los eventos de las tarjetas para que el dashboard los maneje
  @Output() editarTarea = new EventEmitter<Tarea>();
  @Output() eliminarTarea = new EventEmitter<string>();

  // Columnas para el Kanban
  pendientes: Tarea[] = [];
  enProgreso: Tarea[] = [];
  completadas: Tarea[] = [];

  // Iconos para las columnas
  faClock = faClock;
  faSpinner = faSpinner;
  faCheckDouble = faCheckDouble;

  constructor() {}

  // Este método se dispara cada vez que el @Input() de 'tareas' cambia
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tareas']) {
      this.distribuirTareas();
    }
  }

  // Separa la lista única de tareas en las 3 columnas
  distribuirTareas(): void {
    this.pendientes = this.tareas.filter(t => t.estado === 'Pendiente');
    this.enProgreso = this.tareas.filter(t => t.estado === 'En Progreso');
    this.completadas = this.tareas.filter(t => t.estado === 'Completada');
  }

  // ¡LA MAGIA DEL DRAG & DROP!
  // Este método se llama cuando sueltas una tarjeta
  onDrop(event: CdkDragDrop<Tarea[]>): void {
    if (event.previousContainer === event.container) {
      // 1. Mover dentro de la misma columna (reordenar)
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // 2. Mover a una columna diferente
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      // 3. Emitir el evento de cambio de estado
      const tareaMovida = event.container.data[event.currentIndex];
      const nuevoEstado = event.container.id as 'Pendiente' | 'En Progreso' | 'Completada';
      
      // Emitimos el evento para que el Dashboard lo guarde en Firebase
      this.estadoActualizado.emit({ tarea: tareaMovida, nuevoEstado: nuevoEstado });
    }
  }
}