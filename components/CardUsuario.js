import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {apagarLivro} from "../services/livros/apagarLivro";
import {apagarUsuario} from "../services/usuarios/apagarUsuario";

export default function CardUsuario({ usuario, navigation }) {
    return (
        <View style={styles.card} key={usuario.id}>
            <View style={styles.info}>
                <Image style={styles.imagemPerfil} source={require("../assets/perfil.png")} />
                <View>
                    <Text style={styles.nome}>{usuario.nome}</Text>
                    <Text style={styles.email}>{usuario.email}</Text>
                </View>
            </View>
            <View style={styles.botoes}>
                <TouchableOpacity style={styles.botao} onPress={() => navigation.navigate("EdicaoUsuario", {id: usuario.id})}>
                    <Image source={require("../assets/editar.png")} style={styles.imagem} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.botao} onPress={() => apagarUsuario(navigation, usuario.id)}>
                    <Image source={require("../assets/apagar.png")} style={styles.imagem} />
                </TouchableOpacity>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        padding: 10,
        width: '90%',
        justifyContent: "space-between",
        marginBottom: 20,
        flexDirection: "row",
        alignItems: "center",
    },

    nome: {
        fontSize: 18,
        fontWeight: "bold",
    },

    email: {
        fontSize: 12,
        fontStyle: "italic",
    },

    imagemPerfil: {
        height: 50,
        width: 50,
        borderRadius: 10,
    },


    botao: {
        padding: 7,
        borderRadius: 20,
        backgroundColor: '#002aff',
    },

    imagem: {
        width: 25,
        height: 25,
    },

    botoes: {
        flexDirection: "row",
        gap: 10
    },

    info: {
        flexDirection: "row",
        gap: 20,
        alignItems: "center",
    }
})