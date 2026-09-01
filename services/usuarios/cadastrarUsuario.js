import AsyncStorage from "@react-native-async-storage/async-storage";

export async function cadastrarUsuario(nome, email, senha, navigation, setMensagem) {
    console.log("entrei " + email)
    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/usuarios", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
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