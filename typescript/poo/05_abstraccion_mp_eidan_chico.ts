abstract class ServicioConcesionaria {
    constructor(protected nombreCliente: string) {}

    abstract calcularCosto(): number;
    abstract describir(): string;

    imprimirResumen(): void {
        console.log(`${this.nombreCliente}: ${this.describir()} - $${this.calcularCosto()}`);
    }
}

class Mantenimiento extends ServicioConcesionaria {
    constructor(nombreCliente: string, private horas: number) {
        super(nombreCliente);
    }

    calcularCosto(): number {
        return this.horas * 45;
    }

    describir(): string {
        return `Mantenimiento de ${this.horas} horas`;
    }
}

class Diagnostico extends ServicioConcesionaria {
    constructor(nombreCliente: string, private tarifa: number) {
        super(nombreCliente);
    }

    calcularCosto(): number {
        return this.tarifa;
    }

    describir(): string {
        return "Diagnóstico del vehículo";
    }
}

const servicios: ServicioConcesionaria[] = [
    new Mantenimiento("Eidan", 3),
    new Diagnostico("Alisson", 60),
];

servicios.forEach((servicio) => {
    servicio.imprimirResumen();
});
