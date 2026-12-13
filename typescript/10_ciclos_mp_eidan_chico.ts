const kilometrajes: number[] = [12000, 45000, -1, 28000, 76000];

let kilometrajesValidos = 0;
let vehiculosDeBajoKilometraje = 0;
let lecturasIncorrectas = 0;

for (const kilometraje of kilometrajes) {
    if (kilometraje < 0) {
        console.log(`Lectura incorrecta: ${kilometraje}`);
        lecturasIncorrectas++;
    } else if (kilometraje <= 30000) {
        console.log(`Bajo kilometraje: ${kilometraje} km`);
        vehiculosDeBajoKilometraje++;
    } else {
        console.log(`Kilometraje registrado: ${kilometraje} km`);
        kilometrajesValidos++;
    }
}

console.log("Vehículos con kilometraje mayor a 30,000:", kilometrajesValidos);
console.log("Vehículos de bajo kilometraje:", vehiculosDeBajoKilometraje);
console.log("Lecturas incorrectas:", lecturasIncorrectas);

let intentos = 0;
while (intentos < 3) {
    console.log(`Intento ${intentos + 1}: verificando disponibilidad`);
    intentos++;
}
