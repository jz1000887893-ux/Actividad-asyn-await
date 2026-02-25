function autenticar(usuario, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!usuario || !password) {
                return reject("Error: credenciales vacías");
            }

            if (usuario === "admin" && password === "1234") {
                resolve("Token123");
            } else {
                reject("Error: autenticación fallida");
            }
        }, 1000);
    });
}

function obtenerDatos(token) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (!token) {
                return reject("Error: token inválido");
            }

            resolve([
                { nombre: "Producto1", precio: 100 },
                { nombre: "Producto2", precio: 200 }
            ]);
        }, 1000);
    });
}

function procesarDatos(datos) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!Array.isArray(datos)) {
                return reject("Error: datos inválidos");
            }

            const total = datos.reduce((acc, d) => acc + d.precio, 0);
            resolve(total);

        }, 1000);
    });
}

function respuestaFinal(total) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Respuesta enviada ✅ Total calculado: ${total}`);
        }, 1000);
    });
}

autenticar("admin", "1234")
    .then(token => obtenerDatos(token))
    .then(datos => procesarDatos(datos))
    .then(total => respuestaFinal(total))
    .then(res => console.log(res))
    .catch(err => console.log(err));

async function ejecutarBackend() {
    try {
        const token = await autenticar("admin", "1234");
        const datos = await obtenerDatos(token);
        const total = await procesarDatos(datos);
        const respuesta = await respuestaFinal(total);

        console.log(respuesta);
    } catch (error) {
        console.log(error);
    }
}

ejecutarBackend();