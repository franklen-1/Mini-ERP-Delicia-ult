// Clases Tienda y TiendaOnline
import { Catalogo } from '../domain/Catalogo.js';
import { Carrito } from '../domain/Carrito.js';
import { Cliente } from '../domain/Cliente.js';

export class Tienda {
    constructor(nombre, catalogoInicial = new Catalogo()) {
        this.nombre = nombre;
        this.catalogo = catalogoInicial; 
        this.carrito = new Carrito();     
        this.ventas = [];                 // Requisito: ItemCarrito[] (ventas históricas)
    }

    agregarProducto(producto) {
        this.catalogo.agregar(producto);
    }

    agregarAlCarritoPorId(id, cantidad) {
        const prod = this.catalogo.buscarPorId(id);
        if (prod) {
            this.carrito.agregar(prod, cantidad);
        } else {
            console.error(`Producto con ID ${id} no encontrado en el catálogo.`);
        }
    }

    // Requisito: finalizarCompra(cliente)
    finalizarCompra(cliente) {
        const itemsComprados = this.carrito.items();
        const totalPagar = this.carrito.total();

        if (itemsComprados.length === 0) {
            console.error("El carrito está vacío. No se puede finalizar la compra.");
            return null;
        }

        // 1. Almacenar la venta histórica (copia de los ítems)
        this.ventas.push(...itemsComprados.map(item => ({ ...item }))); 

        // 2. Agregar al historial del cliente
        cliente.agregarCompra(itemsComprados);

        // 3. Vaciar el carrito
        this.carrito.vaciar();

        console.log(`\n Compra finalizada con éxito para ${cliente.nombre}.`);
        return totalPagar;
    }
}

// Requisito: TiendaOnline (hereda de Tienda – polimorfismo)
export class TiendaOnline extends Tienda {
    // Método adicional
    calcularEnvio(distanciaKm) {
        // Lógica de ejemplo: $5 base + $0.5 por km. Mínimo $5.
        const costo = 5 + Math.max(0, distanciaKm * 0.5);
        return costo;
    }

    // Requisito: Sobreescribe finalizarCompra() para sumar envío
    finalizarCompra(cliente, distanciaKm = 10) {
        const itemsComprados = this.carrito.items();
        if (itemsComprados.length === 0) {
             console.error("El carrito está vacío. No se puede finalizar la compra.");
             return null;
        }
        
        // 1. Ejecutar la lógica de la Tienda base (almacenar, historial, vaciar)
        const totalBase = super.finalizarCompra(cliente);
        
        if (totalBase !== null) {
            const costoEnvio = this.calcularEnvio(distanciaKm);
            const totalConEnvio = totalBase + costoEnvio;

            console.log(`\nResumen de Envío y Pago:`);
            console.log(`  Subtotal de Productos: $${totalBase.toFixed(2)}`);
            console.log(`  Costo de Envío (${distanciaKm}km): $${costoEnvio.toFixed(2)}`);
            console.log(`TOTAL FINAL (con envío): $${totalConEnvio.toFixed(2)}`);
            return totalConEnvio;
        }
        return null;
    }
}
