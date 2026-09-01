import AsyncStorage from "@react-native-async-storage/async-storage";

export async function buscarUsuarios(setUsuarios) {
    const token = await AsyncStorage.getItem('token')


    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/usuarios", {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        }
    })

    resultado = await resultado.json()

    if (resultado) {
        setUsuarios(resultado.usuarios);
    }
}