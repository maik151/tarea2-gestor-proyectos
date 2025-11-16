import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; 
import { Tarea } from '../../Models/tarea.model';
import { CommonModule } from '@angular/common'; 
@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule], 
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent implements OnChanges {
  @Input() tareaParaEditar: Tarea | null = null;
  @Output() guardar = new EventEmitter<Tarea>();
  taskForm: FormGroup;
  proyectos = ['Proyecto Alpha', 'Proyecto Beta', 'Proyecto Gamma'];
  asignados = ['Ana', 'Luis', 'Admin', 'Sin Asignar'];
  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      id: [null],
      descripcion: ['', Validators.required], 
      proyecto: [this.proyectos[0], Validators.required],
      asignadoA: [this.asignados[0], Validators.required],
      completada: [false],
    });
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tareaParaEditar'] && this.tareaParaEditar) {
      this.taskForm.patchValue(this.tareaParaEditar);
    }
  }
  onGuardar(): void {
    if (this.taskForm.invalid) {
      return; 
    }
    this.guardar.emit(this.taskForm.value);
    this.taskForm.reset({
      proyecto: this.proyectos[0],
      asignadoA: this.asignados[0],
      completada: false
    });
  }
}