// 📄 index.js
const readline = require('readline');
// 1. Importamos las reglas desde el otro archivo de forma limpia
const reglasDeDescuento = require('./descuentos'); 

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 2. Función matemática principal (Modular y optimizada)
function calcularCotizacion(precioBase, descuentos, datosCliente) {
    const tasaImpuesto = 0.16;
    let totalDescuentos = 0;

    // Recorre las reglas. Si el cliente cumple, se suma; si no, suma 0.
    descuentos.forEach(descuento => {
        totalDescuentos += descuento.calcular(precioBase, datosCliente);
    });

    const totalImpuestos = precioBase * tasaImpuesto;
    const precioFinal = precioBase - totalDescuentos + totalImpuestos;

    return { precioBase, totalDescuentos, totalImpuestos, precioFinal };
}

// 3. Simulación del perfil del cliente (Aquí puedes cambiar sus datos para probar)
const perfilClientePrueba = {
    esNuevo: false,
    pagoAnual: true,
    esVerano: false,
    aniosAntiguedad: 6 // 💡 Como tiene 6 años (más de 5), se le aplicará el 15% automáticamente.
};

// 4. Interfaz interactiva de la terminal
rl.question('Introduce el precio base de la póliza ($): ', (respuesta) => {
    const precioBaseIngresado = parseFloat(respuesta);

    if (isNaN(precioBaseIngresado) || precioBaseIngresado <= 0) {
        console.log("❌ Por favor, introduce un número válido mayor a 0.");
    } else {
        // Ejecutamos el cálculo pasando el precio, las reglas externas y el perfil del cliente
        const desgloseFinal = calcularCotizacion(precioBaseIngresado, reglasDeDescuento, perfilClientePrueba);

        console.log("\n=== DESGLOSE DE TU COTIZACIÓN OPTIMIZADA ===");
        console.log(`Precio Base: $${desgloseFinal.precioBase.toFixed(2)}`);
        console.log(`Total Descuentos Aplicados: $${desgloseFinal.totalDescuentos.toFixed(2)}`);
        console.log(`Total Impuestos (16%): $${desgloseFinal.totalImpuestos.toFixed(2)}`);
        console.log("---------------------------------");
        console.log(`PRECIO FINAL: $${desgloseFinal.precioFinal.toFixed(2)}\n`);
    }
    rl.close();
});