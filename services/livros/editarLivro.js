import AsyncStorage from "@react-native-async-storage/async-storage";

export async function editarLivro(imagem, titulo, categoria, descricao, faixaEtaria, autor, navigation, setMensagem, id) {
    const token = await AsyncStorage.getItem('token')

    console.log(imagem, titulo, categoria, descricao, faixaEtaria, autor, id);


    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livros/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer " + token,

        },
        body: JSON.stringify({
            imagem: imagem,
            titulo: titulo,
            categoria: categoria,
            descricao: descricao,
            autor: autor,
            faixa_etaria: faixaEtaria
        })

    })

    resultado = await resultado.json();

    if (resultado) {
        setMensagem(resultado.mensagem);
        console.log(resultado)
    }

    if (resultado.livro) {
        navigation.navigate("Home")
    }
}