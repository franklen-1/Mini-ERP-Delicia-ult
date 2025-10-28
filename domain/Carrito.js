// Clase Carrito
import { Producto } from './Producto.js';
import { ItemCarrito } from './ItemCarrito.js';

export class Carrito {
    #items = []; // Requisito: Atributo privado

    items() {
        // Devuelve una copia para mantener el encapsulamiento
        return [...this.#items]; 
    }

    // Requisito G: Resumen del carrito (cantidad total de ítems)
    totalCantidadItems() {
        return this.#items.reduce((acc, item) => acc + item.cantidad, 0);
    }
    
    agregar(producto, cantidad) {
        if (!(producto instanceof Producto)) return console.error("Error: Debe ser una instancia de Producto.");
        
        // El ItemCarrito se encarga de validar la cantidad > 0
        try {
            const itemExistente = this.#items.find(item => item.producto.id === producto.id);

            if (itemExistente) {
                itemExistente.cantidad += cantidad;
            } else {
                const newItem = new ItemCarrito(producto, cantidad);
                this.#items.push(newItem);
            }
            console.log(`${cantidad} x ${producto.nombre} agregados al carrito.`);
        } catch (error) {
            console.error(`Error al agregar: ${error.message}`);
        }
    }

    eliminarPorId(id) {
        const indice = this.#items.findIndex(item => item.producto.id === id);

        if (indice !== -1) {
            const nombre = this.#items[indice].producto.nombre;
            this.#items.splice(indice, 1);
            console.log(`Producto (ID: ${id}, ${nombre}) eliminado del carrito.`);
        } else {
            console.error(`Producto con ID ${id} no encontrado en el carrito.`);
        }
    }

    vaciar() {
        this.#items = [];
    }

    subtotal() {
        // Requisito D: Suma de ItemCarrito.subtotal()
        return this.#items.reduce((acc, item) => acc + item.subtotal(), 0);
    }

    // Requisito D: Descuento escalonado (sobre el subtotal)
    descuentoEscalonado() {
        const sub = this.subtotal();
        let porcentaje = 0;

        if (sub >= 100) {
            porcentaje = 0.15; // >= 100 → 15 %
        } else if (sub >= 50) {
            porcentaje = 0.10; // 50–99.99 → 10 %
        } else if (sub >= 20) {
            porcentaje = 0.05; // 20–49.99 → 5 %
        } // < 20 → 0 %

        return sub * porcentaje;
    }

    // Requisito D: IGV 18% aplicado después del descuento
    igv() {
        const subtotalConDesc = this.subtotal() - this.descuentoEscalonado();
        // IGV 18%
        return subtotalConDesc * 0.18; 
    }

    // Requisito D: Total = (Subtotal − Descuento) + IGV
    total() {
        return (this.subtotal() - this.descuentoEscalonado() + this.igv());
    }
}
