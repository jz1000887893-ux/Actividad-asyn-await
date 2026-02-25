function validarStock(stock, cantidad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (typeof stock !== "number" || typeof cantidad !== "number") {
                return reject("Error: stock y cantidad deben ser números");
            }

            if (stock < 0 || cantidad <= 0) {
                return reject("Error: valores inválidos");
            }

            if (cantidad > stock) {
                reject("Error: Stock insuficiente");
            } else {
                resolve("Compra aprobada");
            }

        }, 1000);
    });
}

validarStock(10, 5)
    .then(res => console.log(res))
    .catch(err => console.log(err));

async function verificarCompra() {
    try {
        const resultado = await validarStock(8, 12);
        console.log(resultado);
    } catch (error) {
        console.log(error);
    }
}

verificarCompra();