export async function buscarLivrosCategoria(setLivros, categoria) {
    var resultado = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livros?categoria=" + categoria, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    resultado = await resultado.json()

    if (resultado) {
        setLivros(resultado.livros);
    }
}