import {Button, Image, ScrollView, StyleSheet, Text, View} from "react-native";
import {useEffect, useState} from "react";
import CardLivro from "../components/CardLivro";
import {buscarLivros} from "../services/livros/buscarLivros";
import Titulo from "../components/Titulo";
import Pesquisa from "../components/Pesquisa";

export default function Home() {

    const [livros, setLivros] = useState([])


    useEffect(() => {
        buscarLivros(setLivros);
    }, []);

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Titulo/>
                <Image style={styles.notificacao} source={require("../assets/notificação.png")}/>
            </View>

            <View>
                <Pesquisa />
            </View>

            <View style={styles.livros}>
                {livros.map(function (livro) {
                    return <CardLivro livro={livro} />
                })}
            </View>


        </ScrollView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 70,
        paddingHorizontal: 20,
    },


    livros: {
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-around",
        paddingTop: 30
    },

    imagem: {
        width: '100%',
        height: 100,
    },

    header: {
        flexDirection: "row",
    },

    notificacao: {
        width: 30,
        height: 30,
    }

})