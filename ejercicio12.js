function validarIngresos(ingresos) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (typeof ingresos !== "number") {
                reject("Error: ingresos inválidos");
            } else if (ingresos >= 2000) {
                resolve("Ingresos suficientes");
            } else {
                reject("Error: ingresos insuficientes");
            }
        }, 1000);
    });
}

function validarHistorial(historialBueno) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (historialBueno === true) {
                resolve("Historial positivo");
            } else {
                reject("Error: historial negativo");
            }
        }, 1000);
    });
}

function aprobarPrestamo() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Préstamo aprobado ✅");
        }, 1000);
    });
}

validarIngresos(3000)
    .then(() => validarHistorial(true))
    .then(() => aprobarPrestamo())
    .then(res => console.log(res))
    .catch(err => console.log(err));

async function solicitudPrestamo() {
    try {
        await validarIngresos(3000);
        await validarHistorial(true);
        const resultado = await aprobarPrestamo();

        console.log(resultado);
    } catch (error) {
        console.log(error);
    }
}

solicitudPrestamo();