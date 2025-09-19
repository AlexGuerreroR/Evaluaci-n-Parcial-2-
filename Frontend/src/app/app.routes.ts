
import { Routes } from '@angular/router';
import { HabitacionesListComponent } from './components/habitaciones/habitaciones-list.component';
import { HuespedesListComponent } from './components/huespedes/huespedes-list.component';
import { ReservasListComponent } from './components/reservas/reservas-list.component';

export const routes: Routes = [
  { path: '', redirectTo: 'habitaciones', pathMatch: 'full' },
  { path: 'habitaciones', component: HabitacionesListComponent },
  { path: 'huespedes', component: HuespedesListComponent },
  { path: 'reservas', component: ReservasListComponent },
  { path: '**', redirectTo: 'habitaciones' }
];
