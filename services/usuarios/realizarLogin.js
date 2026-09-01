import AsyncStorage from "@react-native-async-storage/async-storage";
import {salvarToken, salvarUsuario} from "./usuarioStorage";

export async function realizarLogin(email, senha) {
    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: email,
            senha: senha
        })
    })

    resultado = await resultado.json();

    if (resultado) {
        console.log(resultado);
    }

    if (!resultado.token || resultado.token === "") {
        throw new Error("Não achamos o seu e-mail ou sua senha está incorreta")
    }

    await salvarUsuario(resultado.usuario.id, resultado.usuario.nome, email, senha)
    await salvarToken(resultado.token)

    return resultado.token;
}