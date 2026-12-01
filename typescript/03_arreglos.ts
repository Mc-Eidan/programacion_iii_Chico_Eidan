const numeros: number[] = [1, 2, 3, 4, 5];
console.log(`Arreglo de números: ${numeros}`);

const nombres: Array<string> = ["Eidan", "Juan", "María"];
console.log(`Arreglo de nombres: ${nombres}`);

const booleanos: boolean[] = [true, false, true];
console.log(`Arreglo de booleanos: ${booleanos}`);

// Acceso a elementos del arreglo
console.log(`Primer número: ${numeros[0]}`);
console.log(`Segundo nombre: ${nombres[1]}`);
console.log(`Tercer booleano: ${booleanos[2]}`);

// Modificación de elementos del arreglo
numeros[0] = 10;
console.log(`Arreglo de números modificado: ${numeros}`);

// Incluir un nuevo elemento al arreglo
nombres.push("Carlos");
console.log(`Arreglo de nombres modificado: ${nombres}`);

// Eliminación de un elemento del arreglo
booleanos.pop();
console.log(`Arreglo de booleanos modificado: ${booleanos}`);

// Longitud de los arreglos
console.log(`Longitud del arreglo de números: ${numeros.length}`);
console.log(`Longitud del arreglo de nombres: ${nombres.length}`);
console.log(`Longitud del arreglo de booleanos: ${booleanos.length}`);

type Producto = {
    id: number;
    nombre: string;
    precio: number;
};
const producto1: Producto = { id: 1, nombre: "Producto A", precio: 10.99 };
console.log('Producto 1:', producto1);

const producto2: Producto = { id: 2, nombre: "Producto B", precio: 19.99 };
console.log('Producto 2:', producto2);

const producto3: Producto = { id: 3, nombre: "Producto C", precio: 5.49 };
console.log('Producto 3:', producto3);

const productos: Producto[] = [producto1, producto2, producto3];
console.log('Arreglo de productos:', productos);

const catalogo : Array<string> = [
    { id: 1, nombre: " Zapatos", precio: 10.99 },
    { id: 2, nombre: "Pantalones", precio: 19.99 },
    { id: 3, nombre: "Playera", precio: 5.49 }
];

console.log("Catálogo de productos:");

// Accedoendo a propiedades de los objetos dentro del arreglo
if (catalogo.length > 0) {
console.log('Nombre del primer producto:', catalogo[0].nombre);
console.log('Precio del segundo producto:', catalogo[1].precio);
console.log('ID del tercer producto:', catalogo[2].id);
}
else {
    console.log('El catálogo está vacío.');
}

// Filtrando productos con precio mayor a 10
const productosFiltrados = catalogo.filter(producto => producto.precio > 10);
console.log('Productos con precio mayor a 10:', productosFiltrados);

// Mapeando los nombres de los productos
const nombresProductos = catalogo.map(producto => producto.nombre);
console.log('Nombres de los productos:', nombresProductos);

