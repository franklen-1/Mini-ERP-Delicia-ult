// Clase Catalogo
import { Producto } from './Producto.js';

export class Catalogo {
    // Requisito: Estructura interna con Map<number, Producto>
    #productos = new Map();

    agregar(producto) {
        if (!(producto instanceof Producto)) return console.error("Error: Solo se pueden agregar instancias de Producto al catálogo.");
        this.#productos.set(producto.id, producto);
    }

    listar() {
        return Array.from(this.#productos.values()); // Retorna un array de Productos
    }

    buscarPorId(id) {
        return this.#productos.get(id);
    }

    // Requisito F: Búsqueda por nombre sin distinguir mayúsculas/minúsculas
    buscarPorNombre(nombre) {
        const nombreBusqueda = nombre.toLowerCase();
        return this.listar().filter(producto =>
            producto.nombre.toLowerCase().includes(nombreBusqueda)
        );
    }

    // Requisito G: Top N productos más caros
    topMasCaros(n = 3) {
        return this.listar()
            .sort((a, b) => b.precio - a.precio) // Ordena descendente por precio
            .slice(0, n); 
    }
}
