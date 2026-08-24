import {Button, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useEffect, useState} from "react";
import CardLivro from "../components/CardLivro";
import {buscarLivros} from "../services/livros/buscarLivros";
import Titulo from "../components/Titulo";
import Pesquisa from "../components/Pesquisa";
import {buscarCategorias} from "../services/categoria/buscarCategorias";
import BotaoCategoria from "../components/BotaoCategoria";

export default function Home() {

    const [livros, setLivros] = useState([])
    const [categorias, setCategorias] = useState([])
    const [pesquisa, setPesquisa] = useState('')


    useEffect(() => {
        buscarCategorias(setCategorias)
    }, []);

    useEffect(() => {
        buscarLivros(setLivros, pesquisa);
    }, [pesquisa]);

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Titulo/>
                <TouchableOpacity>
                    <Image style={styles.notificacao} source={require("../assets/notificacao.png")} />
                </TouchableOpacity>

            </View>

            <View>
                <Pesquisa pesquisa={pesquisa} setPesquisa={setPesquisa} />
            </View>

            <ScrollView horizontal={true} style={styles.categorias}>
                {categorias.map(function (categoria) {
                    return <BotaoCategoria setLivros={setLivros} categoria={categoria}/>
                })}

            </ScrollView>

            <View style={styles.viewLivros}>
                <View style={styles.topoLivros}>
                    <Text style={styles.textoLivros}>Livros em destaque</Text>
                    <TouchableOpacity style={styles.botaoLivros}>
                        <Text style={styles.textoBotaoLivros}>Ver todos</Text>
                        <Image style={styles.seta} source={require("../assets/seta.png")} />
                    </TouchableOpacity>
                </View>
                <View style={styles.livros}>
                    {livros && livros.length > 0 ? (
                        livros.map((livro) => (
                            <CardLivro livro={livro} />
                        ))
                    ) : (
                        <View style={styles.semLivros}>
                            <Image style={styles.semLivrosImagem} source={require("../assets/semLivros.png")} />
                            <Text style={styles.semLivroTitulo}>Nada por aqui no momento</Text>
                            <Text style={styles.semLivroTexto}>Tente procurar outro título ou autor</Text>
                        </View>
                    )}
                </View>

            </View>

        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 70,
        paddingHorizontal: 20,
        paddingBottom: 70,
    },


    livros: {
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        paddingBottom: 100,
        gap: 25,
        justifyContent: "center",
    },

    imagem: {
        width: '100%',
        height: 100,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingRight: 10
    },

    notificacao: {
        width: 30,
        height: 30,
    },

    viewLivros: {
        flex: 1,
        gap: 10,
        paddingTop: 20,
    },

    textoLivros: {
        fontSize: 22,
        fontWeight: 700,
    },

    topoLivros: {
        paddingHorizontal: 10,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },

    botaoLivros: {
        gap: 10,
        flexDirection: "row",
        paddingRight: 5,
        alignItems: "center"
    },

    textoBotaoLivros: {
        fontSize: 15,
        fontWeight: 700,
        color: '#002aff',
        marginBottom: 2
    },

    seta: {
        width: 5,
        height: 10,
    },

    categorias: {
        flexDirection: "row",
        marginLeft: 10,
        paddingTop: 15,
        paddingBottom: 20,
        width: '96%'
    },

    semLivros: {
        justifyContent: "center",
        alignItems: "center",
        padding: 10
    },

    semLivroTitulo: {
        fontSize: 25,
        fontStyle: "italic",
        fontWeight: 500,
    },

    semLivroTexto: {
        fontSize: 15,
        fontStyle: "italic",
    },

    semLivrosImagem: {
        width: 200,
        height: 200,
    }

})