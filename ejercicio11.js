function validarUsuario(usuario, contraseña) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (usuario === "admin" && contraseña === "1234") {
                resolve("Usuario válido");
            } else {
                reject("Error: Credenciales incorrectas");
            }
        }, 1000);
    });
}

function validarStock(stock, cantidad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (cantidad > stock) {
                reject("Error: Stock insuficiente");
            } else {
                resolve("Stock disponible");
            }
        }, 1000);
    });
}

function calcularTotal(precio, cantidad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof precio !== "number" || typeof cantidad !== "number") {
                reject("Error: Datos inválidos");
            } else {
                resolve(precio * cantidad);
            }
        }, 1000);
    });
}

function confirmarCompra(total) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Compra confirmada ✅ Total: $${total}`);
        }, 1000);
    });
}

validarUsuario("admin", "1234")
    .then(() => validarStock(10, 2))
    .then(() => calcularTotal(500, 2))
    .then(total => confirmarCompra(total))
    .then(mensaje => console.log(mensaje))
    .catch(error => console.log(error));

async function procesoCompra() {
    try {
        await validarUsuario("admin", "1234");
        await validarStock(10, 2);
        const total = await calcularTotal(500, 2);
        const mensaje = await confirmarCompra(total);

        console.log(mensaje);
    } catch (error) {
        console.log(error);
    }
}

procesoCompra();