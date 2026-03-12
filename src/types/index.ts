// ============================================
// TYPES: INTERFACES Y TIPOS
// ============================================

/**
 * INTERFACE PRINCIPAL
 * Representa un celular en el inventario de la tienda
 */
export interface Item {
  id: number;
  name: string; // Nombre del dispositivo
  brand: string; // Marca del celular
  model: string; // Modelo
  price: number; // Precio
  stock: number; // Cantidad disponible
  warranty: boolean; // Tiene garantía o no
}

/**
 * Interface para datos del formulario
 * (sin id porque se genera automáticamente)
 */
export interface FormData {
  name: string;
  brand: string;
  model: string;
  price: number;
  stock: number;
  warranty: boolean;
}