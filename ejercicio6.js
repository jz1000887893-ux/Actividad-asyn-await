function filtrarProductos(productos, precioMinimo) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!Array.isArray(productos)) {
                return reject("Error: productos debe ser un arreglo");
            }

            if (typeof precioMinimo !== "number") {
                return reject("Error: el precio mínimo debe ser número");
            }

            const filtrados = productos.filter(p => {
                if (typeof p.precio !== "number") {
                    throw new Error("Producto con precio inválido");
                }
                return p.precio > precioMinimo;
            });

            resolve(filtrados);

        }, 1000);
    });
}

const productos = [
    { nombre: "Laptop", precio: 2500 },
    { nombre: "Mouse", precio: 50 },
    { nombre: "Teclado", precio: 150 }
];

filtrarProductos(productos, 100)
    .then(res => console.log("Filtrados:", res))
    .catch(err => console.log(err));

async function ejecutarFiltro() {
    try {
        const resultado = await filtrarProductos(productos, 200);
        console.log("Filtrados:", resultado);
    } catch (error) {
        console.log(error);
    }
}

ejecutarFiltro();