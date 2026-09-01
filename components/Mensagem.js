import {Image, StyleSheet, Text, TouchableOpacity, View} from "react-native";
import {buscarLivrosCategoria} from "../services/livros/buscarLivrosCategoria";

export default function Mensagem({ mensagem }) {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>{mensagem}</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        paddingVertical: 15,
        paddingHorizontal: 15,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#002aff',
        backgroundColor: '#e4ebff',
        width: '80%',
        alignItems: 'center',
        justifyContent: 'center',

    },

    texto: {
        fontSize: 16,
        color: '#002aff',
    }

})