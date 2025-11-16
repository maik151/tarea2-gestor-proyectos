import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Tarea } from '../../Models/tarea.model';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {
  @Input() tareas: Tarea[] = [];
  @Output() editar = new EventEmitter<Tarea>(); 
  @Output() eliminar = new EventEmitter<string>(); 
}