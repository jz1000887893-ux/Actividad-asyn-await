function validarEdad(edad) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (typeof edad !== "number") {
                return reject("Error: La edad debe ser un número");
            }

            if (edad >= 18) {
                resolve("Acceso permitido");
            } else {
                reject("Acceso denegado: eres menor de edad");
            }

        }, 1000);
    });
}

validarEdad(22)
    .then(resultado => console.log(resultado))
    .catch(error => console.log(error));

async function verificarEdad() {
    try {
        const resultado = await validarEdad(15);
        console.log(resultado);
    } catch (error) {
        console.log(error);
    }
}

verificarEdad();