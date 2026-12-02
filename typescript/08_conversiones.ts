// Conversión de texto a número usando parseInt.
const textoParseInt: string = "42";
const numeroParseInt: number = parseInt(textoParseInt, 10);
console.log(numeroParseInt);

// Otra forma de convertir texto a número: el operador unario +.
const textoUnario: string = "3.14";
const numeroUnario: number = +textoUnario;
console.log(numeroUnario);

// Conversión de número a string.
const numero: number = 25;
const texto: string = String(numero);
console.log(texto);

const energiaTotalString = "255.7";
const energiaFlotante = parseFloat(energiaTotalString);
console.log('Energía total como número flotante:', energiaFlotante);