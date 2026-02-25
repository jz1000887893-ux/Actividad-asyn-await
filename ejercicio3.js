function convertirMoneda(valor, tasa) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (typeof valor !== "number" || typeof tasa !== "number") {
                return reject("Error: valor y tasa deben ser números");
            }

            if (tasa <= 0) {
                return reject("Error: la tasa debe ser mayor que 0");
            }

            const resultado = valor * tasa;
            resolve(resultado);

        }, 1000);
    });
}

convertirMoneda(100, 4000)
    .then(res => console.log("Convertido:", res))
    .catch(err => console.log(err));

async function convertir() {
    try {
        const resultado = await convertirMoneda(50, 3800);
        console.log("Convertido:", resultado);
    } catch (error) {
        console.log(error);
    }
}

convertir();