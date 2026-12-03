const consumTotal = (lecturaSensor: number, recargaEnergia: number): number => {
  return lecturaSensor + recargaEnergia;
}

// ... (aquí van tal cual tus funciones saludar, calcularCuadrado, esPar,
// presentar, multiplicar, calcularPromedio, describirUsuario y
// obtenerEstadoProducto, que están bien)

let enegiaMazineger: number = 7000;
let enegiaInstituto: number = 5000;
const capacidaMaxima: number = 10000;
const resevaInstituto: number = 1000;

function recargarMazineger(cantidadSolicitada: number): string {
  if (!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
    return "Cantidad solicitada no válida. Debe ser un número entero positivo.";
  }
  if (cantidadSolicitada > enegiaInstituto - resevaInstituto) {
    const mensaje = `No se puede recargar la cantidad solicitada. El instituto no tiene suficiente energía de reserva ${resevaInstituto}.`;
    console.log(mensaje);
    return mensaje;
  }
  if (enegiaMazineger + cantidadSolicitada > capacidaMaxima) {
    const mensaje = "La recarga supera la capacidad máxima de Mazinger.";
    console.log(mensaje);
    return mensaje;
  }

  enegiaMazineger += cantidadSolicitada;
  enegiaInstituto -= cantidadSolicitada;
  console.log(`Energía total consumida: ${consumTotal(enegiaMazineger, enegiaInstituto)}`);
  const mensaje = `Recarga exitosa. Energía de Mazinger: ${enegiaMazineger}, Energía del Instituto: ${enegiaInstituto}`;
  console.log(mensaje);
  return mensaje;
}

recargarMazineger(3000); // Recarga exitosa. Mazinger: 10000, Instituto: 2000
recargarMazineger(5000); // No se puede recargar... reserva 1000.

console.table({ enegiaMazineger, enegiaInstituto });

function calcularPotencia(potencia: number, eficiencia: number, amplificador?: number): number {
  let potenciaFinal: number = potencia * eficiencia;
  if (amplificador !== undefined) {
    potenciaFinal *= amplificador;
  }
  return potenciaFinal;
}

const potenciaBase: number = 200;
const eficiencia1: number = 0.85;
const potenciaConAmplificador: number = calcularPotencia(potenciaBase, eficiencia1, 1.2);
console.log(`Potencia con amplificador: ${potenciaConAmplificador} kW`); // 204 kW
const potenciaSinAmplificador: number = calcularPotencia(potenciaBase, eficiencia1);
console.log(`Potencia sin amplificador: ${potenciaSinAmplificador} kW`); // 170 kW

function calcularDistanciaVuelo(
  energia: number, velocidad: number,
  consumoMinuto: number = 200, reserva: number = 2500): number {
  const energiaUtilizable: number = Math.max(0, energia - reserva);
  const minutoVuelo: number = energiaUtilizable / consumoMinuto;
  const horasVuelo: number = minutoVuelo / 60;
  return velocidad * horasVuelo;
}

const energiaDisponible: number = 7000;
const velocidadVuelo: number = 300; // en km/h
const distanciaMaxima: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo);
console.log(`Distancia máxima de vuelo: ${distanciaMaxima.toFixed(2)} km`); // 112.50 km
const distanciaMaximaConParametros: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo, 250, 2000);
console.log(`Distancia máxima de vuelo con parámetros personalizados: ${distanciaMaximaConParametros.toFixed(2)} km`); // 100.00 km