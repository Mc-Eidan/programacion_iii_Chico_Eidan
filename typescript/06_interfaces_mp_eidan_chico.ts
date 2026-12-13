interface Cliente {
    nombre: string;
    edad: number;
    correo: string;
    registrado?: boolean;
}

interface Vehiculo {
    id: number;
    modelo: string;
    precio: number;
    disponible?: boolean;
}

const cliente: Cliente = {
    nombre: "Eidan",
    edad: 25,
    correo: "eidan@example.com",
    registrado: true,
};

const inventario: Vehiculo[] = [
    { id: 1, modelo: "Corolla", precio: 18500, disponible: true },
    { id: 2, modelo: "Civic", precio: 22000 },
];

console.log(`Cliente: ${cliente.nombre}, correo: ${cliente.correo}`);

inventario.forEach((vehiculo) => {
    console.log(
        `ID: ${vehiculo.id}, modelo: ${vehiculo.modelo}, precio: $${vehiculo.precio}, disponible: ${vehiculo.disponible ?? false}`,
    );
});
