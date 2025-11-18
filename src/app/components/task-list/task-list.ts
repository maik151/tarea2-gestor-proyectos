// src/app/components/task-list/task-list.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tarea } from '../../Models/tarea.model';
import { CommonModule } from '@angular/common';
import { TaskCardComponent } from '../task-card/task-card'; // Importar
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faInbox } from '@fortawesome/free-solid-svg-icons'; // Importar

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TaskCardComponent, FontAwesomeModule], // Añadir
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css'] // Añadir
})
export class TaskListComponent {
  @Input() tareas: Tarea[] = [];
  @Output() editar = new EventEmitter<Tarea>();
  @Output() eliminar = new EventEmitter<string>();

  faInbox = faInbox;
}