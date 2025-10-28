// Clase Producto
export class Producto {
    constructor(id, nombre, precio, categoria) {
        this.id = id;
        this.nombre = nombre;
        // Se asegura que el precio sea un número y positivo
        this.precio = parseFloat(precio); 
        this.categoria = categoria;

        if (isNaN(this.precio) || this.precio <= 0) {
            throw new Error(`Precio inválido para el producto ${nombre}.`);
        }
    }

    // Método para formatear el precio a 2 decimales
    precioFormateado() {
        return `$${this.precio.toFixed(2)}`;
    }

    // Método para mostrar información detallada
    obtenerInfoCompleta() {
        return `ID: ${this.id} | Nombre: ${this.nombre} | Precio: ${this.precioFormateado()} | Categoría: ${this.categoria}`;
    }

    // Requisito: Método toJSON (para serialización, aunque no se usa en memoria, se incluye por estructura)
    toJSON() {
        return { id: this.id, nombre: this.nombre, precio: this.precio, categoria: this.categoria };
    }
}
