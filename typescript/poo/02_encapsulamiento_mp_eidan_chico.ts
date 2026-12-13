class InventarioVehiculos {
    private cantidad: number;

    constructor(
        cantidadInicial: number,
        private readonly capacidadMaxima: number,
    ) {
        if (
            !Number.isFinite(cantidadInicial) ||
            !Number.isFinite(capacidadMaxima) ||
            cantidadInicial < 0 ||
            capacidadMaxima <= 0 ||
            cantidadInicial > capacidadMaxima
        ) {
            throw new Error("Configuración de inventario inválida.");
        }
        this.cantidad = cantidadInicial;
    }

    obtenerCantidad(): number {
        return this.cantidad;
    }

    recibirVehiculos(cantidad: number): void {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad recibida debe ser un entero positivo.");
        }
        if (this.cantidad + cantidad > this.capacidadMaxima) {
            throw new Error("La recepción supera la capacidad del inventario.");
        }
        this.cantidad += cantidad;
    }

    venderVehiculos(cantidad: number): void {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new Error("La cantidad vendida debe ser un entero positivo.");
        }
        if (cantidad > this.cantidad) {
            throw new Error("No hay suficientes vehículos disponibles.");
        }
        this.cantidad -= cantidad;
    }
}

const inventario = new InventarioVehiculos(10, 15);

try {
    inventario.recibirVehiculos(3);
    inventario.venderVehiculos(2);
    console.log("Vehículos disponibles:", inventario.obtenerCantidad());
} catch (error) {
    console.error("No se pudo actualizar el inventario:", error);
}
