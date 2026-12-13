function calcularPrecioTotal(precio: number, impuesto: number): number {
    return precio + precio * impuesto;
}

const totalCorolla = calcularPrecioTotal(18500, 0.12);
console.log(`Precio total con impuesto: $${totalCorolla.toFixed(2)}`);

function saludarCliente(nombre: string): string {
    return `Bienvenido a la concesionaria, ${nombre}.`;
}

console.log(saludarCliente("Eidan"));

const calcularDescuento = (precio: number, porcentaje: number = 0): number =>
    precio - precio * (porcentaje / 100);

console.log("Precio con descuento:", calcularDescuento(22000, 10));
console.log("Precio sin descuento:", calcularDescuento(22000));

function describirVehiculo(modelo: string, año?: number): string {
    return año === undefined ? modelo : `${modelo}, año ${año}`;
}

console.log(describirVehiculo("Civic", 2026));

function obtenerEstadoVenta(vendido: boolean): "Vendido" | "Disponible" {
    return vendido ? "Vendido" : "Disponible";
}

console.log("Estado:", obtenerEstadoVenta(false));
