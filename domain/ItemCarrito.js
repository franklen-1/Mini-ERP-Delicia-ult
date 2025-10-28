// Clase ItemCarrito
import { Producto } from './Producto.js';

export class ItemCarrito {
    constructor(producto, cantidad) {
        if (!(producto instanceof Producto)) {
             throw new Error("ItemCarrito debe crearse con una instancia de Producto.");
        }
        // Requisito H: Validación de cantidad
        if (cantidad <= 0 || !Number.isInteger(cantidad)) {
            throw new Error("La cantidad debe ser un número entero mayor a cero.");
        }
        this.producto = producto; // Instancia de Producto
        this.cantidad = cantidad;
    }

    // Método para calcular el subtotal del ítem
    subtotal() {
        return this.producto.precio * this.cantidad;
    }
}
