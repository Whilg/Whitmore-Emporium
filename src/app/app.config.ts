import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideAuth, getAuth } from '@angular/fire/auth';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyDEjMDqL4jPePZwTgIdlhw_V3p52A1LVik",
  authDomain: "whitmore-emporium.firebaseapp.com",
  projectId: "whitmore-emporium",
  storageBucket: "whitmore-emporium.firebasestorage.app",
  messagingSenderId: "473592727713",
  appId: "1:473592727713:web:18d9394d5046a7426fc8e0"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideFirebaseApp(() => initializeApp(firebaseConfig)),

    provideAuth(() => getAuth()),

    provideFirestore(() => getFirestore())
  ]
};
