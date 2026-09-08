import AsyncStorage from "@react-native-async-storage/async-storage";

export async function apagarUsuario(avigation, id) {
    const token = await AsyncStorage.getItem('token')

    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/usuarios/" + id, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        }
    })

    resultado = await resultado.json();

    if (resultado) {
        console.log(resultado)
    }

    if (resultado.usuario) {
        navigation.navigate("Home")
    }
}