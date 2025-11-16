import { Routes } from '@angular/router';
import { ProjectDashboardComponent } from './pages/project-dashboard/project-dashboard';
export const routes: Routes = [
  {
    path: '', 
    component: ProjectDashboardComponent,
  },
  {
    path: '**', 
    redirectTo: '',
  }
];