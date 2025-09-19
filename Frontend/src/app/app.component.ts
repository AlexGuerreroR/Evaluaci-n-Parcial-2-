
import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
  <div class="container">
    <h1>Sistema de Gestión de Hoteles — Angular 20</h1>
    <nav>
      <a class="nav" routerLink="/habitaciones">Habitaciones</a>
      <a class="nav" routerLink="/huespedes">Huéspedes</a>
      <a class="nav" routerLink="/reservas">Reservas</a>
    </nav>
    <router-outlet></router-outlet>
  </div>`
})
export class AppComponent {}
