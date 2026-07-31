import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="home-container">
      <h2>Bienvenido, {{ authService.currentUser()?.username }}</h2>
      <p>Roles: {{ authService.currentUser()?.roles?.join(', ') }}</p>
      <p>Desde aquí vamos a navegar a Productos, Categorías y Usuarios (próximos pasos).</p>
    </div>
  `
})
export class HomeComponent {
  constructor(public authService: AuthService) {}
}
