function operar(a, b, tipo) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (typeof a !== "number" || typeof b !== "number") {
                return reject("Error: a y b deben ser números");
            }

            switch (tipo) {
                case "suma":
                    resolve(a + b);
                    break;

                case "resta":
                    resolve(a - b);
                    break;

                case "multiplicacion":
                    resolve(a * b);
                    break;

                case "division":
                    if (b === 0) {
                        reject("Error: No se puede dividir entre 0");
                    } else {
                        resolve(a / b);
                    }
                    break;

                default:
                    reject("Error: Tipo de operación no válido");
            }

        }, 1000); // simulación asincronía
    });
}


operar(10, 2, "division")
    .then(resultado => console.log("Resultado:", resultado))
    .catch(error => console.log(error));


async function calcular() {
    try {
        let resultado = await operar(20, 2, "multiplicacion");
        console.log("Resultado:", resultado);
    } catch (error) {
        console.log(error);
    }
}

calcular();