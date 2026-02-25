function validarDatos(estudiante) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!estudiante.nombre || !estudiante.edad) {
                return reject("Error: datos incompletos");
            }

            if (typeof estudiante.edad !== "number") {
                return reject("Error: edad inválida");
            }

            resolve("Datos válidos");

        }, 1000);
    });
}

function guardarEstudiante(estudiante) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                mensaje: "Estudiante guardado correctamente",
                estudiante: estudiante
            });
        }, 1000);
    });
}

function confirmarRegistro(info) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Registro exitoso ✅ Bienvenido ${info.estudiante.nombre}`);
        }, 1000);
    });
}

const estudiante = { nombre: "sebastian", edad: 20 };

validarDatos(estudiante)
    .then(() => guardarEstudiante(estudiante))
    .then(info => confirmarRegistro(info))
    .then(mensaje => console.log(mensaje))
    .catch(error => console.log(error));

async function registrar() {
    try {
        const estudiante = { nombre: "santiago", edad: 19 };

        await validarDatos(estudiante);
        const guardado = await guardarEstudiante(estudiante);
        const mensaje = await confirmarRegistro(guardado);

        console.log(mensaje);
    } catch (error) {
        console.log(error);
    }
}

registrar();