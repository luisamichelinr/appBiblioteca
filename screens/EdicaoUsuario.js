import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import { useEffect, useState } from "react";
import { Picker } from "@react-native-picker/picker";

import Titulo from "../components/Titulo";
import Input from "../components/Input";
import Botao from "../components/Botao";
import Mensagem from "../components/Mensagem";
import { buscarCategorias } from "../services/categoria/buscarCategorias";
import {cadastrarLivro} from "../services/livros/cadastrarLivro";
import {buscarLivro} from "../services/livros/buscarLivro";
import Header from "../components/Header";
import {editarLivro} from "../services/livros/editarLivro";
import {buscarUsuario} from "../services/usuarios/buscarUsuario";
import {editarUsuario} from "../services/usuarios/editarUsuario";

export default function EdicaoUsuario({ navigation, route }) {
    const [usuario, setUsuario] = useState({})
    const { id }  = route.params;
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");

    let acao = () => editarUsuario(nome, email, senha, navigation, setMensagem, id);


    useEffect(() => {
        buscarUsuario(setUsuario, id);
    }, []);

    useEffect(() => {
        if (usuario && usuario.nome) {
            setNome(usuario.nome || "");
            setEmail(usuario.email || "");
        }
    }, [usuario]);

    return (
        <ScrollView style={styles.container}>
            <Header />

            <View style={styles.setaView}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Image style={styles.seta} source={require("../assets/seta.png")} />
                </TouchableOpacity>
            </View>

            <View style={styles.conteudo}>
                {mensagem ? <Mensagem mensagem={mensagem} /> : null}
                <Text style={styles.titulo}>Edite esse usuário</Text>

                <View style={styles.formulario}>
                    <Input label={"Nome:"} placeholder={"Nome do Sobrenome"} value={nome} onChange={setNome} />
                    <Input label={"E-mail:"} placeholder={"exemplo@email.com"} value={email} onChange={setEmail} />
                    <Input label={"Senha:"} placeholder={"********"} value={senha} onChange={setSenha} />
                </View>

                <Botao texto={"Editar"} acao={acao} />
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 70,
        paddingHorizontal: 20,
        paddingBottom: 70,
    },

    conteudo: {
        alignItems: "center",
        paddingVertical: 40,
        gap: 30
    },
    titulo: {
        fontSize: 26,
        fontWeight: "bold",
        textAlign: "center"
    },
    formulario: {
        flex: 1,
        width: "80%",
        gap: 15,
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


});
