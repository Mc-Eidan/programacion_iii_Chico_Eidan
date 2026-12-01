enum Color {
	Rojo = "Rojo",
	Verde = "Verde",
	Azul = "Azul",
}

enum Estado {
	Activo = "Activo",
	Inactivo = "Inactivo",
}

const colorFavorito: Color = Color.Verde;
console.log("Color favorito:", colorFavorito);

const estadoActual: Estado = Estado.Activo;
console.log("Estado actual:", estadoActual);

console.log("Uniones en TypeScript:");

const id1 = number | string;
console.log(`ID 1 : ${Id = id1}`);

const id2: Id = "abc123";
console.log(`ID 2 : ${id2}`);

console.log("Uniones de literal types en TypeScript:");

const dirreccion1: "Norte" = "Norte";
console.log(`Dirección: ${dirreccion1}`);
type Dado = 1 | 2 | 3 | 4 | 5; 
const dado : Dado = 3;
console.log(`Valor del dado: ${dado}`);