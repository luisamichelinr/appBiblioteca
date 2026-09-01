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
import {buscarUsuarios} from "../services/usuarios/buscarUsuarios";
import {getToken} from "../services/usuarios/usuarioStorage";
import {getBiometria} from "../services/usuarios/getBiometria";
import CardUsuario from "../components/CardUsuario";

export default function Usuarios({navigation}) {
    const [user, setUsuarios] = useState([]);


    useEffect(() => {
        navigation.addListener("focus", async () => {
            await buscarUsuarios(setUsuarios)

            if (usuarios.length > 0) {
                console.log(usuarios);
            }

        })
    }, [navigation]);


    return (
        <ScrollView style={styles.container}>
            <Header/>

            <View style={styles.usuarios}>
                {user && user.length > 0 ? (
                    user.map((a) => (
                        <CardUsuario usuario={a} key={a.id} navigation={navigation} />
                    ))
                ) : (
                    <View style={styles.semUsuarios}>
                        <Text style={styles.semUsuariosTitulo}>Nada por aqui no momento</Text>
                        <Text style={styles.semUsuariosTexto}>Tente procurar outro título ou autor</Text>
                    </View>
                )}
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

    usuarios: {
        flex: 1,
        flexDirection: "row",
        flexWrap: "wrap",
        paddingBottom: 100,
        gap: 25,
        justifyContent: "center",
    },

    semUsuarios: {
        justifyContent: "center",
        alignItems: "center",
        padding: 10
    },

    semUsuariosTitulo: {
        fontSize: 25,
        fontStyle: "italic",
        fontWeight: 500,
    },

    semUsuariosTexto: {
        fontSize: 15,
        fontStyle: "italic",
    },
})