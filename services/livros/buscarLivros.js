export async function buscarLivros(setLivros, pesquisa) {
    var buscaLivros = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livros?titulo=" + pesquisa, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })

    buscaLivros = await buscaLivros.json()

    var buscaAutor = await fetch("http://apps-api-livros.ucxocw.easypanel.host/livros?autor=" + pesquisa, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    });

    buscaAutor = await buscaAutor.json()

    const busca = buscaAutor.livros.concat(buscaLivros.livros)

    if (busca) {
        setLivros(busca);
    }
}