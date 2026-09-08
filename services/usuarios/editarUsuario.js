import AsyncStorage from "@react-native-async-storage/async-storage";

export async function editarUsuario(nome, email, senha, navigation, setMensagem, id) {
    const token = await AsyncStorage.getItem('token')

    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/usuarios/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,
        },
        body: JSON.stringify({
            nome: nome,
            email: email,
            senha: senha
        })
    })

    resultado = await resultado.json();

    if (resultado) {
        setMensagem(resultado.mensagem);
    }

    if (resultado.usuario) {
        navigation.navigate("Home")
    }
}