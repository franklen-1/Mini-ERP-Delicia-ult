// Datos iniciales de catálogo
import { Producto } from '../domain/Producto.js';

// Requisito B: Mínimo 10 productos distribuidos en categorías
export const DELICIA_CATALOGO = [
    new Producto(1, 'Baguette Clásico', 2.50, 'Panadería'),
    new Producto(2, 'Croissant Mantequilla', 1.80, 'Panadería'),
    new Producto(3, 'Pan de Molde Integral', 7.50, 'Panadería'),
    
    new Producto(4, 'Torta Selva Negra', 35.00, 'Pastelería'), // Precio alto
    new Producto(5, 'Milhojas de Manjar', 4.50, 'Pastelería'),
    new Producto(6, 'Muffin de Vainilla', 2.90, 'Pastelería'),

    new Producto(7, 'Leche Fresca (Litro)', 4.00, 'Lácteos'),
    new Producto(8, 'Yogurt Griego (Tarro)', 3.20, 'Lácteos'),
    
    new Producto(9, 'Papas Fritas Onduladas', 2.00, 'Snacks'),
    new Producto(10, 'Bolsa de Maní Salado', 1.50, 'Snacks'),
    
    new Producto(11, 'Gaseosa Cola (600ml)', 2.80, 'Bebidas'),
    new Producto(12, 'Jugo de Naranja Natural', 5.50, 'Bebidas'),
];

