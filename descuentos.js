
// Aquí guardamos todas las reglas de descuento del negocio.
// Cada regla recibe el precio base y los datos del cliente (como sus años de antigüedad).
const reglasDeDescuento = [
    { 
        nombre: "Cliente Nuevo (5%)", 
        calcular: (precio, datosCliente) => datosCliente.esNuevo ? precio * 0.05 : 0 
    },
    { 
        nombre: "Pago Anual (10%)", 
        calcular: (precio, datosCliente) => datosCliente.pagoAnual ? precio * 0.10 : 0 
    },
    { 
        nombre: "Promoción de Verano (2%)", 
        calcular: (precio, datosCliente) => datosCliente.esVerano ? precio * 0.02 : 0 
    },
    
    // 🔥 ¡AQUÍ ESTÁ TU NUEVA REGLA OPTIMIZADA!
    { 
        nombre: "Antigüedad mayor a 5 años (15%)", 
        calcular: (precio, datosCliente) => datosCliente.aniosAntiguedad > 5 ? precio * 0.15 : 0 
    }
];

// Exportamos la lista para que el archivo index.js pueda leerla
module.exports = reglasDeDescuento;