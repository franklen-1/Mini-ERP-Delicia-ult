// app.js (Punto de entrada y MenuController)
// Orquesta el menú y la entrada/salida de usuario
import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

import { Cliente } from './domain/Cliente.js';
import { Tienda } from './core/Tienda.js';
import { TicketService } from './services/TicketService.js';
import { ReporteService } from './services/ReporteService.js';
import { DELICIA_CATALOGO } from './data/productos.js';

// Inicialización de la Interfaz de Línea de Comandos
const rl = readline.createInterface({ input, output });

// Inicialización de la Tienda y carga de catálogo
const tienda = new Tienda('Panadería Delicia');
DELICIA_CATALOGO.forEach(prod => tienda.agregarProducto(prod));

const clienteActual = new Cliente('Visitante'); // Cliente de prueba en memoria

// --- Helpers para validación y entrada (Requisito H) ---
async function promptValidInteger(promptMsg, allowZero = false) {
    let value = NaN;
    let inputStr;
    const min = allowZero ? 0 : 1;

    while (isNaN(value) || value < min) {
        inputStr = await rl.question(promptMsg);

        // Requisito H: Entradas vacías/nulas/incorrectas
        if (inputStr === null || inputStr.trim() === '') {
            console.error('Entrada vacía. Por favor, ingrese un valor.');
            continue;
        }
        
        value = parseInt(inputStr);

        if (isNaN(value)) {
            console.error('Entrada no numérica. Intente de nuevo.');
        } else if (value < min) {
            // Requisito H: Rechazar cantidades <= 0
            console.error(`La cantidad debe ser un número entero mayor o igual a ${min}.`);
        }
    }
    return value;
}


// --- MenuController Class ---
class MenuController {
    static async mostrarMenu(tiendaInstance, clienteInstance) {
        let salir = false;

        while (!salir) {
            console.log(`\n======================================================`);
            console.log(`         ${tiendaInstance.nombre.toUpperCase()} - GESTIÓN DE VENTAS`);
            console.log(`  Cliente: ${clienteInstance.nombre} | Ítems en carrito: ${tiendaInstance.carrito.items().length}`);
            console.log(`======================================================`);
            console.log('1. Registrar Venta (Agregar al Carrito)');
            console.log('2. Listar Productos del Catálogo');
            console.log('3. Buscar Producto por Nombre');
            console.log('4. Ver Carrito (Detalle y Gestión)');
            console.log('5. Calcular Total con Descuento e IGV');
            console.log('6. Finalizar Compra y Generar Ticket');
            console.log('7. Reportes Estadísticos');
            console.log('8. Salir');
            console.log('------------------------------------------------------');

            const opcion = await rl.question('Seleccione una opción (1-8): ');
            const opcionNum = parseInt(opcion.trim());

            if (isNaN(opcionNum) || opcionNum < 1 || opcionNum > 8) {
                // Requisito H: Opción incorrecta del menú
                console.error('Opción no válida, por favor intente nuevamente.');
                continue;
            }

            switch (opcionNum) {
                case 1:
                    await this.registrarVenta(tiendaInstance);
                    break;
                case 2:
                    // Llama a Catalogo.listar()
                    tiendaInstance.catalogo.listar().forEach(p => console.log(p.obtenerInfoCompleta()));
                    break;
                case 3:
                    await this.buscarProducto(tiendaInstance);
                    break;
                case 4:
                    await this.verCarrito(tiendaInstance);
                    break;
                case 5:
                    // Llama a ReporteService.resumenCarrito()
                    ReporteService.resumenCarrito(tiendaInstance.carrito);
                    break;
                case 6:
                    // Llama a TicketService y luego Tienda.finalizarCompra()
                    this.generarTicketYFinalizar(tiendaInstance, clienteInstance);
                    break;
                case 7:
                    await this.mostrarReportes(tiendaInstance);
                    break;
                case 8:
                    console.log('Gracias por usar el sistema Delicia. ¡Hasta pronto!');
                    salir = true;
                    rl.close();
                    break;
            }
        }
    }

