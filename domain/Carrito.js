
import { Producto } from './Producto.js';
import { ItemCarrito } from './ItemCarrito.js';

export class Carrito {
    #items = []; // Requisito: Atributo privado

    items() {
        // Devuelve una copia para mantener el encapsulamiento
        return [...this.#items]; 
    }

   
    totalCantidadItems() {
        return this.#items.reduce((acc, item) => acc + item.cantidad, 0);
    }
    
    agregar(producto, cantidad) {
        if (!(producto instanceof Producto)) return console.error("Error: Debe ser una instancia de Producto.");
        
       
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
        
        return this.#items.reduce((acc, item) => acc + item.subtotal(), 0);
    }

    descuentoEscalonado() {
        const sub = this.subtotal();
        let porcentaje = 0;

        if (sub >= 100) {
            porcentaje = 0.15; 
        } else if (sub >= 50) {
            porcentaje = 0.10; 
        } else if (sub >= 20) {
            porcentaje = 0.05;
        } 

        return sub * porcentaje;
    }


    igv() {
        const subtotalConDesc = this.subtotal() - this.descuentoEscalonado();
   
        return subtotalConDesc * 0.18; 
    }

    total() {
        return (this.subtotal() - this.descuentoEscalonado() + this.igv());
    }
}
