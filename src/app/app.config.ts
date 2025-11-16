import { ApplicationConfig, importProvidersFrom, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp, FirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    importProvidersFrom(ReactiveFormsModule),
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