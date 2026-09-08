import AsyncStorage from "@react-native-async-storage/async-storage";

export async function apagarLivro(navigation, id) {
    const token = await AsyncStorage.getItem('token')

    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livros/" + id, {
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

    if (resultado.livro) {
        navigation.navigate("Home")
    }
}