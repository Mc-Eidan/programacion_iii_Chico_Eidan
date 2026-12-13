const presupuesto: number = 24000;
const precioVehiculo: number = 22000;

let categoria: "Económico" | "Ajustado" | "Fuera de presupuesto";

if (precioVehiculo <= presupuesto * 0.75) {
    categoria = "Económico";
} else if (precioVehiculo <= presupuesto) {
    categoria = "Ajustado";
} else {
    categoria = "Fuera de presupuesto";
}

console.log(`Presupuesto: $${presupuesto}; categoría: ${categoria}`);

const enganche: number = 5000;
const estadoFinanciamiento =
    enganche >= precioVehiculo * 0.2 ? "Enganche suficiente" : "Se requiere un enganche mayor";
console.log(estadoFinanciamiento);

const sucursalPreferida: string | null = null;
const sucursal: string = sucursalPreferida ?? "Sucursal centro";
console.log("Sucursal para la visita:", sucursal);
