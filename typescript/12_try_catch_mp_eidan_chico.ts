console.log("Iniciando registro de venta...");

try {
    const datosVenta = '{"modelo":"Corolla","precio":18500}';
    const venta: unknown = JSON.parse(datosVenta);

    if (
        typeof venta === "object" &&
        venta !== null &&
        "modelo" in venta &&
        "precio" in venta
    ) {
        console.log("Venta leída correctamente:", venta);
    } else {
        throw new Error("Los datos de la venta no tienen el formato esperado.");
    }
} catch (error) {
    console.error("Error al leer la venta:", error);
} finally {
    console.log("Finalizó la lectura de la venta.");
}

function calcularSaldo(precio: number, pago: number): number {
    if (!Number.isFinite(precio) || !Number.isFinite(pago) || precio < 0 || pago < 0) {
        throw new Error("El precio y el pago deben ser números válidos no negativos.");
    }
    if (pago > precio) {
        throw new Error("El pago no puede superar el precio del vehículo.");
    }
    return precio - pago;
}

try {
    const saldo = calcularSaldo(18500, 5000);
    console.log(`Saldo pendiente: $${saldo}`);
} catch (error) {
    console.error("No se pudo calcular el saldo:", error);
}
