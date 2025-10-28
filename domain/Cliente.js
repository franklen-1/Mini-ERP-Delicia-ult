
import { ItemCarrito } from './ItemCarrito.js';

export class Cliente {
    constructor(nombre) {
        this.nombre = nombre;
        this.historial = []; 
    }

    agregarCompra(items) {
        this.historial.push(...items); 
    }

    totalGastado() {
        // Calcula el total gastado en todas las compras 
        return this.historial.reduce((acc, item) => acc + item.subtotal(), 0);
    }
}
