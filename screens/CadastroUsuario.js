import {Button, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {useEffect, useState} from "react";
import CardLivro from "../components/CardLivro";
import {buscarLivros} from "../services/livros/buscarLivros";
import Titulo from "../components/Titulo";
import Pesquisa from "../components/Pesquisa";
import {buscarCategorias} from "../services/categoria/buscarCategorias";
import BotaoCategoria from "../components/BotaoCategoria";
import Input from "../components/Input";
import Botao from "../components/Botao";
import {realizarLogin} from "../services/usuarios/realizarLogin";
import Mensagem from "../components/Mensagem";
import {cadastrarUsuario} from "../services/usuarios/cadastrarUsuario";

export default function CadastroUsuario({navigation}) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [mensagem, setMensagem] = useState("");

    let acao = () => cadastrarUsuario(nome, email, senha, navigation, setMensagem);

    useEffect(() => {
    }, [mensagem]);

    return (
        <ScrollView style={styles.container}>
            <Titulo/>
            <View style={styles.conteudo}>
                {mensagem ? <Mensagem mensagem={mensagem} /> : null}
                <Text style={styles.titulo}>Cadastre um novo usuário</Text>
                <View style={styles.formulario}>
                    <Input label={"Nome:"} placeholder={"Nome do Sobrenome"} value={nome} onChange={setNome} />
                    <Input label={"E-mail:"} placeholder={"exemplo@email.com"} value={email} onChange={setEmail} />
                    <Input label={"Senha:"} placeholder={"********"} value={senha} onChange={setSenha} />


                </View>
                <Botao texto={"Cadastrar"} acao={acao}/>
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

    formulario: {
        flex: 1,
        gap: 10,
        width: "80%"
    },

    conteudo: {
        flex: 1,
        alignItems: "center",
        paddingVertical: 100,
        gap: 50
    },

    titulo: {
        fontSize: 30,
        fontWeight: "bold",
    }


})