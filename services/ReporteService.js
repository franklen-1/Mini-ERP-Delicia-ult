// ReporteService
// Responsabilidad: Generar y mostrar reportes estadísticos.

export class ReporteService {
    // Requisito G: Top 3 productos más caros
    static topMasCaros(catalogo, n = 3) {
        console.log(`\n--- TOP ${n} PRODUCTOS MÁS CAROS ---`);
        const top = catalogo.topMasCaros(n);
        
        if (top.length === 0) {
            console.log("El catálogo está vacío.");
            return;
        }
        
        top.forEach((prod, index) => {
            console.log(`${index + 1}. ${prod.nombre.padEnd(30)} | Precio: ${prod.precioFormateado()}`);
        });
        console.log(`-----------------------------------\n`);
    }

    // Requisito G: Más vendidos en la sesión (histórico)
    static masVendidos(ventas) {
        console.log(`\n--- PRODUCTOS MÁS VENDIDOS (Histórico Acumulado) ---`);
        const conteo = new Map();

        ventas.forEach(item => {
            const id = item.producto.id;
            const nombre = item.producto.nombre;
            
            if (conteo.has(id)) {
                conteo.get(id).cantidad += item.cantidad;
            } else {
                conteo.set(id, { nombre, cantidad: item.cantidad });
            }
        });

        const ranking = Array.from(conteo.values())
            .sort((a, b) => b.cantidad - a.cantidad)
            .slice(0, 5); // Muestra el Top 5 general

        if (ranking.length === 0) {
            console.log("Aún no se han registrado ventas.");
            return;
        }

        ranking.forEach((item, index) => {
            console.log(`${index + 1}. ${item.nombre.padEnd(30)} | Total Vendido: ${item.cantidad} unidades`);
        });
        console.log(`------------------------------------------------------\n`);
    }

    // Requisito G: Resumen del carrito actual
    static resumenCarrito(carrito) {
        const subtotal = carrito.subtotal().toFixed(2);
        const descuento = carrito.descuentoEscalonado().toFixed(2);
        const igv = carrito.igv().toFixed(2);
        const total = carrito.total().toFixed(2);
        const totalItems = carrito.totalCantidadItems();

        console.log(`\n--- RESUMEN DEL CARRITO ---`);
        console.log(`Total de Items Únicos: ${carrito.items().length}`);
        console.log(`Cantidad total de unidades: ${totalItems}`);
        console.log(`Monto acumulado (Subtotal): S/${subtotal}`);
        console.log(`Descuento aplicado: -S/${descuento}`);
        console.log(`IGV (18%): +S/${igv}`);
        console.log(`TOTAL FINAL ESTIMADO: S/${total}`);
        console.log(`---------------------------\n`);
    }
}
