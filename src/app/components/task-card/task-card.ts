// src/app/components/task-card/task-card.ts

import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tarea } from '../../Models/tarea.model';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { CommonModule, NgClass } from '@angular/common';

// --- ¡CAMBIO AQUÍ! ---
// Importar los nuevos iconos
import { 
  faPen, 
  faTrash, 
  faCheckCircle, 
  faClock, 
  faSpinner,
  faFlag,           // Icono para Prioridad
  faCalendarAlt     // Icono para Fecha
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [FontAwesomeModule, CommonModule, NgClass],
  templateUrl: './task-card.html',
  styleUrls: ['./task-card.css']
})
export class TaskCardComponent {
  @Input() tarea!: Tarea;
  @Output() editar = new EventEmitter<void>();
  @Output() eliminar = new EventEmitter<void>();

  // Iconos
  faPen = faPen;
  faTrash = faTrash;
  faCheckCircle = faCheckCircle;
  faClock = faClock;
  faSpinner = faSpinner;
  
  // --- ¡CAMBIO AQUÍ! ---
  // Añadir los nuevos iconos a la clase
  faFlag = faFlag;
  faCalendarAlt = faCalendarAlt;
}