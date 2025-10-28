
import { Producto } from './Producto.js';

export class Catalogo {
   
    #productos = new Map();

    agregar(producto) {
        if (!(producto instanceof Producto)) return console.error("Error: Solo se pueden agregar instancias de Producto al catálogo.");
        this.#productos.set(producto.id, producto);
    }

    listar() {
        return Array.from(this.#productos.values()); 
    }

    buscarPorId(id) {
        return this.#productos.get(id);
    }

    buscarPorNombre(nombre) {
        const nombreBusqueda = nombre.toLowerCase();
        return this.listar().filter(producto =>
            producto.nombre.toLowerCase().includes(nombreBusqueda)
        );
    }

    topMasCaros(n = 3) {
        return this.listar()
            .sort((a, b) => b.precio - a.precio) // Ordena descendente por precio
            .slice(0, n); 
    }
}
