import {Button, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useEffect, useState} from "react";
import CardLivro from "../components/CardLivro";
import {buscarLivros} from "../services/livros/buscarLivros";
import Titulo from "../components/Titulo";
import Pesquisa from "../components/Pesquisa";
import {buscarCategorias} from "../services/categoria/buscarCategorias";
import BotaoCategoria from "../components/BotaoCategoria";
import {buscarLivro} from "../services/livros/buscarLivro";
import Header from "../components/Header";
import Botao from "../components/Botao";
import {apagarLivro} from "../services/livros/apagarLivro";

export default function DetalheLivro({ navigation, route }) {
    const [livro, setLivro] = useState({});
    const { id }  = route.params;


    useEffect(() => {
        buscarLivro(setLivro, id)
    }, []);


    return (
        <ScrollView style={styles.container}>
            <Header/>


            <View style={styles.setaView}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image style={styles.seta} source={require("../assets/seta.png")} />
                </TouchableOpacity>
            </View>

            <View style={styles.conteudo}>
                <Image style={styles.imagemLivro} source={{uri: livro.imagem}} />
                <View style={styles.texto}>
                    <View style={styles.icones}>
                        <Text style={styles.titulo}>{livro.titulo}</Text>
                        <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate("EdicaoLivro", {id: livro.id})}>
                            <Image source={require("../assets/editar.png")} style={styles.imagem} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.botao} onPress={() => apagarLivro(navigation, livro.id)}>
                            <Image source={require("../assets/apagar.png")} style={styles.imagem} />
                        </TouchableOpacity>

                    </View>
                    <Text style={styles.autor}>{livro.autor}</Text>
                    <View style={styles.icones}>
                        <View style={styles.iconeView}>
                            <Text style={styles.icone}>{livro.faixa_etaria}</Text>
                        </View>
                        <View style={styles.iconeView}>
                            <Text style={styles.icone}>{livro.categoria}</Text>
                        </View>
                    </View>
                    <Text style={styles.sinopse}>{livro.descricao}</Text>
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

    conteudo: {
        paddingHorizontal: 30,
        paddingVertical: 10,
        gap: 20,
        flex: 1,
        alignItems: "center",
        justifyContent: "space-between",
    },

    imagemLivro: {
        width: "80%",
        height: 500,
    },

    texto: {
        alignItems: "flex-start",
    },

    titulo: {
        fontSize: 30,
        fontWeight: "bold"
    },

    autor: {
        fontSize: 20,
        fontStyle: "italic",
    },

    sinopse: {
        fontSize: 15,
    },

    icones: {
        flexDirection: "row",
        gap: 10,
        marginVertical: 20,
        flexWrap: "wrap",
    },

    iconeView: {
        paddingVertical: 5,
        paddingHorizontal: 10,
        borderRadius: 30,
        borderWidth: 1,
        borderColor: '#002aff',
        backgroundColor: '#e4ebff',
    },

    icone: {
        fontSize: 15,
        color: '#002aff',
    },

    setaView: {
        width: "100%",
        alignItems: "flex-start",
        paddingVertical: 10,
        paddingHorizontal: 10,
    },

    seta: {
        transform: [{ scaleX: -1 }],
        width: 20,
        height: 20
    },

    botao: {
        padding: 7,
        borderRadius: 20,
        backgroundColor: '#002aff',
    },

    imagem: {
        width: 25,
        height: 25,
    }

})