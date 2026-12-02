const lecturaRadar : number[] = [1000, 2000, 3000, 4000, 5000];

let objetivosValidos : number = 0;
let objetivosEnAlcance : number = 0;
let lecturasIncorrectas : number = 0;

for (const distancia of lecturaRadar) {
    if(distancia < 0) {
        console.log(`Lectura incorrecta: ${distancia}`);
        lecturasIncorrectas++;
    } else if(distancia <= 3000) {
        objetivosEnAlcance++;
        console.log(`Objetivo en alcance: ${distancia}`);
    } else {
        objetivosValidos++;
        console.log(`Objetivo válido: ${distancia}`);
    }
}

console.log(`Total de objetivos válidos: ${objetivosValidos}`);
console.log(`Total de objetivos en alcance: ${objetivosEnAlcance}`);
console.log(`Total de lecturas incorrectas: ${lecturasIncorrectas}`);