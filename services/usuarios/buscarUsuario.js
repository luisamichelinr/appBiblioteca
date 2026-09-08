import AsyncStorage from "@react-native-async-storage/async-storage";

export async function buscarUsuario(setUsuario, id) {
    const token = await AsyncStorage.getItem('token')

    var buscaUsuario = await fetch("https://apps-api-livros.ucxocw.easypanel.host/usuarios/" + id, {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        }
    })

    buscaUsuario = await buscaUsuario.json()

    if (buscaUsuario) {
        console.log(buscaUsuario)
        setUsuario(buscaUsuario.usuario);
    }
}