import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CategoriaService } from '../../../core/services/categoria.service';
import { AuthService } from '../../../core/services/auth.service';
import { Categoria } from '../../../core/models/categoria.model';

@Component({
  selector: 'app-categoria-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './categoria-list.component.html'
})
export class CategoriaListComponent implements OnInit {

  categorias: Categoria[] = [];
  loading = false;
  errorMsg = '';

  constructor(
    private categoriaService: CategoriaService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.cargar();
  }

  cargar(): void {
    this.loading = true;
    this.categoriaService.getAll().subscribe({
      next: (data) => {
        this.categorias = data;
        this.loading = false;
      },
      error: () => {
        this.errorMsg = 'No se pudieron cargar las categorías';
        this.loading = false;
      }
    });
  }

  eliminar(categoria: Categoria): void {
    if (!confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) {
      return;
    }
    this.categoriaService.delete(categoria.id!).subscribe({
      next: () => this.cargar(),
      error: () => alert('No se pudo eliminar la categoría')
    });
  }
}
