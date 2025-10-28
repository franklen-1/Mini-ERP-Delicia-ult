// Clase Cliente
import { ItemCarrito } from './ItemCarrito.js';

export class Cliente {
    constructor(nombre) {
        this.nombre = nombre;
        this.historial = []; // Requisito: ItemCarrito[]
    }

    // Almacena la compra finalizada
    agregarCompra(items) {
        this.historial.push(...items); 
    }

    totalGastado() {
        // Calcula el total gastado en todas las compras históricas
        return this.historial.reduce((acc, item) => acc + item.subtotal(), 0);
    }
}
