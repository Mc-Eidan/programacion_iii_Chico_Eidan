type Perfil = {
    nombre: string;
    edad: number;
    correo: string;
    activo?: boolean; 
};

const perfil1: Perfil = { nombre: "Eidan", edad: 25, correo: "eidan@example.com" ,activo: true};
console.log('Perfil 1:', perfil1.nombre, perfil1.edad, perfil1.correo, perfil1.activo);

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible?: boolean;
}

const producto1: Producto = { id: 1, nombre: "Laptop", precio: 1000, disponible: true };
console.log('Producto 1:', producto1.id, producto1.nombre, producto1.precio, producto1.disponible);

const producto2: Producto = { id: 2, nombre: "Teléfono", precio: 500 };
console.log('Producto 2:', producto2.id, producto2.nombre, producto2.precio, producto2.disponible);

const prductos: array<Producto> = [producto1, producto2];
console.log('Arreglo de productos:', prductos);
prductos.forEach((producto) => {
    console.log(`ID: ${producto.id}, Nombre: ${producto.nombre}, Precio: ${producto.precio}, Disponible: ${producto.disponible}`);
});