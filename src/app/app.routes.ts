import { Routes } from '@angular/router';
import { HomePage } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: HomePage,
    title: 'Nearo: see how near you are to your savings goal',
    data: {
      description:
        'Nearo is a savings app for the trip, the flat and the rainy day. A dial shows how far you have come and how little is left.',
    },
  },
  {
    path: 'app',
    loadComponent: () => import('./pages/try-app').then((m) => m.TryAppPage),
    title: 'Try the Nearo prototype',
    data: { description: 'Open the working prototype of the Nearo savings app and try the main screens.', bare: true },
  },
  {
    path: '404',
    loadComponent: () => import('./pages/not-found').then((m) => m.NotFoundPage),
    title: 'Page not found, Nearo',
    data: { description: 'This page does not exist.', hidden: true },
  },
  { path: '**', redirectTo: '404' },
];
