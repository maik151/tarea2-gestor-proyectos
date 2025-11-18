
export interface Tarea {
  id?: string;         
  descripcion: string;  
  proyecto: string;     
  asignadoA: string;    
  estado: 'Pendiente' | 'En Progreso' | 'Completada'; 
  
  prioridad: 'Alta' | 'Media' | 'Baja'; 
  
  fechaVencimiento: string; 
  
  
}
