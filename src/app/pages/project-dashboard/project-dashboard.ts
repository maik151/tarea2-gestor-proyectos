// src/app/pages/project-dashboard/project-dashboard.component.ts
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core'; 
// --- ¡IMPORTANTE! Añadir CommonModule ---
import { isPlatformBrowser, AsyncPipe, CommonModule } from '@angular/common'; 
import { Observable, of } from 'rxjs';
import { Tarea } from '../../Models/tarea.model'; // Ajusta la ruta
import { Firebase } from '../../services/firebase'; // Ajusta la ruta
import { ToastrService } from 'ngx-toastr';

// Componentes
import { TaskFormComponent } from '../../components/task-form/task-form';
import { TaskListComponent } from '../../components/task-list/task-list';
import { StatCardComponent } from '../../components/stat-card/stat-card';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { KanbanBoardComponent, TareaDropEvent } from '../../components/kanban-board/kanban-board';
import { faList, faColumns } from '@fortawesome/free-solid-svg-icons';

import { 
  faTasks, faClock, faCheckDouble, faPlusCircle, faListCheck 
} from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-project-dashboard',
  standalone: true,
  imports: [
    TaskFormComponent, 
    TaskListComponent, 
    StatCardComponent,
    KanbanBoardComponent,
    AsyncPipe,
    FontAwesomeModule,
    CommonModule // <-- ¡AÑADIR ESTO ARREGLA LOS *ngIf!
  ],
  templateUrl: './project-dashboard.html',
  styleUrls: ['./project-dashboard.css']
})
export class ProjectDashboardComponent implements OnInit { 
  
  // ... (El resto de tu código .ts no necesita cambios, ya estaba bien)
  // ... (Pega el resto de tu archivo .ts aquí, desde tareas$! hasta el final)
  
  tareas$!: Observable<Tarea[]>; 
  tareaActual: Tarea | null = null;
  
  // KPIs
  totalTareas = 0;
  totalPendientes = 0;
  totalCompletadas = 0;

  // Iconos
  faTasks = faTasks;
  faClock = faClock;
  faCheckDouble = faCheckDouble;
  faPlusCircle = faPlusCircle;
  faListCheck = faListCheck;
  
  // --- ¡NUEVAS VARIABLES! ---
  faList = faList;
  faColumns = faColumns;
  vistaActual: 'lista' | 'kanban' = 'lista'; // Empezamos en modo 'lista'
  // --- --- --- --- --- ---

  private firebaseService: Firebase;
  private platformId: Object;
  private toastr: ToastrService;

  constructor(
    firebaseService: Firebase,
    @Inject(PLATFORM_ID) platformId: Object,
    toastr: ToastrService
  ) {
    this.firebaseService = firebaseService;
    this.platformId = platformId;
    this.toastr = toastr;
  }

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.tareas$ = this.firebaseService.getTareas();

      this.tareas$.subscribe(listaDeTareas => {
        this.totalTareas = listaDeTareas.length;
        this.totalCompletadas = listaDeTareas.filter(t => t.estado === 'Completada').length;
        this.totalPendientes = listaDeTareas.filter(t => t.estado !== 'Completada').length; // Arreglado
      });

    } else {
      this.tareas$ = of([]); 
    }
  }

  onGuardar(tarea: Tarea): void {
    if (!tarea.id) {
      tarea.estado = tarea.estado || 'Pendiente';
      tarea.prioridad = tarea.prioridad || 'Media';
    }

    if (tarea.id) {
      const id = tarea.id;
      this.firebaseService.updateTarea(id, tarea)
        .then(() => this.toastr.success('Tarea actualizada con éxito'))
        .catch(err => this.toastr.error('Error al actualizar', err.message));
    } else {
      this.firebaseService.createTarea(tarea)
        .then(() => this.toastr.success('Tarea creada con éxito'))
        .catch(err => this.toastr.error('Error al crear', err.message));
    }
    this.tareaActual = null;
  }

  onEditar(tarea: Tarea): void {
    this.tareaActual = tarea;
    this.toastr.info('Datos cargados en el formulario');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onEliminar(id: string): void {
    if (confirm('¿Estás seguro de que deseas eliminar esta tarea?')) {
      this.firebaseService.deleteTarea(id)
        .then(() => this.toastr.error('Tarea eliminada'))
        .catch(err => this.toastr.error('Error al eliminar', err.message));
    }
  }

  onEstadoActualizado(evento: TareaDropEvent): void {
    const { tarea, nuevoEstado } = evento;
    const tareaActualizada = { ...tarea, estado: nuevoEstado };

    this.firebaseService.updateTarea(tarea.id!, tareaActualizada)
      .then(() => {
        this.toastr.success(`Tarea movida a "${nuevoEstado}"`);
      })
      .catch(err => {
        this.toastr.error('Error al mover la tarea', err.message);
      });
  }
}