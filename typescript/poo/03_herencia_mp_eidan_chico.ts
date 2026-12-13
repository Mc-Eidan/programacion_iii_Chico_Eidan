class VehiculoBase {
    constructor(
        public modelo: string,
        protected precio: number,
    ) {}

    obtenerPrecio(): number {
        return this.precio;
    }

    mostrarFicha(): void {
        console.log(`${this.modelo}: $${this.precio}`);
    }
}

class AutoNuevo extends VehiculoBase {
    constructor(
        modelo: string,
        precio: number,
        public garantiaAnios: number,
    ) {
        super(modelo, precio);
    }

    mostrarGarantia(): void {
        console.log(`${this.modelo} incluye ${this.garantiaAnios} años de garantía.`);
    }
}

class AutoUsado extends VehiculoBase {
    constructor(
        modelo: string,
        precio: number,
        public kilometraje: number,
    ) {
        super(modelo, precio);
    }

    mostrarKilometraje(): void {
        console.log(`${this.modelo}: ${this.kilometraje} km.`);
    }
}

const autoNuevo = new AutoNuevo("Toyota Corolla", 25000, 5);
const autoUsado = new AutoUsado("Honda Civic", 15000, 42000);

autoNuevo.mostrarFicha();
autoNuevo.mostrarGarantia();
autoUsado.mostrarFicha();
autoUsado.mostrarKilometraje();
