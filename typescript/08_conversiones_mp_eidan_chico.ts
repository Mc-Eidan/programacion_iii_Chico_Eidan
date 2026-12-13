const textoCantidad: string = "3";
const cantidad: number = Number.parseInt(textoCantidad, 10);
console.log("Cantidad de vehículos:", cantidad);

const textoPrecio: string = "18500.50";
const precio: number = Number.parseFloat(textoPrecio);
console.log("Precio convertido:", precio);

const kilometraje: number = 42000;
const textoKilometraje: string = String(kilometraje);
console.log("Kilometraje como texto:", textoKilometraje);

const entradaCliente: string = "25";
const edadCliente: number = +entradaCliente;
console.log("Edad del cliente:", edadCliente);

const precioValido = Number.isFinite(precio);
console.log("¿El precio es válido?", precioValido);
