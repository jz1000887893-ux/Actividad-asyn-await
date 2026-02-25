function generarIdPedido() {
    return new Promise((resolve) => {
        setTimeout(() => {
            const id = Math.floor(Math.random() * 10000);
            resolve(id);
        }, 1000);
    });
}

function calcularTotal(productos) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!Array.isArray(productos) || productos.length === 0) {
                return reject("Error: productos inválidos");
            }

            let total = 0;

            for (let p of productos) {
                if (typeof p.precio !== "number") {
                    return reject("Error: precio inválido");
                }
                total += p.precio;
            }

            resolve(total);

        }, 1000);
    });
}

function simularEnvio(idPedido) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Pedido #${idPedido} enviado 📦`);
        }, 1000);
    });
}

const productos = [
    { nombre: "Zapatos", precio: 120 },
    { nombre: "Camisa", precio: 80 }
];

generarIdPedido()
    .then(id => {
        console.log("ID generado:", id);
        return calcularTotal(productos).then(total => ({ id, total }));
    })
    .then(data => {
        console.log("Total:", data.total);
        return simularEnvio(data.id);
    })
    .then(mensaje => console.log(mensaje))
    .catch(error => console.log(error));

async function procesarPedido() {
    try {
        const productos = [
            { nombre: "Zapatos", precio: 120 },
            { nombre: "Camisa", precio: 80 }
        ];

        const id = await generarIdPedido();
        console.log("ID generado:", id);

        const total = await calcularTotal(productos);
        console.log("Total:", total);

        const envio = await simularEnvio(id);
        console.log(envio);

    } catch (error) {
        console.log(error);
    }
}

procesarPedido();