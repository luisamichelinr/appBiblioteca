import {
    Alert,
    Button,
    Image,
    KeyboardAvoidingView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from "react-native";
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
import {getToken} from "../services/usuarios/usuarioStorage";
import {getBiometria} from "../services/usuarios/getBiometria";

export default function Login({navigation}) {

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    useEffect(() => {
        navigation.addListener("focus", async () => {
            var token = await getToken()

            if (token) {
                var bio = await getBiometria();
                if (bio) {
                    navigation.navigate("Home")
                }
            }
        })
    }, [navigation])

    async function entrar() {
        try {
            var token = await realizarLogin(email, senha)
            if (token) {
                console.log(token);
                navigation.navigate("Home")
            }
        }
        catch (e) {
            Alert.alert(e.message);
        }
    }

    return (
        <KeyboardAvoidingView style={styles.container}>
            <ScrollView>
                <View style={styles.header}>
                    <Image source={require("../assets/login.png")} style={styles.imagem} />
                </View>
                <View style={styles.conteudo}>
                    {/*{mensagem ? <Mensagem mensagem={mensagem} /> : null}*/}
                    <View style={styles.formulario}>
                        <Titulo/>
                        <Text style={styles.titulo}>Bem-vindo de volta!</Text>
                        <View style={styles.inputs}>
                            <Input label={"E-mail:"} placeholder={"exemplo@email.com"} value={email} onChange={setEmail} />
                            <Input label={"Senha:"} placeholder={"********"} value={senha} onChange={setSenha}/>
                            <Text>Não tem uma conta? Cadastre-se</Text>

                        </View>
                        <Botao texto={"Entrar"} acao={entrar} />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    inputs: {
        gap: 20,
        width: "90%",
        marginBottom: 30
    },

    header: {
        flex: 1,
        alignItems: "center"
    },

    conteudo: {
        flex: 1,
        paddingHorizontal: 50,
        paddingVertical: 70,
    },

    formulario: {
        alignItems: "center",
        paddingVertical: 30,
        paddingHorizontal: 20,
        borderRadius: 25,
        backgroundColor: "white",
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 2 },
        shadowOpacity: 0.5,
        shadowRadius: 3,
        elevation: 7,
    },

    titulo: {
        fontSize: 30,
        fontWeight: "bold",
        marginBottom: 20,
    },

    imagem: {
        width: "100%",
        height: 500
    }

})