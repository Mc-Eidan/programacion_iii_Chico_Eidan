let datoImportado: any = "18500";
datoImportado = 18500;
datoImportado = true;
console.log("Dato any actual:", datoImportado);

let precioDesconocido: unknown = "22000";

if (typeof precioDesconocido === "string" || typeof precioDesconocido === "number") {
    const precio = Number(precioDesconocido);
    if (Number.isFinite(precio)) {
        console.log("Precio validado:", precio);
    } else {
        console.log("El dato no contiene un precio válido.");
    }
} else {
    console.log("El formato del precio no es válido.");
}
