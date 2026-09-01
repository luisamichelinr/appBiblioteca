import AsyncStorage from "@react-native-async-storage/async-storage";

export async function buscarLivro(setLivro, id) {
    const token = await AsyncStorage.getItem('token')

    var buscaLivro = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livros/" + id, {
        method: "GET",
        headers: {
            "Authorization": "Bearer " + token,
            "Content-Type": "application/json"
        }
    })

    buscaLivro = await buscaLivro.json()

    if (buscaLivro) {
        console.log(buscaLivro)
        setLivro(buscaLivro.livro);
    }
}