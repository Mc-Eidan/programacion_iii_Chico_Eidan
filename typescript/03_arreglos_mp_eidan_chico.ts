const precios: number[] = [18000, 22000, 19500];
const marcas: Array<string> = ["Toyota", "Honda", "Mazda"];
const disponibles: boolean[] = [true, false, true];

console.log("Precios:", precios);
console.log("Marcas:", marcas);
console.log("Disponibilidad:", disponibles);

console.log(`Primer precio: $${precios[0]}`);
console.log(`Segunda marca: ${marcas[1]}`);

precios[0] = 18500;
marcas.push("Nissan");
disponibles.pop();

console.log("Precios actualizados:", precios);
console.log("Marcas actualizadas:", marcas);
console.log("Cantidad de modelos:", marcas.length);

type Vehiculo = {
    id: number;
    modelo: string;
    precio: number;
};

const inventario: Vehiculo[] = [
    { id: 1, modelo: "Corolla", precio: 18500 },
    { id: 2, modelo: "Civic", precio: 22000 },
    { id: 3, modelo: "Mazda 3", precio: 19500 },
];

const vehiculosEconomicos = inventario.filter((vehiculo) => vehiculo.precio < 20000);
const nombresModelos = inventario.map((vehiculo) => vehiculo.modelo);

console.log("Vehículos con precio menor a $20,000:", vehiculosEconomicos);
console.log("Modelos en inventario:", nombresModelos);
