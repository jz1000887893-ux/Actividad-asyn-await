function calcularPromedio(notas) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!Array.isArray(notas)) {
                return reject("Error: Debes enviar un arreglo");
            }

            if (notas.length === 0) {
                return reject("Error: El arreglo está vacío");
            }

            for (let nota of notas) {
                if (typeof nota !== "number") {
                    return reject("Error: Todas las notas deben ser números");
                }
            }

            const suma = notas.reduce((acc, n) => acc + n, 0);
            const promedio = suma / notas.length;

            resolve(promedio);

        }, 1000);
    });
}

calcularPromedio([4, 3, 5, 2])
    .then(res => console.log("Promedio:", res))
    .catch(err => console.log(err));

async function mostrarPromedio() {
    try {
        const resultado = await calcularPromedio([5, 4, 3, 5]);
        console.log("Promedio:", resultado);
    } catch (error) {
        console.log(error);
    }
}

mostrarPromedio();