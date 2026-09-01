import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";

export default function CardUsuario({ usuario, navigation }) {
    return (
        <View style={styles.card} key={usuario.id}>
            <Image style={styles.imagem} source={require("../assets/perfil.png")} />
            <Text style={styles.nome}>{usuario.nome}</Text>
            <Text style={styles.email}>{usuario.email}</Text>
            <TouchableOpacity style={styles.botao}>
                <Text style={styles.textoBotao}>Ver detalhes</Text>
            </TouchableOpacity>
        </View>
    )
}

const styles = StyleSheet.create({
    card: {
        padding: 10,
        width: '47%',
        gap: 5,
        justifyContent: "space-around",
        marginBottom: 20,
    },

    nome: {
        fontSize: 18,
        fontWeight: "bold",
    },

    email: {
        fontSize: 12,
        fontStyle: "italic",
    },

    imagem: {
        width: "100%",
        height: 300,
        borderRadius: 10,
    },


    botao: {
        marginTop: 10,
        padding: 5,
        borderWidth: 2,
        borderColor: '#002aff',
        borderRadius: 10,
        alignItems: 'center',
    },

    textoBotao: {
        fontSize: 14,
        fontWeight: "bold",
        color: "#002aff",
    }
})