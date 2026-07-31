import { Categoria } from './categoria.model';

// Lo que devuelve el backend al consultar productos (GET)
export interface ProductoResponse {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  cantidadStock: number;
  categoria: Categoria;
}

// Lo que el frontend envía al crear/actualizar (POST / PUT)
export interface ProductoRequest {
  nombre: string;
  descripcion?: string;
  precio: number;
  cantidadStock: number;
  categoriaId: number;
}
