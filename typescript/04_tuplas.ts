type Coordemadas = [number, number];
const coordenadas: Coordemadas = [10, 20];
console.log(`Coordenadas: ${coordenadas}`);

// Acceso a elementos de la tupla
console.log("x:", coordenadas[0]);
console.log("y:", coordenadas[1]);

// Modificación de elementos de la tupla
coordenadas[0] = 30;
coordenadas[1] = 40;
console.log(`Coordenadas modificadas: ${coordenadas}`);

// longitud de la tupla
console.log(`Longitud de la tupla: ${coordenadas.length}`);

type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log(`Color RGB: ${color}`);

// Acceso a elementos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

// Accediendo a los elementos de la tupla

console.log('Rojo:', color[0]);
console.log('Verde:', color[1]);
console.log('Azul:', color[2]);

const a : [string, number] = ["Edad", 1];
console.log(`Tupla a: ${a}`);

// Accediendo a los elementos de la tupla

console.log('Etiqueta:', a[0]);
console.log('Valor:', a[1]);

// Modificación de elementos de la tupla
a[0] = "Altura";
a[1] = 1.75;
console.log(`Tupla a modificada: ${a}`);

const numeroA : number= 10;
const numeroB : number= 20;
const divisionResultado : [number, string] = [numeroB === 0 ? 0 : numeroA / numeroB, numeroB === 0 ? "Error: División por cero" : (numeroA % numeroB).toString()];
console.log(`Resultado de la división: ${divisionResultado[0]}, Resto: ${divisionResultado[1]}`);

const estado : string = numeroB === 0 ? "Error: División por cero" : "Exitoso";

if(estado === "Error: División por cero") {
    console.log("No se puede realizar la división por cero.");
} else {
    console.log(`Resultado de la división: ${divisionResultado[0]}, Resto: ${divisionResultado[1]}`);
}