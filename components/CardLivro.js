import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";

export default function CardLivro({ livro, navigation }) {
    return (
        <View style={styles.card} key={livro.id}>
            <Image style={styles.imagemLivro} source={{uri: livro.imagem}} />
            <Text style={styles.tituloLivro}>{livro.titulo}</Text>
            <Text style={styles.descricaoLivro}>{livro.autor}</Text>
            <Text style={styles.preco}>R$ 35,99</Text>
            <TouchableOpacity style={styles.botao}>
                <Text style={styles.textoBotao} onPress={() => navigation.navigate("Detalhes", {id: livro.id})}>Ver detalhes</Text>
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

    tituloLivro: {
        fontSize: 18,
        fontWeight: "bold",
    },

    descricaoLivro: {
        fontSize: 12,
        fontStyle: "italic",
    },

    imagemLivro: {
        width: "100%",
        height: 300,
        borderRadius: 10,
    },

    preco: {
        fontSize: 20,
        fontWeight: "bold",
        color: "#002aff",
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