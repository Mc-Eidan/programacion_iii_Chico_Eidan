const consumTotal = (lecturaSensor: number, recargaEnergia: number): number => {
  return lecturaSensor + recargaEnergia;
}

// Función con un parámetro y un valor de retorno.
const saludar = (nombre: string): string => {
  return `Hola, ${nombre}!`;
}

// Función que realiza un cálculo.
const calcularCuadrado = (numero: number): number => {
  return numero * numero;
}

// Función que devuelve un booleano.
const esPar = (numero: number): boolean => {
  return numero % 2 === 0;
}

// Parámetro opcional.
const presentar = (nombre: string, edad?: number): string => {
  if (edad !== undefined) {
    return `${nombre} tiene ${edad} años.`;
  }
  return `Me llamo ${nombre}.`;
}

// Parámetro con valor predeterminado.
const multiplicar = (numero: number, factor: number = 2): number => {
  return numero * factor;
}

// Función que procesa un arreglo.
const calcularPromedio = (numeros: number[]): number => {
  if (numeros.length === 0) {
    return 0;
  }
  const suma = numeros.reduce((total, numero) => total + numero, 0);
  return suma / numeros.length;
}

// Función con if y una interfaz.
interface Usuario {
  nombre: string;
  edad: number;
}

const describirUsuario = (usuario: Usuario): string => {
  if (usuario.edad >= 18) {
    return `${usuario.nombre} es mayor de edad.`;
  }
  return `${usuario.nombre} es menor de edad.`;
}

// Función que valida un producto usando if/else.
interface Producto {
  nombre: string;
  precio: number;
  enStock: boolean;
}

const obtenerEstadoProducto = (producto: Producto): string => {
  if (!producto.enStock) {
    return `${producto.nombre} no está disponible.`;
  } else if (producto.precio <= 0) {
    return `El precio de ${producto.nombre} no es válido.`;
  }
  return `${producto.nombre} está disponible por $${producto.precio}.`;
}

