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

export default function EdicaoLivro({ navigation, route }) {
    const [livro, setLivro] = useState({})
    const { id }  = route.params;
    const [titulo, setTitulo] = useState("");
    const [faixaEtaria, setFaixaEtaria] = useState("");
    const [autor, setAutor] = useState("");
    const [descricao, setDescricao] = useState("");
    const [imagem, setImagem] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [categorias, setCategorias] = useState([]);
    const [categoriaSelecionada, setCategoriaSelecionada] = useState("");


    let acao = () => editarLivro(imagem, titulo, categoriaSelecionada, descricao, faixaEtaria, autor, navigation, setMensagem, id);

    useEffect(() => {
        buscarCategorias(setCategorias);
    }, []);

    useEffect(() => {
        buscarLivro(setLivro, id);
    }, []);

    useEffect(() => {
        if (livro && livro.titulo) {
            setTitulo(livro.titulo || "");
            setAutor(livro.autor || "");
            setDescricao(livro.descricao || "");
            setImagem(livro.imagem || "");
            setFaixaEtaria(livro.faixa_etaria || "");
            setCategoriaSelecionada(livro.categoria || "");
        }
    }, [livro]);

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
                <Text style={styles.titulo}>Edite esse livro</Text>

                <View style={styles.formulario}>
                    <Input label={"Título:"} placeholder={"O Título"} value={titulo} onChange={setTitulo} />
                    <Input label={"Faixa etária:"} placeholder={"12+"} value={faixaEtaria} onChange={setFaixaEtaria} />
                    <Input label={"Autor:"} placeholder={"Nome do Sobrenome"} value={autor} onChange={setAutor} />
                    <Input label={"Descrição:"} placeholder={"Uma história de aventura e emoção"} value={descricao} onChange={setDescricao} />
                    <Input label={"Imagem:"} placeholder={"www.imagem.com/livro"} value={imagem} onChange={setImagem} />
                    <Text style={styles.pickerTitulo}>Categoria:</Text>
                    <View style={styles.pickerView}>
                        <Picker
                            selectedValue={categoriaSelecionada}
                            onValueChange={(itemValue) => setCategoriaSelecionada(itemValue)}
                        >
                            <Picker.Item label="Selecione uma categoria..." value="" />
                            {categorias.map((categoria) => (
                                <Picker.Item key={categoria} value={categoria} label={categoria} />
                            ))}
                        </Picker>
                    </View>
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

    pickerTitulo: {
        fontSize: 15,
        fontWeight: "bold",
        paddingHorizontal: 10,
    },

    pickerView: {
        paddingHorizontal: 15,
        borderColor: "#878787",
        borderWidth: 1,
        borderRadius: 20,
        marginHorizontal: 10,
        maxHeight: 35,
        justifyContent: "center",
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
