const usuarios = [
    { id: 1, nombre: "Ana" },
    { id: 2, nombre: "Luis" }
];

function buscarUsuarioPorId(id) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {

            if (typeof id !== "number") {
                return reject("Error: el ID debe ser número");
            }

            const usuario = usuarios.find(u => u.id === id);

            if (usuario) {
                resolve(usuario);
            } else {
                reject("Error: Usuario no encontrado");
            }

        }, 1000);
    });
}

buscarUsuarioPorId(1)
    .then(res => console.log("Usuario:", res))
    .catch(err => console.log(err));

async function obtenerUsuario() {
    try {
        const usuario = await buscarUsuarioPorId(2);
        console.log("Usuario:", usuario);
    } catch (error) {
        console.log(error);
    }
}

obtenerUsuario();