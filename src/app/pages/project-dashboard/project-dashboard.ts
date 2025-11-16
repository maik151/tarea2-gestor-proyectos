
import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core'; 
import { isPlatformBrowser, AsyncPipe } from '@angular/common'; 
import { Observable, of } from 'rxjs'; 
import { Tarea } from '../../Models/tarea.model';
import { Firebase } from '../../services/firebase';
import { TaskFormComponent } from '../../components/task-form/task-form';
import { TaskListComponent } from '../../components/task-list/task-list';
@Component({
  selector: 'app-project-dashboard',
  standalone: true,
  imports: [TaskFormComponent, TaskListComponent, AsyncPipe],
  templateUrl: './project-dashboard.html',
  styleUrls: ['./project-dashboard.css']
})
export class ProjectDashboardComponent implements OnInit { 
  tareas$!: Observable<Tarea[]>; 
  tareaActual: Tarea | null = null;
  private firebaseService: Firebase;
  private platformId: Object;
  constructor(
    firebaseService: Firebase,
    @Inject(PLATFORM_ID) platformId: Object 
  ) {
    this.firebaseService = firebaseService;
    this.platformId = platformId; 
  }
  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.tareas$ = this.firebaseService.getTareas();
    } else {
      this.tareas$ = of([]); 
    }
  }
  onGuardar(tarea: Tarea): void {
    if (tarea.id) {
      const id = tarea.id;
      this.firebaseService.updateTarea(id, tarea);
    } else {
      this.firebaseService.createTarea(tarea);
    }
    this.tareaActual = null;
  }
  onEditar(tarea: Tarea): void {
    this.tareaActual = tarea;
  }
  onEliminar(id: string): void {
    this.firebaseService.deleteTarea(id);
  }
}