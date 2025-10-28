// TicketService
// Responsabilidad: Formatear y renderizar el ticket final.
// No usa CHALK, pero sí el formateo de columnas.

// Se asume que Carrito está accesible o se pasa como argumento,
// ya que esta clase solo consume métodos de Carrito.

export class TicketService {
    static renderTicket(tienda, cliente) {
        const carrito = tienda.carrito;
        const items = carrito.items();

        if (items.length === 0) {
            console.log("No hay ítems en el carrito para generar un ticket.");
            return;
        }

        console.log(`\n======================================================`);
        console.log(`          TICKET DE VENTA - ${tienda.nombre}`);
        console.log(`======================================================`);
        console.log(`Cliente: ${cliente.nombre}`);
        console.log(`------------------------------------------------------`);
        
        // Encabezado de la tabla (ajuste manual de columnas)
        const header = ["PRODUCTO", "CANT.", "PRECIO U.", "SUBTOTAL"];
        console.log(`${header[0].padEnd(25)}${header[1].padEnd(8)}${header[2].padEnd(10)}${header[3].padStart(10)}`);
        console.log(`------------------------------------------------------`);

        items.forEach(item => {
            const nombre = item.producto.nombre.substring(0, 23).padEnd(25);
            const cantidad = String(item.cantidad).padEnd(8);
            const precio = item.producto.precio.toFixed(2).padEnd(10);
            const subtotal = item.subtotal().toFixed(2).padStart(10);
            console.log(`${nombre}${cantidad}${precio}${subtotal}`);
        });
        
        console.log(`------------------------------------------------------`);
        // Mostrar totales (Requisito D: Formatear a 2 decimales)
        const subtotal = carrito.subtotal().toFixed(2);
        const descuento = carrito.descuentoEscalonado().toFixed(2);
        const igv = carrito.igv().toFixed(2);
        const total = carrito.total().toFixed(2);

        console.log(`Subtotal:`.padEnd(40) + `S/${subtotal}`.padStart(10));
        console.log(`Descuento aplicado:`.padEnd(40) + `-S/${descuento}`.padStart(10));
        console.log(`IGV (18%):`.padEnd(40) + `+S/${igv}`.padStart(10));
        console.log(`TOTAL A PAGAR:`.padEnd(40) + `S/${total}`.padStart(10));
        console.log(`======================================================\n`);
    }
}
