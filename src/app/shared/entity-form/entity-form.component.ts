import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CategoriaService } from '../../core/services/categoria.service';
import { ProductoService } from '../../core/services/producto.service';
import { Categoria } from '../../core/models/categoria.model';

type EntityType = 'producto' | 'categoria';

@Component({
  selector: 'app-entity-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './entity-form.component.html'
})
export class EntityFormComponent implements OnInit {

  entityType!: EntityType;
  entityId: number | null = null;
  isEditMode = false;

  categorias: Categoria[] = [];
  loading = false;
  errorMsg = '';

  form = this.fb.group({
    nombre: ['', Validators.required],
    descripcion: [''],
    precio: [0, [Validators.required, Validators.min(0)]],
    cantidadStock: [0, [Validators.required, Validators.min(0)]],
    categoriaId: [null as number | null, Validators.required]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private categoriaService: CategoriaService,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {
    this.entityType = this.route.snapshot.data['entityType'];
    const idParam = this.route.snapshot.paramMap.get('id');
    this.entityId = idParam ? Number(idParam) : null;
    this.isEditMode = this.entityId !== null;

    if (this.entityType === 'producto') {
      this.categoriaService.getAll().subscribe(data => this.categorias = data);
    } else {
      // Categoría no necesita los campos de producto
      this.form.get('precio')?.clearValidators();
      this.form.get('cantidadStock')?.clearValidators();
      this.form.get('categoriaId')?.clearValidators();
      this.form.get('precio')?.updateValueAndValidity();
      this.form.get('cantidadStock')?.updateValueAndValidity();
      this.form.get('categoriaId')?.updateValueAndValidity();
    }

    if (this.isEditMode) {
      this.cargarEntidad();
    }
  }

  private cargarEntidad(): void {
    this.loading = true;
    if (this.entityType === 'producto') {
      this.productoService.getById(this.entityId!).subscribe({
        next: (producto) => {
          this.form.patchValue({
            nombre: producto.nombre,
            descripcion: producto.descripcion,
            precio: producto.precio,
            cantidadStock: producto.cantidadStock,
            categoriaId: producto.categoria.id
          });
          this.loading = false;
        },
        error: () => {
          this.errorMsg = 'No se pudo cargar el producto';
          this.loading = false;
        }
      });
    } else {
      this.categoriaService.getById(this.entityId!).subscribe({
        next: (categoria) => {
          this.form.patchValue({
            nombre: categoria.nombre,
            descripcion: categoria.descripcion
          });
          this.loading = false;
        },
        error: () => {
          this.errorMsg = 'No se pudo cargar la categoría';
          this.loading = false;
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.errorMsg = '';
    const raw = this.form.getRawValue();

    if (this.entityType === 'producto') {
      const payload = {
        nombre: raw.nombre!,
        descripcion: raw.descripcion ?? '',
        precio: raw.precio!,
        cantidadStock: raw.cantidadStock!,
        categoriaId: raw.categoriaId!
      };
      const request$ = this.isEditMode
        ? this.productoService.update(this.entityId!, payload)
        : this.productoService.create(payload);

      request$.subscribe({
        next: () => this.router.navigate(['/productos']),
        error: () => {
          this.errorMsg = 'Ocurrió un error al guardar el producto';
          this.loading = false;
        }
      });
    } else {
      const payload: Categoria = {
        nombre: raw.nombre!,
        descripcion: raw.descripcion ?? ''
      };
      const request$ = this.isEditMode
        ? this.categoriaService.update(this.entityId!, payload)
        : this.categoriaService.create(payload);

      request$.subscribe({
        next: () => this.router.navigate(['/categorias']),
        error: () => {
          this.errorMsg = 'Ocurrió un error al guardar la categoría';
          this.loading = false;
        }
      });
    }
  }

  cancelar(): void {
    this.router.navigate([this.entityType === 'producto' ? '/productos' : '/categorias']);
  }
}
