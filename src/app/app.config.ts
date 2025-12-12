import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes), provideFirebaseApp(() => initializeApp({ projectId: "appdevpro-ebb3b", appId: "1:799504929380:web:dc1736e76240ccb42b8571", storageBucket: "appdevpro-ebb3b.firebasestorage.app", apiKey: "AIzaSyCFg1Qmm7hp1L_OAASWkbZncISrMlRoa0g", authDomain: "appdevpro-ebb3b.firebaseapp.com", messagingSenderId: "799504929380", measurementId: "G-MH2VT7MSHS"})), provideFirestore(() => getFirestore())
  ]
};
