class VehiculoVenta {
    constructor(
        public modelo: string,
        protected precio: number,
    ) {}

    calcularPrecioFinal(): number {
        return this.precio;
    }
}

class AutoNuevoVenta extends VehiculoVenta {
    calcularPrecioFinal(): number {
        return this.precio * 1.12;
    }
}

class AutoUsadoVenta extends VehiculoVenta {
    constructor(
        modelo: string,
        precio: number,
        private kilometraje: number,
    ) {
        super(modelo, precio);
    }

    calcularPrecioFinal(): number {
        const descuentoKilometraje = Math.min(this.kilometraje / 100000, 0.3);
        return this.precio * (1 - descuentoKilometraje);
    }
}

function mostrarPrecio(vehiculo: VehiculoVenta): void {
    console.log(`${vehiculo.modelo}: $${vehiculo.calcularPrecioFinal().toFixed(2)}`);
}

const catalogo: VehiculoVenta[] = [
    new AutoNuevoVenta("Toyota Corolla nuevo", 25000),
    new AutoUsadoVenta("Honda Civic usado", 18000, 40000),
];

catalogo.forEach(mostrarPrecio);
