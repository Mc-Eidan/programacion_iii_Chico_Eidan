type Coordenadas = [number, number];
const ubicacionConcesionaria: Coordenadas = [10, 20];

console.log(`Ubicación: ${ubicacionConcesionaria}`);
console.log("Coordenada x:", ubicacionConcesionaria[0]);
console.log("Coordenada y:", ubicacionConcesionaria[1]);

ubicacionConcesionaria[0] = 15;
console.log("Ubicación actualizada:", ubicacionConcesionaria);

type FichaVehiculo = [string, number];
const vehiculo: FichaVehiculo = ["Corolla", 2026];

console.log(`Modelo: ${vehiculo[0]}, año: ${vehiculo[1]}`);
vehiculo[1] = 2025;
console.log("Año actualizado:", vehiculo[1]);

type ResultadoVenta = [boolean, string];

function registrarVenta(modelo: string, precio: number): ResultadoVenta {
    if (precio <= 0) {
        return [false, "El precio debe ser mayor que cero."];
    }

    return [true, `Venta registrada: ${modelo} por $${precio}.`];
}

const resultadoVenta = registrarVenta("Corolla", 18500);
console.log(resultadoVenta[1]);
