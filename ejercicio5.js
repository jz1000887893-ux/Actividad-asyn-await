function validarUsuario(usuario, contraseña) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!usuario || !contraseña) {
                return reject("Error: datos incompletos");
            }

            if (usuario === "admin" && contraseña === "1234") {
                resolve("Usuario válido");
            } else {
                reject("Error: credenciales incorrectas");
            }

        }, 1000);
    });
}

validarUsuario("admin", "1234")
    .then(res => {
        console.log(res);
        console.log("Bienvenido");
    })
    .catch(err => console.log(err));

async function iniciarSesion() {
    try {
        await validarUsuario("admin", "1234");
        console.log("Bienvenido");
    } catch (error) {
        console.log(error);
    }
}

iniciarSesion();