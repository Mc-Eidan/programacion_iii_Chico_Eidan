const potenciaOfensiva : number = 1500;
const potenciaDefensiva : number = 1000;
const proximidad : number = 5;

const nivelDeAmenaza : number = (potenciaOfensiva + potenciaDefensiva + proximidad) / 3;

let clasificacion : "Baja" | "Media" | "Alta" |"Critica";

if (nivelDeAmenaza < 1000) {
  clasificacion = "Baja";
} else if (nivelDeAmenaza >= 1000 && nivelDeAmenaza < 2000) {
  clasificacion = "Media";
} else if (nivelDeAmenaza >= 2000 && nivelDeAmenaza < 3000) {
  clasificacion = "Alta";
} else {
  clasificacion = "Critica";
}

console.log(`Nivel de amenaza: ${nivelDeAmenaza}, Clasificación: ${clasificacion}`);

const enegia : number = 2500;
const consumoVuelo : number = 3000;
const reservaEnergia : number = 500;

const estadoVuelo : string = enegia - consumoVuelo >= reservaEnergia ? "Vuelo seguro" : "Vuelo en riesgo";
console.log(`Estado del vuelo: ${estadoVuelo}`);

const produccionEmergencia : number = 1000;

const produccionSensor : number = 2000;

const produccionEstimada : number = produccionEmergencia ?? produccionSensor;
console.log(`Producción estimada: ${produccionEstimada}`);