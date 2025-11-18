import { ApplicationConfig, importProvidersFrom, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { routes } from './app.routes';

// Imports de Firebase
import { initializeApp, provideFirebaseApp, FirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { ToastrModule } from 'ngx-toastr';
// NO importamos 'environment'

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(
      ReactiveFormsModule,
      FontAwesomeModule, // Añadir Módulo de Font Awesome
      ToastrModule.forRoot({ // Configuración global de Toasts
        timeOut: 3000,
        positionClass: 'toast-top-right',
        preventDuplicates: true,
      })
    ),
    
    
    provideFirebaseApp(() => initializeApp({
      apiKey: "AIzaSyAcDyfasPrluAtLlMjIcy9hEeJDfdME830",
      authDomain: "gestor-proyectos-angular-32d39.firebaseapp.com",
      projectId: "gestor-proyectos-angular-32d39",
      storageBucket: "gestor-proyectos-angular-32d39.firebasestorage.app",
      messagingSenderId: "234928423576",
      appId: "1:234928423576:web:832e22d8b5c0eb537c86ed"
    })),
    
    provideFirestore(() => getFirestore(inject(FirebaseApp)))
  ]
};