class Vehiculo {
    modelo: string;
    precio: number;

    constructor(modelo: string, precio: number) {
        this.modelo = modelo;
        this.precio = precio;
    }

    aplicarDescuento(porcentaje: number): number {
        if (porcentaje < 0 || porcentaje > 100) {
            throw new Error("El descuento debe estar entre 0 y 100.");
        }
        return this.precio * (1 - porcentaje / 100);
    }

    mostrarFicha(): void {
        console.log(`${this.modelo}: $${this.precio}`);
    }
}

const corolla = new Vehiculo("Toyota Corolla", 18500);
const civic = new Vehiculo("Honda Civic", 22000);

corolla.mostrarFicha();
console.log(`Precio con descuento: $${corolla.aplicarDescuento(10)}`);
civic.mostrarFicha();
