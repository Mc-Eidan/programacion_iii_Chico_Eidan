enum ColorVehiculo {
    Rojo = "Rojo",
    Blanco = "Blanco",
    Negro = "Negro",
}

enum EstadoInventario {
    Disponible = "Disponible",
    Vendido = "Vendido",
}

const colorElegido: ColorVehiculo = ColorVehiculo.Blanco;
const estadoActual: EstadoInventario = EstadoInventario.Disponible;

console.log("Color elegido:", colorElegido);
console.log("Estado del inventario:", estadoActual);

type Identificador = number | string;
const idNumerico: Identificador = 101;
const idTexto: Identificador = "AUTO-102";

console.log("Identificadores:", idNumerico, idTexto);

type CategoriaPrecio = "Económico" | "Estándar" | "Premium";
const categoria: CategoriaPrecio = "Estándar";
console.log("Categoría:", categoria);

type Calificacion = 1 | 2 | 3 | 4 | 5;
const calificacionCliente: Calificacion = 5;
console.log("Calificación del servicio:", calificacionCliente);
