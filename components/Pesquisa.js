import {Image, StyleSheet, Text, TextInput, TouchableOpacity, View} from "react-native";

export default function Pesquisa({ pesquisa, setPesquisa }) {


    return (

        <View style={styles.view}>
            <View style={styles.viewTexto}>
                <Text style={styles.titulo}>Encontre seu próximo livro</Text>
                <Text style={styles.subtitulo}>Conhecimento que inspira. Histórias que transformam.</Text>
            </View>
            <View style={styles.inputView}>
                <Image style={styles.icone} source={require('../assets/pesquisa.png')} />
                <TextInput style={styles.input} placeholder={"Buscar livros"} value={pesquisa} onChangeText={setPesquisa}/>

            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    view: {
        gap: 20,
        paddingHorizontal: 10
    },

    viewTexto: {
        gap: 2
    },

    titulo: {
        fontSize: 22,
        fontWeight: 700,
    },

    subtitulo: {
        fontSize: 15,
        fontWeight: 300,
        color: "#878787"

    },

    inputView: {
        paddingHorizontal: 15,
        paddingVertical: 3,
        borderColor: "#878787",
        borderWidth: 1,
        borderRadius: 20,
        flexDirection: "row",
        gap: 10,
        alignItems: "center",
    },

    input: {
        fontSize: 15,
        width: "80%",
    },

    icone: {
        width: 20,
        height: 20,
    }

})