    // Carrito de compra: Agregar por id o nombre (usa Catalogo)
    static async registrarVenta(tiendaInstance) {
        let continuar = true;
        while (continuar) {
            console.log('\n--- AGREGAR PRODUCTO AL CARRITO ---');
            const busqueda = await rl.question('Ingrese ID o NOMBRE del producto (o "fin" para terminar): ');
            
            if (busqueda.toLowerCase() === 'fin') {
                continuar = false;
                break;
            }

            if (busqueda.trim() === '') {
                 console.error('Entrada vacía.');
                 continue;
            }

            let productoSeleccionado = null;
            let resultadosBusqueda = [];

            // 1. Intentar resolver como ID
            const id = parseInt(busqueda);
            if (!isNaN(id)) {
                productoSeleccionado = tiendaInstance.catalogo.buscarPorId(id);
            }

            // 2. Si no se encontró por ID o la entrada era texto, intentar por NOMBRE
            if (!productoSeleccionado) {
                resultadosBusqueda = tiendaInstance.catalogo.buscarPorNombre(busqueda);
                
                if (resultadosBusqueda.length === 1) {
                    productoSeleccionado = resultadosBusqueda[0];
                } else if (resultadosBusqueda.length > 1) {
                    console.log(`Múltiples resultados para "${busqueda}". Por favor, afine la búsqueda o use el ID:`);
                    resultadosBusqueda.forEach(p => console.log(`[${p.id}] ${p.nombre} (${p.precioFormateado()})`));
                    
                    const idConfirm = await rl.question('Ingrese el ID del producto deseado para continuar: ');
                    productoSeleccionado = tiendaInstance.catalogo.buscarPorId(parseInt(idConfirm));
                }
            }

            if (!productoSeleccionado) {
                console.error(`Producto "${busqueda}" no encontrado en el catálogo.`);
                continue;
            }

            // MODIFICACIÓN: Mostrar el ID al seleccionar el producto.
            console.log(`-> Producto seleccionado: [ID: ${productoSeleccionado.id}] ${productoSeleccionado.nombre} (${productoSeleccionado.precioFormateado()})`);
            
            // Validación de cantidad numérica y > 0
            const cantidad = await promptValidInteger('Ingrese Cantidad: ');

            tiendaInstance.agregarAlCarritoPorId(productoSeleccionado.id, cantidad);
        }
    }

    static async buscarProducto(tiendaInstance) {
        const nombre = await rl.question('Ingrese el nombre o parte del nombre a buscar: ');
        if (nombre.trim() === '') {
             console.log('La búsqueda no puede estar vacía.');
             return;
        }
        
        // Llama a Catalogo.buscarPorNombre()
        const resultados = tiendaInstance.catalogo.buscarPorNombre(nombre);

        if (resultados.length > 0) {
            console.log(`\n--- ${resultados.length} Resultados de la Búsqueda ---`);
            // Muestra precio y categoría (Requisito F)
            resultados.forEach(p => console.log(`[${p.id}] ${p.nombre.padEnd(30)} | Precio: ${p.precioFormateado()} | Categoría: ${p.categoria}`));
        } else {
            console.log('Producto no encontrado.');
        }
    }

    // Carrito de compra: Visualizar, Eliminar ítem, Vaciar carrito
    static async verCarrito(tiendaInstance) {
        const carrito = tiendaInstance.carrito;
        if (carrito.items().length === 0) {
            console.log('El carrito está vacío.');
            return;
        }
        
        // Visualizar carrito con columnas (usa TicketService)
        TicketService.renderTicket(tiendaInstance, clienteActual);
        
        // Muestra el resumen del carrito actual
        ReporteService.resumenCarrito(carrito); 

        // Opciones de gestión del carrito
        const opcion = await rl.question('Desea [E]liminar un ítem, [V]aciar el carrito, o [C]ontinuar? (E/V/C): ');
        const choice = opcion.trim().toUpperCase();

        if (choice === 'E') {
            const idEliminarStr = await rl.question('Ingrese el ID del producto a eliminar: ');
            const idEliminar = parseInt(idEliminarStr);
            if (!isNaN(idEliminar)) {
                carrito.eliminarPorId(idEliminar);
            } else {
                console.error("ID ingresado no es válido.");
            }
        } else if (choice === 'V') {
            carrito.vaciar();
        }
    }

    static generarTicketYFinalizar(tiendaInstance, clienteInstance) {
        // Generar ticket (usa TicketService)
        TicketService.renderTicket(tiendaInstance, clienteInstance);
        
        // Finalizar la compra (usa Tienda.finalizarCompra)
        tiendaInstance.finalizarCompra(clienteInstance); 
    }

    static async mostrarReportes(tiendaInstance) {
        console.log('\n--- MENÚ DE REPORTES ---');
        console.log('1. Top 3 Productos Más Caros del Catálogo');
        console.log('2. Productos Más Vendidos (Histórico)');
        console.log('3. Resumen del Carrito Actual');
        console.log('4. Volver');

        const opcion = await rl.question('Seleccione un reporte: ');
        const opcionNum = parseInt(opcion.trim());
        
        switch(opcionNum) {
            case 1:
                // Requisito G: Top 3
                ReporteService.topMasCaros(tiendaInstance.catalogo, 3); 
                break;
            case 2:
                // Requisito G: Más vendidos
                ReporteService.masVendidos(tiendaInstance.ventas);
                break;
            case 3:
                // Requisito G: Resumen del carrito
                ReporteService.resumenCarrito(tiendaInstance.carrito);
                break;
            case 4:
                break; // Volver al menú principal
            default:
                console.error('Opción de reporte no válida.');
        }
    }
}

// Inicia la aplicación (Flujo de Uso)
MenuController.mostrarMenu(tienda, clienteActual);
