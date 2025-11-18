// src/app/components/task-form/task-form.ts

import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { 
  FormBuilder, 
  FormGroup, 
  Validators, 
  ReactiveFormsModule,
  // --- ¡CAMBIO AQUÍ! ---
  // Importar para la validación custom
  AbstractControl, 
  ValidationErrors, 
  ValidatorFn 
} from '@angular/forms';
import { Tarea } from '../../Models/tarea.model';
import { CommonModule } from '@angular/common';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faSave, faPlus } from '@fortawesome/free-solid-svg-icons';




@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    CommonModule, 
    FontAwesomeModule
  ],
  templateUrl: './task-form.html',
  styleUrls: ['./task-form.css']
})
export class TaskFormComponent implements OnChanges {
  
  @Input() tareaParaEditar: Tarea | null = null;
  @Output() guardar = new EventEmitter<Tarea>();
  
  taskForm: FormGroup;

  proyectos = ['Proyecto Alpha', 'Proyecto Beta', 'Proyecto Gamma'];
  asignados = ['Ana', 'Luis', 'Admin', 'Sin Asignar'];

  faSave = faSave;
  faPlus = faPlus;

  constructor(private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      id: [null],
      descripcion: ['', Validators.required],
      proyecto: [this.proyectos[0], Validators.required],
      asignadoA: [this.asignados[0], Validators.required],
      
      // --- ¡CAMBIO AQUÍ! ---
      // Reemplazamos 'completada' por los nuevos campos
      estado: ['Pendiente', Validators.required],
      prioridad: ['Media', Validators.required],
      fechaVencimiento: [null, [Validators.required, this.fechaFuturaValidator()]]
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['tareaParaEditar'] && this.tareaParaEditar) {
      this.taskForm.patchValue(this.tareaParaEditar);
    }
  }

  onGuardar(): void {
    if (this.taskForm.invalid) {
      // Marcar todos los campos como "tocados" para mostrar errores
      this.taskForm.markAllAsTouched();
      return;
    }
    
    this.guardar.emit(this.taskForm.value);
    
    // --- ¡CAMBIO AQUÍ! ---
    // Actualizar el reseteo del formulario
    this.taskForm.reset({
      proyecto: this.proyectos[0],
      asignadoA: this.asignados[0],
      estado: 'Pendiente',
      prioridad: 'Media',
      fechaVencimiento: null
    });
  }

  // --- ¡NUEVA FUNCIÓN! ---
  // Validación custom para fechas
  fechaFuturaValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      if (!control.value) {
        return null; // Dejamos que Validators.required se encargue
      }

      // 'control.value' es 'yyyy-MM-dd'
      // Esto evita problemas de zona horaria
      const [year, month, day] = control.value.split('-').map(Number);
      const fechaInput = new Date(year, month - 1, day); // Mes es 0-indexado

      const hoy = new Date();
      hoy.setHours(0, 0, 0, 0); // Pone la hora de 'hoy' a las 00:00:00

      if (fechaInput < hoy) {
        return { fechaInvalida: true }; // Error si la fecha es pasada
      }
      
      return null; // Válido
    };
  }
}