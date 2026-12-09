// ============================================================
// Taller mecánico - POO en TypeScript (todo en un archivo)
// Incluye el reto: clase abstracta + polimorfismo.
// Ejecutar: npx tsx taller.ts
// ============================================================
 
// ---------- Datos de entrada ----------
type TipoServicio = "mantenimiento" | "reparacion" | "diagnostico";
 
interface DatoServicio {
    placa: string;
    marca: string;
    tipo: TipoServicio;
    horas: number;
    repuestos: number;
}
 
const servicios: DatoServicio[] = [
    { placa: "PBA-1234", marca: "Toyota",    tipo: "mantenimiento", horas: 3, repuestos: 80 },
    { placa: "PBC-5678", marca: "Chevrolet", tipo: "reparacion",    horas: 5, repuestos: 250 },
    { placa: "PBD-9012", marca: "Kia",       tipo: "mantenimiento", horas: 2, repuestos: 45 },
    { placa: "PBE-3456", marca: "Hyundai",   tipo: "reparacion",    horas: 8, repuestos: 400 },
    { placa: "PBF-7890", marca: "Mazda",     tipo: "diagnostico",   horas: 2, repuestos: 0 },
];
 
// ---------- Utilidades ----------
const redondear = (n: number): number => Math.round((n + Number.EPSILON) * 100) / 100;
const dinero = (n: number): string => "$" + n.toFixed(2).replace(".", ",");
 
// ---------- Clase abstracta ----------
abstract class ServicioMecanico {
    private static readonly TASA_IVA = 0.15;
 
    constructor(
        private readonly _placa: string,
        private readonly _marca: string,
        private readonly _tipo: TipoServicio,
        protected readonly horas: number,
        private readonly _repuestos: number
    ) {}
 
    get placa(): string { return this._placa; }
    get marca(): string { return this._marca; }
    get tipo(): TipoServicio { return this._tipo; }
    get repuestos(): number { return this._repuestos; }
 
    // Polimorfismo: cada clase hija define su tarifa por hora.
    abstract calcularManoObra(): number;
 
    calcularSubtotal(): number {
        return redondear(this._repuestos + this.calcularManoObra());
    }
 
    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        let porcentaje = 0;
        if (subtotal >= 500) {
            porcentaje = 0.15;
        } else if (subtotal >= 200) {
            porcentaje = 0.10;
        }
        return redondear(subtotal * porcentaje);
    }
 
    calcularIVA(): number {
        const base = this.calcularSubtotal() - this.calcularDescuento();
        return redondear(base * ServicioMecanico.TASA_IVA);
    }
 
    calcularTotal(): number {
        return redondear(this.calcularSubtotal() - this.calcularDescuento() + this.calcularIVA());
    }
}
 
// ---------- Clases hijas ----------
class Mantenimiento extends ServicioMecanico {
    constructor(d: DatoServicio) { super(d.placa, d.marca, "mantenimiento", d.horas, d.repuestos); }
    calcularManoObra(): number { return redondear(this.horas * 20); }
}
 
class Reparacion extends ServicioMecanico {
    constructor(d: DatoServicio) { super(d.placa, d.marca, "reparacion", d.horas, d.repuestos); }
    calcularManoObra(): number { return redondear(this.horas * 35); }
}
 
class Diagnostico extends ServicioMecanico {
    constructor(d: DatoServicio) { super(d.placa, d.marca, "diagnostico", d.horas, d.repuestos); }
    calcularManoObra(): number { return redondear(this.horas * 15); }
}
 
function crearServicio(d: DatoServicio): ServicioMecanico {
    switch (d.tipo) {
        case "mantenimiento": return new Mantenimiento(d);
        case "reparacion":    return new Reparacion(d);
        case "diagnostico":   return new Diagnostico(d);
        default: throw new Error(`Tipo de servicio no válido: ${(d as DatoServicio).tipo}`);
    }
}
 
// ---------- Programa principal ----------
const lista: ServicioMecanico[] = [];
for (const dato of servicios) {
    lista.push(crearServicio(dato));
}
 
// 1. Total a pagar por cada vehículo
console.log("=== TOTAL A PAGAR POR VEHÍCULO ===");
for (const s of lista) {
    console.log(`\n--- Factura: ${s.placa} ---`);
    console.table({
        Placa: s.placa,
        Marca: s.marca,
        Repuestos: dinero(s.repuestos),
        "Mano de obra": dinero(s.calcularManoObra()),
        Subtotal: dinero(s.calcularSubtotal()),
        Descuento: dinero(s.calcularDescuento()),
        IVA: dinero(s.calcularIVA()),
        Total: dinero(s.calcularTotal()),
    });
}
 
// 2. Total facturado
const totalFacturado = lista.reduce((acc, s) => acc + s.calcularTotal(), 0);
console.log(`\nTotal facturado por el taller: ${dinero(totalFacturado)}`);
 
// 3. Promedio por vehículo
console.log(`Promedio de facturación por vehículo: ${dinero(totalFacturado / lista.length)}`);
 
// 4. Vehículo con la factura más alta
let mayor = lista[0];
for (const s of lista) {
    if (s.calcularTotal() > mayor.calcularTotal()) mayor = s;
}
console.log(`Factura más alta: ${mayor.placa} (${mayor.marca}) - ${dinero(mayor.calcularTotal())}`);
 
// 5. Cantidad de vehículos por tipo de servicio
const conteo: Record<TipoServicio, number> = { mantenimiento: 0, reparacion: 0, diagnostico: 0 };
for (const s of lista) conteo[s.tipo]++;
console.log("\nVehículos atendidos por tipo de servicio:");
console.table(conteo);
 
// 6. Arreglo de vehículos con descuento
const conDescuento = lista
    .filter(s => s.calcularDescuento() > 0)
    .map(s => ({ placa: s.placa, marca: s.marca, descuento: s.calcularDescuento() }));
console.log("Vehículos que recibieron descuento:");
console.log(conDescuento);
