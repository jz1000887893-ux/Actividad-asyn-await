function validarUsuario(usuario, contraseña) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (!usuario || !contraseña) {
                return reject("Error: Debes ingresar usuario y contraseña");
            }

            if (usuario === "admin" && contraseña === "1234") {
                resolve("Login exitoso ✅");
            } else {
                reject("Error: Usuario o contraseña incorrectos ❌");
            }

        }, 1000);
    });
}

validarUsuario("admin", "1234")
    .then(res => console.log(res))
    .catch(err => console.log(err));

async function login() {
    try {
        const resultado = await validarUsuario("admin", "0000");
        console.log(resultado);
    } catch (error) {
        console.log(error);
    }
}

login();