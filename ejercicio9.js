function generarFactura(productos) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!Array.isArray(productos)) {
                return reject("Error: Debe enviar un arreglo de productos");
            }

            if (productos.length === 0) {
                return reject("Error: No hay productos");
            }

            let total = 0;

            for (let p of productos) {
                if (typeof p.precio !== "number") {
                    return reject("Error: Producto con precio inválido");
                }
                total += p.precio;
            }

            const iva = total * 0.19;
            const totalFinal = total + iva;

            resolve({
                subtotal: total,
                iva: iva,
                total: totalFinal
            });

        }, 1000);
    });
}

const productos = [
    { nombre: "Camisa", precio: 50000 },
    { nombre: "Pantalón", precio: 80000 }
];

generarFactura(productos)
    .then(res => console.log("Factura:", res))
    .catch(err => console.log(err));

async function mostrarFactura() {
    try {
        const factura = await generarFactura(productos);
        console.log("Factura:", factura);
    } catch (error) {
        console.log(error);
    }
}

mostrarFactura();

