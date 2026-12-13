type TipoServicio = "mantenimiento" | "reparacion" | "diagnostico";

interface DatoServicio {
    placa: string;
    marca: string;
    tipo: TipoServicio;
    horas: number;
    repuestos: number;
}

const serviciosIngresados: DatoServicio[] = [
    { placa: "ABC-123", marca: "Toyota", tipo: "mantenimiento", horas: 3, repuestos: 80 },
    { placa: "DEF-456", marca: "Honda", tipo: "reparacion", horas: 5, repuestos: 250 },
    { placa: "GHI-789", marca: "Mazda", tipo: "diagnostico", horas: 2, repuestos: 0 },
];

const redondear = (cantidad: number): number =>
    Math.round((cantidad + Number.EPSILON) * 100) / 100;

abstract class ServicioTaller {
    private static readonly IVA = 0.15;

    constructor(
        private readonly _placa: string,
        private readonly _marca: string,
        private readonly _tipo: TipoServicio,
        protected readonly horas: number,
        private readonly _repuestos: number,
    ) {
        if (
            !Number.isFinite(horas) ||
            horas < 0 ||
            !Number.isFinite(_repuestos) ||
            _repuestos < 0
        ) {
            throw new Error("Las horas y el costo de repuestos deben ser válidos.");
        }
    }

    get placa(): string {
        return this._placa;
    }

    get marca(): string {
        return this._marca;
    }

    get tipo(): TipoServicio {
        return this._tipo;
    }

    get repuestos(): number {
        return this._repuestos;
    }

    abstract calcularManoObra(): number;

    calcularSubtotal(): number {
        return redondear(this._repuestos + this.calcularManoObra());
    }

    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        const porcentaje = subtotal >= 500 ? 0.15 : subtotal >= 200 ? 0.1 : 0;
        return redondear(subtotal * porcentaje);
    }

    calcularTotal(): number {
        const base = this.calcularSubtotal() - this.calcularDescuento();
        return redondear(base * (1 + ServicioTaller.IVA));
    }
}

class MantenimientoTaller extends ServicioTaller {
    constructor(dato: DatoServicio) {
        super(dato.placa, dato.marca, "mantenimiento", dato.horas, dato.repuestos);
    }

    calcularManoObra(): number {
        return redondear(this.horas * 20);
    }
}

class ReparacionTaller extends ServicioTaller {
    constructor(dato: DatoServicio) {
        super(dato.placa, dato.marca, "reparacion", dato.horas, dato.repuestos);
    }

    calcularManoObra(): number {
        return redondear(this.horas * 35);
    }
}

class DiagnosticoTaller extends ServicioTaller {
    constructor(dato: DatoServicio) {
        super(dato.placa, dato.marca, "diagnostico", dato.horas, dato.repuestos);
    }

    calcularManoObra(): number {
        return redondear(this.horas * 15);
    }
}

function crearServicio(dato: DatoServicio): ServicioTaller {
    switch (dato.tipo) {
        case "mantenimiento":
            return new MantenimientoTaller(dato);
        case "reparacion":
            return new ReparacionTaller(dato);
        case "diagnostico":
            return new DiagnosticoTaller(dato);
    }
}

const facturas = serviciosIngresados.map(crearServicio);

for (const factura of facturas) {
    console.log(
        `${factura.placa} (${factura.marca}) - ${factura.tipo}: ` +
            `subtotal $${factura.calcularSubtotal().toFixed(2)}, ` +
            `descuento $${factura.calcularDescuento().toFixed(2)}, ` +
            `total $${factura.calcularTotal().toFixed(2)}`,
    );
}

const totalFacturado = facturas.reduce((total, factura) => total + factura.calcularTotal(), 0);
console.log(`Total facturado por el taller: $${redondear(totalFacturado).toFixed(2)}`);
